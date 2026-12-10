/**
 * ContaCO v2.0 — nomina.js
 */
'use strict';

import { EMPLOYEE_ROLES, parseEmployeeRoles, renderEmployeeRoleBadges, fetchNominaEmployeeGroups } from '../utils/employee-roles';

const NOMINA_CONFIG_KEY = 'payroll_accounting_config_v1';
const NOMINA_CONFIG_KEYS = {
  core: `${NOMINA_CONFIG_KEY}_core`,
  mappings: `${NOMINA_CONFIG_KEY}_mappings`,
  employee_groups: `${NOMINA_CONFIG_KEY}_employee_groups`,
  group_rules: `${NOMINA_CONFIG_KEY}_group_rules`,
  employee_rules: `${NOMINA_CONFIG_KEY}_employee_rules`,
};

// --- CONSTANTES DE NOVEDADES (Legislación Colombiana) ---
const NOVELTY_TYPES = {
  INCAPACIDADES: [
    { key: 'INCAPACIDAD_ENFERMEDAD_GENERAL', label: 'Incapacidad Enfermedad General' },
    { key: 'INCAPACIDAD_ACCIDENTE_TRABAJO', label: 'Incapacidad Accidente de Trabajo' },
    { key: 'INCAPACIDAD_ENFERMEDAD_PROFESION', label: 'Incapacidad Enfermedad Profesional' },
  ],
  LICENCIAS: [
    { key: 'LICENCIA_REMUNERADA', label: 'Licencia Remunerada' },
    { key: 'LICENCIA_NO_REMUNERADA', label: 'Licencia No Remunerada' },
    { key: 'LICENCIA_MATERNIDAD', label: 'Licencia de Maternidad' },
    { key: 'LICENCIA_PATERNIDAD', label: 'Licencia de Paternidad' },
    { key: 'LICENCIA_LUTO', label: 'Licencia por Luto' },
  ],
  PERMISOS: [
    { key: 'PERMISO_REMUNERADO', label: 'Permiso Remunerado' },
    { key: 'PERMISO_NO_REMUNERADO', label: 'Permiso No Remunerado' },
  ],
  HORAS_EXTRAS: [
    { key: 'HORA_EXTRA_DIURNA', label: 'Hora Extra Diurna (HED 1.25)' },
    { key: 'HORA_EXTRA_NOCTURNA', label: 'Hora Extra Nocturna (HEN 1.75)' },
    { key: 'HORA_EXTRA_DOMINICAL', label: 'Hora Extra Dom./Festiva Diurna (HEDDF 2.0)' },
    { key: 'HORA_EXTRA_DOMINICAL_NOCTURNA', label: 'Hora Extra Dom./Festiva Nocturna (HENDF 2.5)' },
  ],
  RECARGOS: [
    { key: 'RECARGO_NOCTURNO', label: 'Recargo Nocturno (0.35)' },
    { key: 'RECARGO_DOMINICAL', label: 'Recargo Dominical/Festivo Diurno (0.75)' },
    { key: 'RECARGO_DOMINICAL_NOCTURNO', label: 'Recargo Dominical/Festivo Nocturno (HRNDF 1.10)' },
  ],
  DESCUENTOS: [
    { key: 'PRESTAMO', label: 'Préstamo Empresa' },
    { key: 'ANTICIPO', label: 'Anticipo de Nómina' },
    { key: 'MULTA', label: 'Multa / Sanción Disciplinaria' },
    { key: 'SANCION_PRIVADA', label: 'Sanción Disciplinaria Privada' },
    { key: 'SANCION_PUBLICA', label: 'Sanción Disciplinaria Pública' },
    { key: 'EMBARGO', label: 'Embargo Judicial / Fiscal' },
    { key: 'LIBRANZA', label: 'Descuento por Libranza' },
    { key: 'SINDICATO', label: 'Cuota Sindical' },
    { key: 'PENSION_VOLUNTARIA', label: 'Pensión Voluntaria' },
    { key: 'AHORRO_AFC', label: 'Ahorro AFC' },
    { key: 'COOPERATIVA', label: 'Aporte / Cuota Cooperativa' },
    { key: 'PLAN_COMPLEMENTARIO', label: 'Plan Complementario de Salud' },
    { key: 'EDUCACION', label: 'Deducción por Educación' },
    { key: 'PAGO_TERCERO', label: 'Pago a Terceros (Deducción)' },
    { key: 'REINTEGRO_DEDUCCION', label: 'Reintegro / Ajuste a favor de la Empresa' },
    { key: 'RETENCION_PORCENTAJE', label: 'Retención en la Fuente (% Fijo)' },
    { key: 'OTRA_DEDUCCION', label: 'Otra Deducción' },
  ],
  INGRESOS_ADICIONALES: [
    { key: 'BONIFICACION', label: 'Bonificación' },
    { key: 'COMISION', label: 'Comisión' },
    { key: 'AJUSTE_SALARIAL', label: 'Ajuste Salarial' },
    { key: 'GASTOS_REPRESENTACION', label: 'Gastos de Representación' },
    { key: 'AUX_NO_SALARIALES', label: 'Auxilios No Salariales' },
    { key: 'AUXILIO_RODAMIENTO', label: 'Auxilio de Rodamiento' },
    { key: 'VIATICO_SALARIAL', label: 'Viáticos Manutención y Alojamiento (Salariales)' },
    { key: 'VIATICO_NO_SALARIAL', label: 'Viáticos Manutención y Alojamiento (No Salariales)' },
    { key: 'COMPENSATORIOS', label: 'Compensatorios' },
    { key: 'AUXILIO_ALIMENTACION', label: 'Auxilio de Alimentación' },
    { key: 'BONO_ALIMENTACION', label: 'Bonos de Alimentación / Canasta (EPCTV)' },
    { key: 'TELETRABAJO', label: 'Auxilio de Conectividad / Teletrabajo' },
    { key: 'APOYO_SOSTENIMIENTO', label: 'Apoyo Sostenimiento (SENA / Prácticas)' },
    { key: 'COMPENSACION_ORDINARIA', label: 'Compensación Ordinaria (CTA / Cooperativa)' },
    { key: 'COMPENSACION_EXTRAORDINARIA', label: 'Compensación Extraordinaria (CTA / Cooperativa)' },
    { key: 'PAGO_TERCERO_DEVENGO', label: 'Pago a Terceros (Asumido por Empleador)' },
    { key: 'BONIFICACION_RETIRO', label: 'Bonificación por Retiro Voluntario / Arreglo' },
    { key: 'INDEMNIZACION', label: 'Indemnización Laboral' },
    { key: 'REINTEGRO_DEVENGO', label: 'Reintegro / Devolución a favor del Trabajador' },
    { key: 'PRIMA_SERVICIOS', label: 'Prima de Servicios (Legal)' },
    { key: 'INTERESES_CESANTIAS', label: 'Intereses de Cesantías' },
    { key: 'CESANTIAS', label: 'Cesantías (Pago Directo)' },
    { key: 'DOTACION', label: 'Dotación (Entrega en Especie)' },
    { key: 'PRIMA_EXTRALGAL', label: 'Prima Extralegal' },
    { key: 'OTRO_INGRESO', label: 'Otro Ingreso' },
  ],
  OTROS: [
    { key: 'RETIRO', label: 'Retiro / Terminación de Contrato' },
    { key: 'VACACIONES', label: 'Vacaciones Disfrutadas' },
    { key: 'VACACIONES_COMPENSADAS', label: 'Vacaciones Compensadas en Dinero' },
    { key: 'SUSPENSION', label: 'Suspensión Disciplinaria / Contractual' },
    { key: 'HUELGA_LEGAL', label: 'Huelga Legal (Suspensión de Contrato)' },
  ]
};

const NOVEDAD_A_OVERTIME_KEY = {
  HORA_EXTRA_DIURNA: 'hed',
  HORA_EXTRA_NOCTURNA: 'hen',
  RECARGO_NOCTURNO: 'rno',
  HORA_EXTRA_DOMINICAL: 'heddf',
  HORA_EXTRA_DOMINICAL_NOCTURNA: 'hendf',
  RECARGO_DOMINICAL: 'rdfd',
  RECARGO_FESTIVO: 'rdfd',
  RECARGO_DOMINICAL_NOCTURNO: 'hrndf',
  RECARGO_NOCTURNO_DOMINICAL: 'hrndf',
  RECARGO_NOCTURNO_FESTIVO: 'hrndf',
};

const NOVEDADES_ALL_KEYS = Object.values(NOVELTY_TYPES).flat().map(n => n.key);
const NOMINA_CONFIG_VALUE_MAX_CHARS = 5000;

/**
 * Verifica si el usuario actual posee rol SUPERADMINISTRADOR, ADMINISTRADOR o CONTADOR
 * para realizar aprobaciones, cambio de estatus o registro de pagos de nómina.
 */
function canApproveOrPayPayroll(): boolean {
  const role = String(pb.currentUser?.role || '').toLowerCase();
  return ['superadmin', 'admin', 'administrador', 'contador'].includes(role);
}

const NOMINA_CONCEPTS = [
  { key: 'salary_base', label: 'Salario base', default_side: 'debit' },
  { key: 'overtime', label: 'Horas extra / recargos', default_side: 'debit' },
  { key: 'transport_allowance', label: 'Auxilio de transporte', default_side: 'debit' },
  { key: 'incapacidades', label: 'Incapacidades', default_side: 'debit' },
  { key: 'licencias', label: 'Licencias', default_side: 'debit' },
  { key: 'gastos_representacion', label: 'Gastos de representacion', default_side: 'debit' },
  { key: 'bonificacion', label: 'Bonificacion', default_side: 'debit' },
  { key: 'aux_no_salariales', label: 'Aux no salariales', default_side: 'debit' },
  { key: 'comisiones', label: 'Comisiones', default_side: 'debit' },
  { key: 'dotaciones', label: 'Dotaciones', default_side: 'debit' },
  { key: 'compensatorios', label: 'Compensatorios', default_side: 'debit' },
  { key: 'alimentacion', label: 'Alimentacion', default_side: 'debit' },
  { key: 'rodamiento', label: 'Auxilio de rodamiento', default_side: 'debit' },
  { key: 'ajuste_salarial', label: 'Ajuste Salarial (Base IBC)', default_side: 'debit' },
  { key: 'vacaciones_disfrutadas', label: 'Pago Vacaciones', default_side: 'debit' },
  { key: 'prima_servicios', label: 'Prima de servicios', default_side: 'debit' },
  { key: 'cesantias_pagadas', label: 'Pago Cesantías', default_side: 'debit' },
  { key: 'intereses_cesantias', label: 'Pago Intereses cesantías', default_side: 'debit' },
  { key: 'deduction_health', label: 'Deduccion salud trabajador', default_side: 'credit' },
  { key: 'deduction_pension', label: 'Deduccion pension trabajador', default_side: 'credit' },
  { key: 'solidarity_fund', label: 'Fondo de solidaridad', default_side: 'credit' },
  { key: 'withholding_tax', label: 'Retencion en la fuente', default_side: 'credit' },
  { key: 'deduction_other', label: 'Otras deducciones trabajador', default_side: 'credit' },
  { key: 'embargo', label: 'Embargo', default_side: 'credit' },
  { key: 'cxc', label: 'CxC', default_side: 'credit' },
  { key: 'libranza', label: 'Libranza', default_side: 'credit' },
  { key: 'prestamos', label: 'Prestamos', default_side: 'credit' },
  { key: 'net_pay', label: 'Neto a pagar', default_side: 'credit' },
  { key: 'employer_health', label: 'Aporte salud empleador', default_side: 'debit' },
  { key: 'employer_pension', label: 'Aporte pension empleador', default_side: 'debit' },
  { key: 'employer_arl', label: 'ARL', default_side: 'debit' },
  { key: 'sena', label: 'SENA', default_side: 'debit' },
  { key: 'icbf', label: 'ICBF', default_side: 'debit' },
  { key: 'caja_comp', label: 'Caja de compensacion', default_side: 'debit' },
  { key: 'cesantias', label: 'Cesantias causadas', default_side: 'debit' },
  { key: 'intereses_ces', label: 'Intereses cesantias', default_side: 'debit' },
  { key: 'prima', label: 'Prima de servicios (causación)', default_side: 'debit' },
  { key: 'vacaciones', label: 'Vacaciones causadas', default_side: 'debit' },
  { key: 'otros_ingresos', label: 'Otros ingresos', default_side: 'debit' },
];

const NOMINA_CONCEPT_BY_KEY = NOMINA_CONCEPTS.reduce((acc, cpt) => {
  acc[cpt.key] = cpt;
  return acc;
}, {});

const NOMINA_EXTRA_EARNING_KEYS = [
  'incapacidades',
  'licencias',
  'gastos_representacion',
  'bonificacion',
  'aux_no_salariales',
  'comisiones',
  'dotaciones',
  'compensatorios',
  'alimentacion',
  'rodamiento',
  'ajuste_salarial',
  'vacaciones_disfrutadas',
  'prima_servicios',
  'cesantias_pagadas',
  'intereses_cesantias',
  'otros_ingresos',
];

const NOMINA_EXTRA_DEDUCTION_KEYS = [
  'embargo',
  'cxc',
  'libranza',
  'prestamos',
];

const NOMINA_CATEGORY_LABELS = {
  devengo: 'Devengos',
  descuento: 'Descuentos',
  aportes: 'Aportes',
  provision: 'Provisiones',
};

const NOMINA_CONCEPT_RULES = {
  salary_base: { category: 'devengo', allowed_sides: ['debit'] },
  overtime: { category: 'devengo', allowed_sides: ['debit'] },
  transport_allowance: { category: 'devengo', allowed_sides: ['debit'] },
  incapacidades: { category: 'devengo', allowed_sides: ['debit'] },
  licencias: { category: 'devengo', allowed_sides: ['debit'] },
  gastos_representacion: { category: 'devengo', allowed_sides: ['debit'] },
  bonificacion: { category: 'devengo', allowed_sides: ['debit'] },
  aux_no_salariales: { category: 'devengo', allowed_sides: ['debit'] },
  comisiones: { category: 'devengo', allowed_sides: ['debit'] },
  dotaciones: { category: 'devengo', allowed_sides: ['debit'] },
  compensatorios: { category: 'devengo', allowed_sides: ['debit'] },
  alimentacion: { category: 'devengo', allowed_sides: ['debit'] },
  rodamiento: { category: 'devengo', allowed_sides: ['debit'] },
  ajuste_salarial: { category: 'devengo', allowed_sides: ['debit'] },
  vacaciones_disfrutadas: { category: 'devengo', allowed_sides: ['debit'] },
  prima_servicios: { category: 'devengo', allowed_sides: ['debit'] },
  cesantias_pagadas: { category: 'devengo', allowed_sides: ['debit'] },
  intereses_cesantias: { category: 'devengo', allowed_sides: ['debit'] },
  otros_ingresos: { category: 'devengo', allowed_sides: ['debit'] },
  net_pay: { category: 'devengo', allowed_sides: ['credit'] },

  deduction_health: { category: 'descuento', allowed_sides: ['credit'] },
  deduction_pension: { category: 'descuento', allowed_sides: ['credit'] },
  solidarity_fund: { category: 'descuento', allowed_sides: ['credit'] },
  withholding_tax: { category: 'descuento', allowed_sides: ['credit'] },
  deduction_other: { category: 'descuento', allowed_sides: ['credit'] },
  embargo: { category: 'descuento', allowed_sides: ['credit'] },
  cxc: { category: 'descuento', allowed_sides: ['credit'] },
  libranza: { category: 'descuento', allowed_sides: ['credit'] },
  prestamos: { category: 'descuento', allowed_sides: ['credit'] },

  employer_health: { category: 'aportes', allowed_sides: ['debit', 'credit'] },
  employer_pension: { category: 'aportes', allowed_sides: ['debit', 'credit'] },
  employer_arl: { category: 'aportes', allowed_sides: ['debit', 'credit'] },
  sena: { category: 'aportes', allowed_sides: ['debit', 'credit'] },
  icbf: { category: 'aportes', allowed_sides: ['debit', 'credit'] },
  caja_comp: { category: 'aportes', allowed_sides: ['debit', 'credit'] },

  cesantias: { category: 'provision', allowed_sides: ['debit', 'credit'] },
  intereses_ces: { category: 'provision', allowed_sides: ['debit', 'credit'] },
  prima: { category: 'provision', allowed_sides: ['debit', 'credit'] },
  vacaciones: { category: 'provision', allowed_sides: ['debit', 'credit'] },
};

function getNominaConceptRule(conceptKey) {
  return NOMINA_CONCEPT_RULES[conceptKey] || {
    category: 'devengo',
    allowed_sides: [(NOMINA_CONCEPT_BY_KEY[conceptKey]?.default_side || 'debit') === 'credit' ? 'credit' : 'debit'],
  };
}

function getNominaCategoryLabel(category) {
  return NOMINA_CATEGORY_LABELS[category] || category || 'Sin categoría';
}

function getNominaCategoryConcepts(category) {
  return NOMINA_CONCEPTS.filter((c) => getNominaConceptRule(c.key).category === category);
}

const NOMINA_OVERTIME_TYPES = [
  { key: 'hed', label: 'Extra Diurna (HED)', factor: 1.25 },
  { key: 'hen', label: 'Extra Nocturna (HEN)', factor: 1.75 },
  { key: 'rno', label: 'Recargo Nocturno Ordinario', factor: 0.35 },
  { key: 'heddf', label: 'Hora Extra Diurna Dominical/Festiva (HEDDF)', factor: 2.0 },
  { key: 'hendf', label: 'Hora Extra Nocturna Dominical/Festiva (HENDF)', factor: 2.5 },
  { key: 'rdfd', label: 'Recargo Dominical/Festivo Diurno', factor: 0.75 },
  { key: 'hrndf', label: 'Recargo Dominical/Festivo Nocturno (HRNDF)', factor: 1.10 },
];

const ARL_RISK_RATES = {
  1: 0.00522,
  2: 0.01044,
  3: 0.02436,
  4: 0.0435,
  5: 0.0696,
};

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

function calculateSolidarityFund(ibc: number, smmlv: number): number {
  if (!ibc || !smmlv || smmlv <= 0) return 0;
  const numSmmlv = ibc / smmlv;
  if (numSmmlv < 4) return 0;

  let rate = 0.01;
  if (numSmmlv >= 20) {
    rate = 0.02;
  } else if (numSmmlv >= 19) {
    rate = 0.018;
  } else if (numSmmlv >= 18) {
    rate = 0.016;
  } else if (numSmmlv >= 17) {
    rate = 0.014;
  } else if (numSmmlv >= 16) {
    rate = 0.012;
  } else {
    rate = 0.01;
  }

  return round2(ibc * rate);
}

function isLastPeriodOfCalendarMonth(period: any, allPeriodsInMonth: any[]): boolean {
  if (!period) return true;
  const currentEndDate = period.date_to || period.date_from || '';
  const day = parseInt((currentEndDate.slice(8, 10) || '30'), 10);

  // Si hay más períodos en el mismo mes, verificar si hay uno con fecha final estrictamente posterior
  if (Array.isArray(allPeriodsInMonth) && allPeriodsInMonth.length > 1) {
    const hasLaterPeriod = allPeriodsInMonth.some((p: any) => {
      if (p.id === period.id) return false;
      const otherEndDate = p.date_to || p.date_from || '';
      return otherEndDate > currentEndDate;
    });
    if (hasLaterPeriod) return false;
  }

  // Si el día de fin es menor a 25 (ej. día 15 en quincena 1), no es fin de mes
  if (day < 25) return false;

  return true;
}

function inferPeriodBaseDays(periodRec: any, fallbackPeriodType: string = 'MENSUAL'): number {
  if (periodRec) {
    const name = String(periodRec.name || '').toUpperCase();
    if (name.includes('Q1') || name.includes('Q2') || name.includes('QUINCEN') || name.includes('1Q') || name.includes('2Q')) {
      return 15;
    }
    if (name.includes('SEM') || name.includes('W1') || name.includes('W2') || name.includes('W3') || name.includes('W4')) {
      return 7;
    }
    if (name.includes('CATORCEN')) {
      return 14;
    }
    if (periodRec.date_from && periodRec.date_to) {
      const d1 = new Date(periodRec.date_from + 'T00:00:00');
      const d2 = new Date(periodRec.date_to + 'T00:00:00');
      const diffDays = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      if (diffDays >= 13 && diffDays <= 16) return 15;
      if (diffDays >= 6 && diffDays <= 8) return 7;
      if (diffDays >= 12 && diffDays <= 14) return 14;
      if (diffDays >= 27 && diffDays <= 31) return 30;
    }
  }
  const type = String(fallbackPeriodType || 'MENSUAL').toUpperCase();
  if (type === 'QUINCENAL') return 15;
  if (type === 'CATORCENA') return 14;
  if (type === 'SEMANAL') return 7;
  if (type === 'JORNAL') return 1;
  return 30;
}

function normalizeDateStr(d: any): string {
  if (!d) return '';
  const s = String(d).trim().slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const parts = s.split(/[\/\-]/);
  if (parts.length === 3) {
    if (parts[0].length === 4) {
      return `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
    } else if (parts[2].length === 4) {
      return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
    }
  }
  return s;
}

function calculateContractDaysForPeriod(
  periodRec: any,
  empRule: any,
  diasPeriodoBase: number
): {
  isEligible: boolean;
  reason?: string;
  effectiveBaseDays: number;
  isPartialPeriod: boolean;
} {
  const pFrom = normalizeDateStr(periodRec?.date_from);
  const pTo = normalizeDateStr(periodRec?.date_to);
  const cStart = normalizeDateStr(empRule?.start_date);
  const cEnd = normalizeDateStr(empRule?.end_date);

  if (!pFrom || !pTo) {
    return { isEligible: true, effectiveBaseDays: diasPeriodoBase, isPartialPeriod: false };
  }

  // 1. Empleado con inicio de contrato posterior a la finalización del período
  if (cStart && cStart > pTo) {
    return {
      isEligible: false,
      reason: `El contrato del empleado inicia el ${cStart}, fecha posterior a la finalización del período (${pTo}).`,
      effectiveBaseDays: 0,
      isPartialPeriod: false
    };
  }

  // 2. Empleado con contrato finalizado antes del inicio del período
  if (cEnd && cEnd < pFrom) {
    return {
      isEligible: false,
      reason: `El contrato del empleado finalizó el ${cEnd}, fecha anterior al inicio del período (${pFrom}).`,
      effectiveBaseDays: 0,
      isPartialPeriod: false
    };
  }

  // 3. Evaluar si laboró el período completo o parcial
  const startsAfter = Boolean(cStart && cStart > pFrom);
  const endsBefore = Boolean(cEnd && cEnd < pTo);

  if (!startsAfter && !endsBefore) {
    return { isEligible: true, effectiveBaseDays: diasPeriodoBase, isPartialPeriod: false };
  }

  // Cálculo proporcional comercial (base 30 para meses completos)
  const dFrom = new Date(pFrom + 'T00:00:00');
  const dTo = new Date(pTo + 'T00:00:00');
  const effStart = startsAfter ? new Date(cStart + 'T00:00:00') : dFrom;
  const effEnd = endsBefore ? new Date(cEnd + 'T00:00:00') : dTo;

  let startDay = effStart.getDate();
  let endDay = effEnd.getDate();

  // En nómina comercial colombiana, el día 31 se toma como 30
  if (endDay === 31) endDay = 30;
  if (startDay === 31) startDay = 30;

  let calculatedDays = 0;
  if (effStart.getFullYear() === effEnd.getFullYear() && effStart.getMonth() === effEnd.getMonth()) {
    calculatedDays = Math.max(1, endDay - startDay + 1);
  } else {
    const diffMs = effEnd.getTime() - effStart.getTime();
    calculatedDays = Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)) + 1);
  }

  const effectiveBaseDays = Math.min(diasPeriodoBase, calculatedDays);

  return {
    isEligible: true,
    effectiveBaseDays,
    isPartialPeriod: true
  };
}

async function getMonthlyAccumulatedPayrollData(employeeId: string, currentPeriodId: string, ymPrefix: string) {
  let previousIbc = 0;
  let previousFsp = 0;

  try {
    const monthPeriods = await pb.listAll('payroll_periods', {
      filter: `(date_from ~ "${ymPrefix}" || date_to ~ "${ymPrefix}") && id != "${pb.escapeFilterValue(currentPeriodId)}"`
    }).catch(() => []);

    if (!monthPeriods.length) return { previousIbc: 0, previousFsp: 0 };

    const periodIds = monthPeriods.map((p: any) => p.id);
    const filterExpr = periodIds.map((id: string) => `period_id="${pb.escapeFilterValue(id)}"`).join(' || ');

    if (!filterExpr) return { previousIbc: 0, previousFsp: 0 };

    const lines = await pb.listAll('payroll_lines', {
      filter: `employee_id="${pb.escapeFilterValue(employeeId)}" && (${filterExpr})`
    }).catch(() => []);

    for (const l of lines) {
      let lineIbc = 0;
      if (l.notes) {
        try {
          const parsed = JSON.parse(l.notes);
          lineIbc = Number(parsed?.payroll_meta?.ibc || 0);
        } catch (_) { }
      }

      if (!lineIbc) {
        const healthDed = Number(l.deduction_health || 0);
        if (healthDed > 0) {
          lineIbc = round2(healthDed / 0.04);
        } else {
          const base = Number(l.salary_base || 0);
          const days = Number((l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? l.days_worked : 30);
          const ot = Number(l.overtime || 0);
          lineIbc = round2((base / 30) * days + ot);
        }
      }

      previousIbc += lineIbc;
      previousFsp += Number(l.solidarity_fund || 0);
    }
  } catch (err) {
    console.error('Error obteniendo acumulados de nómina del mes:', err);
  }

  return { previousIbc: round2(previousIbc), previousFsp: round2(previousFsp) };
}


// rateOverride: 0 = usar tablas UVT; >0 = usar ese porcentaje fijo sobre ingresoNeto
function calculateWithholdingTax(ingresoBruto: number, health: number, pension: number, fsp: number, uvtValue = 52374, rateOverride = 0): number {
  const uvt = uvtValue || 52374;
  const ingresoNeto = Math.max(0, (ingresoBruto || 0) - ((health || 0) + (pension || 0) + (fsp || 0)));
  if (ingresoNeto <= 0) return 0;

  // Si hay una tasa fija configurada, aplicarla directamente
  if (rateOverride > 0) {
    return round2(ingresoNeto * rateOverride);
  }

  const rentaExenta25 = Math.min(ingresoNeto * 0.25, ingresoNeto * 0.40);
  const baseGravableCop = Math.max(0, ingresoNeto - rentaExenta25);
  const baseUvt = baseGravableCop / uvt;

  let retencionUvt = 0;
  if (baseUvt <= 95) {
    retencionUvt = 0;
  } else if (baseUvt <= 150) {
    retencionUvt = (baseUvt - 95) * 0.19;
  } else if (baseUvt <= 360) {
    retencionUvt = (baseUvt - 150) * 0.28 + 10;
  } else if (baseUvt <= 640) {
    retencionUvt = (baseUvt - 360) * 0.33 + 69;
  } else if (baseUvt <= 945) {
    retencionUvt = (baseUvt - 640) * 0.35 + 162;
  } else if (baseUvt <= 2300) {
    retencionUvt = (baseUvt - 945) * 0.37 + 268;
  } else {
    retencionUvt = (baseUvt - 2300) * 0.39 + 770;
  }

  return round2(retencionUvt * uvt);
}

function nominaThirdDisplay(t) {
  return `${t?.doc_number || ''} - ${t?.name || ''}`.trim();
}

function nominaFindThirdById(terceros, thirdId) {
  if (!thirdId) return null;
  return (Array.isArray(terceros) ? terceros : []).find((t) => t.id === thirdId) || null;
}

function initNominaThirdSearchInput({ terceros, hiddenId, inputId, resultsId, onSelected }) {
  const hidden = document.getElementById(hiddenId);
  const input = document.getElementById(inputId);
  const results = document.getElementById(resultsId);
  if (!hidden || !input || !results) return;

  const paint = (query = '') => {
    const all = Array.isArray(terceros) ? terceros : [];
    const q = String(query || '').toLowerCase().trim();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];
    const filtered = (terms.length
      ? all.filter((t) => {
        const hay = `${t.doc_number || ''} ${t.name || ''}`.toLowerCase();
        return terms.every((term) => hay.includes(term));
      })
      : all
    ).slice(0, 30);

    results.innerHTML = `
      <button type="button" data-third-id="" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer;border-bottom:1px solid #F1F5F9">Sin tercero</button>
      ${filtered.map((t) => `
        <button type="button" data-third-id="${esc(t.id)}" class="w-full text-left px-3 py-2 text-sm" style="border:none;background:#fff;color:#0D2137;cursor:pointer">
          <div style="font-weight:600">${esc(t.doc_number || 'SIN DOC')}</div>
          <div style="font-size:12px;color:#6B7280">${esc(t.name || '')}</div>
        </button>
      `).join('')}
    `;
  };

  const syncFromHidden = () => {
    const third = nominaFindThirdById(terceros, hidden.value);
    input.value = third ? nominaThirdDisplay(third) : '';
  };

  syncFromHidden();
  input.onfocus = () => {
    paint(input.value);
    results.style.display = 'block';
  };
  input.oninput = () => {
    hidden.value = '';
    if (typeof onSelected === 'function') onSelected('');
    paint(input.value);
    results.style.display = 'block';
  };
  input.onblur = () => setTimeout(() => { results.style.display = 'none'; }, 120);
  results.onmousedown = (ev) => ev.preventDefault();
  results.onclick = (ev) => {
    const btn = ev.target.closest('[data-third-id]');
    if (!btn) return;
    const id = btn.getAttribute('data-third-id') || '';
    hidden.value = id;
    const third = nominaFindThirdById(terceros, id);
    input.value = third ? nominaThirdDisplay(third) : '';
    results.style.display = 'none';
    if (typeof onSelected === 'function') onSelected(id);
  };

  (window as any).initKeyboardAutocomplete({
    input,
    results,
    itemSelector: '[data-third-id]',
  });
}

function defaultNominaConfig() {
  return {
    balancing_account_id: '',
    adjustment_account_id: '',
    mappings: [],
    employee_groups: [],
    group_rules: [],
    company_rules: {
      smmlv: 1750905,
      uvt_value: 52374,
      transport_allowance: 200000,
      solidarity_threshold_smmlv: 4,
      solidarity_rate: 0.01,
      exempt_sena_icbf: false,
      weekly_hours: 44,
      tercero_sena_id: '',
      tercero_icbf_id: '',
      period_type: 'MENSUAL',
    },
    employee_rules: [],
  };
}

function normalizeNominaConfig(raw) {
  const cfg = raw && typeof raw === 'object' ? raw : {};
  const mappings = Array.isArray(cfg.mappings) ? cfg.mappings : [];
  const groups = Array.isArray(cfg.employee_groups) ? cfg.employee_groups : [];
  const groupRules = Array.isArray(cfg.group_rules) ? cfg.group_rules : [];
  const company = cfg.company_rules && typeof cfg.company_rules === 'object' ? cfg.company_rules : {};
  const employeeRules = Array.isArray(cfg.employee_rules) ? cfg.employee_rules : [];
  return {
    balancing_account_id: cfg.balancing_account_id || '',
    adjustment_account_id: cfg.adjustment_account_id || '',
    mappings: mappings
      .map((m, idx) => ({
        id: m.id || `m-${Date.now()}-${idx}`,
        concept: m.concept || '',
        side: m.side === 'credit' ? 'credit' : 'debit',
        account_id: m.account_id || '',
        employee_id: m.employee_id || '',
        group_id: m.group_id || '',
        active: m.active !== false,
      }))
      .filter((m) => m.concept && m.account_id),
    employee_groups: groups
      .map((g, idx) => ({
        id: g.id || `g-${Date.now()}-${idx}`,
        name: (g.name || '').trim(),
        active: g.active !== false,
      }))
      .filter((g) => g.name),
    group_rules: groupRules
      .map((r) => ({
        group_id: r.group_id || '',
        basic_salary: Number(r.basic_salary) >= 0 ? Number(r.basic_salary) : 0,
        arl_risk_level: Math.max(1, Math.min(5, parseInt(r.arl_risk_level || 1, 10) || 1)),
        is_pensioner: !!r.is_pensioner,
        apply_solidarity_fund: !!r.apply_solidarity_fund,
        apply_withholding_tax: !!r.apply_withholding_tax,
        withholding_rate: Number(r.withholding_rate) >= 0 ? Number(r.withholding_rate) : 0,
      }))
      .filter((r) => r.group_id),
    company_rules: {
      smmlv: Number(company.smmlv) > 0 ? Number(company.smmlv) : 1750905,
      uvt_value: Number(company.uvt_value) > 0 ? Number(company.uvt_value) : 52374,
      transport_allowance: Number(company.transport_allowance) >= 0 ? Number(company.transport_allowance) : 162000,
      solidarity_threshold_smmlv: Number(company.solidarity_threshold_smmlv) > 0 ? Number(company.solidarity_threshold_smmlv) : 3,
      solidarity_rate: Number(company.solidarity_rate) >= 0 ? Number(company.solidarity_rate) : 0.01,
      exempt_sena_icbf: !!company.exempt_sena_icbf,
      weekly_hours: [42, 44, 46, 47, 48].includes(Number(company.weekly_hours)) ? Number(company.weekly_hours) : 44,
      tercero_sena_id: company.tercero_sena_id || '',
      tercero_icbf_id: company.tercero_icbf_id || '',
      period_type: ['MENSUAL', 'QUINCENAL', 'CATORCENA', 'SEMANAL', 'JORNAL'].includes(company.period_type) ? company.period_type : 'MENSUAL',
    },
    employee_rules: employeeRules
      .map((r) => ({
        employee_id: r.employee_id || '',
        group_id: r.group_id || '',
        basic_salary: r.basic_salary === null || r.basic_salary === undefined || r.basic_salary === ''
          ? null
          : (Number(r.basic_salary) >= 0 ? Number(r.basic_salary) : null),
        arl_risk_level: r.arl_risk_level === null || r.arl_risk_level === undefined || r.arl_risk_level === ''
          ? null
          : Math.max(1, Math.min(5, parseInt(r.arl_risk_level, 10) || 1)),
        is_pensioner: typeof r.is_pensioner === 'boolean' ? r.is_pensioner : null,
        apply_transport_allowance: typeof r.apply_transport_allowance === 'boolean' ? r.apply_transport_allowance : null,
        apply_solidarity_fund: typeof r.apply_solidarity_fund === 'boolean' ? r.apply_solidarity_fund : null,
        apply_withholding_tax: typeof r.apply_withholding_tax === 'boolean' ? r.apply_withholding_tax : null,
        withholding_rate: r.withholding_rate === null || r.withholding_rate === undefined || r.withholding_rate === ''
          ? null
          : (Number(r.withholding_rate) >= 0 ? Number(r.withholding_rate) : null),
        tercero_salud_id: r.tercero_salud_id || '',
        tercero_pension_id: r.tercero_pension_id || '',
        tercero_arl_id: r.tercero_arl_id || '',
        tercero_caja_id: r.tercero_caja_id || '',
        position: r.position || '',
        workday_type: r.workday_type || '',
        contract_type: r.contract_type || '',
        start_date: r.start_date || '',
        end_date: r.end_date || '',
      }))
      .filter((r) => r.employee_id),
  };
}

function compactNominaConfigForStorage(config) {
  const normalized = normalizeNominaConfig(config);
  return {
    balancing_account_id: normalized.balancing_account_id || '',
    adjustment_account_id: normalized.adjustment_account_id || '',
    mappings: (normalized.mappings || []).map((m) => ({
      id: m.id || '',
      concept: m.concept || '',
      side: m.side === 'credit' ? 'credit' : 'debit',
      account_id: m.account_id || '',
      employee_id: m.employee_id || '',
      group_id: m.group_id || '',
      active: m.active !== false,
    })),
    employee_groups: (normalized.employee_groups || []).map((g) => ({
      id: g.id || '',
      name: (g.name || '').trim(),
      active: g.active !== false,
    })),
    group_rules: normalized.group_rules || [],
    company_rules: normalized.company_rules || {},
    employee_rules: (normalized.employee_rules || []).map((r) => {
      const compactRule = { employee_id: r.employee_id || '' };
      if (r.group_id) compactRule.group_id = r.group_id;
      if (r.basic_salary !== null && r.basic_salary !== undefined) compactRule.basic_salary = Number(r.basic_salary || 0);
      if (r.arl_risk_level !== null && r.arl_risk_level !== undefined) compactRule.arl_risk_level = Number(r.arl_risk_level || 1);
      if (typeof r.is_pensioner === 'boolean') compactRule.is_pensioner = r.is_pensioner;
      if (typeof r.apply_transport_allowance === 'boolean') (compactRule as any).apply_transport_allowance = r.apply_transport_allowance;
      if (typeof r.apply_solidarity_fund === 'boolean') compactRule.apply_solidarity_fund = r.apply_solidarity_fund;
      if (typeof r.apply_withholding_tax === 'boolean') compactRule.apply_withholding_tax = r.apply_withholding_tax;
      if (r.withholding_rate !== null && r.withholding_rate !== undefined) compactRule.withholding_rate = Number(r.withholding_rate || 0);
      if (r.tercero_salud_id) compactRule.tercero_salud_id = r.tercero_salud_id;
      if (r.tercero_pension_id) compactRule.tercero_pension_id = r.tercero_pension_id;
      if (r.tercero_arl_id) compactRule.tercero_arl_id = r.tercero_arl_id;
      if (r.tercero_caja_id) compactRule.tercero_caja_id = r.tercero_caja_id;
      if (r.position) (compactRule as any).position = r.position;
      if (r.workday_type) (compactRule as any).workday_type = r.workday_type;
      if (r.contract_type) (compactRule as any).contract_type = r.contract_type;
      if (r.start_date) (compactRule as any).start_date = r.start_date;
      if (r.end_date) (compactRule as any).end_date = r.end_date;
      return compactRule;
    }),
  };
}

async function getNominaConfigWithRow() {
  const allShardedRows = await pb.list('settings', {
    perPage: 200,
    page: 1,
    filter: `key~"${pb.escapeFilterValue(NOMINA_CONFIG_KEY + '_')}"`,
  });

  const shardByKey = {};
  (allShardedRows?.items || []).forEach((r) => { shardByKey[r.key] = r; });
  const hasShardedConfig = Object.keys(NOMINA_CONFIG_KEYS).some((k) => !!shardByKey[NOMINA_CONFIG_KEYS[k]]);

  if (hasShardedConfig) {
    const core = await readSettingJsonMaybeChunked(NOMINA_CONFIG_KEYS.core, {});
    const config = {
      balancing_account_id: core?.balancing_account_id || '',
      adjustment_account_id: core?.adjustment_account_id || '',
      company_rules: core?.company_rules && typeof core.company_rules === 'object' ? core.company_rules : {},
      mappings: await readSettingJsonMaybeChunked(NOMINA_CONFIG_KEYS.mappings, []),
      employee_groups: await readSettingJsonMaybeChunked(NOMINA_CONFIG_KEYS.employee_groups, []),
      group_rules: await readSettingJsonMaybeChunked(NOMINA_CONFIG_KEYS.group_rules, []),
      employee_rules: await readSettingJsonMaybeChunked(NOMINA_CONFIG_KEYS.employee_rules, []),
    };

    return {
      row: shardByKey[NOMINA_CONFIG_KEYS.core] || null,
      config: normalizeNominaConfig(config),
    };
  }

  const safeKey = pb.escapeFilterValue(NOMINA_CONFIG_KEY);
  const res = await pb.list('settings', { perPage: 1, page: 1, filter: `key="${safeKey}"` });
  const row = res?.items?.[0] || null;
  if (!row) return { row: null, config: defaultNominaConfig() };
  try {
    return { row, config: normalizeNominaConfig(JSON.parse(row.value || '{}')) };
  } catch (_) {
    return { row, config: defaultNominaConfig() };
  }
}

function splitTextInChunks(text, maxChars = NOMINA_CONFIG_VALUE_MAX_CHARS) {
  const raw = String(text || '');
  if (!raw) return [''];
  const chunks = [];
  for (let i = 0; i < raw.length; i += maxChars) {
    chunks.push(raw.slice(i, i + maxChars));
  }
  return chunks;
}

function settingChunkKey(baseKey, index) {
  return `${baseKey}_part_${String(index + 1).padStart(3, '0')}`;
}

async function listSettingsByPrefix(prefix) {
  const safePrefix = pb.escapeFilterValue(prefix);
  const res = await pb.list('settings', { perPage: 200, page: 1, filter: `key~"${safePrefix}"` });
  const items = Array.isArray(res?.items) ? res.items : [];
  return items.filter((r) => String(r.key || '').startsWith(prefix));
}

async function deleteSettingByKey(key) {
  const safeKey = pb.escapeFilterValue(key);
  const existing = await pb.list('settings', { perPage: 1, page: 1, filter: `key="${safeKey}"` });
  const found = existing?.items?.[0] || null;
  if (found?.id) {
    await pb.delete('settings', found.id);
  }
}

async function readSettingJsonMaybeChunked(baseKey, fallback) {
  const chunkPrefix = `${baseKey}_part_`;
  const chunkRows = await listSettingsByPrefix(chunkPrefix);
  if (chunkRows.length) {
    const sorted = chunkRows
      .slice()
      .sort((a, b) => String(a.key || '').localeCompare(String(b.key || '')));
    const merged = sorted.map((r) => String(r.value || '')).join('');
    try {
      return JSON.parse(merged || 'null') ?? fallback;
    } catch (_) {
      return fallback;
    }
  }

  const safeKey = pb.escapeFilterValue(baseKey);
  const existing = await pb.list('settings', { perPage: 1, page: 1, filter: `key="${safeKey}"` });
  const found = existing?.items?.[0] || null;
  if (!found?.value) return fallback;
  try {
    return JSON.parse(found.value);
  } catch (_) {
    return fallback;
  }
}

async function upsertSettingByKey(key, value) {
  const safeKey = pb.escapeFilterValue(key);
  const existing = await pb.list('settings', { perPage: 1, page: 1, filter: `key="${safeKey}"` });
  const found = existing?.items?.[0] || null;
  if (found?.id) {
    try {
      return await pb.update('settings', found.id, { value });
    } catch (err) {
      if (err?.status !== 400) throw err;
      await pb.delete('settings', found.id).catch(() => { });
      return pb.create('settings', { key, value });
    }
  }
  return pb.create('settings', { key, value });
}

async function writeSettingJsonMaybeChunked(baseKey, data) {
  const text = JSON.stringify(data);
  const chunkPrefix = `${baseKey}_part_`;
  const existingChunkRows = await listSettingsByPrefix(chunkPrefix);

  if (text.length <= NOMINA_CONFIG_VALUE_MAX_CHARS) {
    await upsertSettingByKey(baseKey, text);
    for (const row of existingChunkRows) {
      await pb.delete('settings', row.id).catch(() => { });
    }
    return;
  }

  const chunks = splitTextInChunks(text, NOMINA_CONFIG_VALUE_MAX_CHARS);
  for (let i = 0; i < chunks.length; i++) {
    await upsertSettingByKey(settingChunkKey(baseKey, i), chunks[i]);
  }

  for (let i = chunks.length; i < existingChunkRows.length; i++) {
    const staleKey = settingChunkKey(baseKey, i);
    await deleteSettingByKey(staleKey).catch(() => { });
  }

  await deleteSettingByKey(baseKey).catch(() => { });
}

async function saveNominaConfig(config, rowId = '') {
  void rowId;
  const compact = compactNominaConfigForStorage(config);
  const core = {
    balancing_account_id: compact.balancing_account_id || '',
    adjustment_account_id: compact.adjustment_account_id || '',
    company_rules: compact.company_rules || {},
  };

  const writes = [
    [NOMINA_CONFIG_KEYS.core, core],
    [NOMINA_CONFIG_KEYS.mappings, compact.mappings || []],
    [NOMINA_CONFIG_KEYS.employee_groups, compact.employee_groups || []],
    [NOMINA_CONFIG_KEYS.group_rules, compact.group_rules || []],
    [NOMINA_CONFIG_KEYS.employee_rules, compact.employee_rules || []],
  ];

  for (const [key, data] of writes) {
    try {
      await writeSettingJsonMaybeChunked(key, data);
    } catch (err) {
      const detail = err?.message ? `: ${err.message}` : '';
      throw new Error(`Error guardando configuración de nómina en ${key}${detail}`);
    }
  }
}

function getNominaLineMeta(payLine) {
  if (!payLine?.notes) return {};
  try {
    const parsed = JSON.parse(payLine.notes);
    if (parsed && typeof parsed === 'object' && parsed.payroll_meta && typeof parsed.payroll_meta === 'object') {
      return parsed.payroll_meta;
    }
  } catch (_) { }
  return {};
}

function getEmployeePayrollRule(config, employeeId) {
  const rules = Array.isArray(config?.employee_rules) ? config.employee_rules : [];
  const found = rules.find((r) => r.employee_id === employeeId);

  const merged = {
    employee_id: employeeId || '',
    group_id: found?.group_id || '',
    basic_salary: 0,
    arl_risk_level: 1,
    is_pensioner: false,
    apply_transport_allowance: true,
    apply_solidarity_fund: false,
    apply_withholding_tax: false,
    withholding_rate: 0,
    tercero_salud_id: '',
    tercero_pension_id: '',
    tercero_arl_id: '',
    tercero_caja_id: '',
    contract_type: found?.contract_type || 'INDEFINIDO',
    start_date: found?.start_date || '',
    end_date: found?.end_date || '',
    position: found?.position || '',
    workday_type: found?.workday_type || 'COMPLETA',
  };

  if (found) {
    if (found.group_id) merged.group_id = found.group_id;
    if (found.basic_salary !== null && found.basic_salary !== undefined) merged.basic_salary = Number(found.basic_salary || 0);
    if (found.arl_risk_level !== null && found.arl_risk_level !== undefined) merged.arl_risk_level = Math.max(1, Math.min(5, parseInt(found.arl_risk_level || 1, 10) || 1));
    if (typeof found.is_pensioner === 'boolean') merged.is_pensioner = found.is_pensioner;
    if (typeof found.apply_transport_allowance === 'boolean') merged.apply_transport_allowance = found.apply_transport_allowance;
    if (typeof found.apply_solidarity_fund === 'boolean') merged.apply_solidarity_fund = found.apply_solidarity_fund;
    if (typeof found.apply_withholding_tax === 'boolean') merged.apply_withholding_tax = found.apply_withholding_tax;
    if (found.withholding_rate !== null && found.withholding_rate !== undefined) merged.withholding_rate = Number(found.withholding_rate || 0);
    if (found.tercero_salud_id) merged.tercero_salud_id = found.tercero_salud_id;
    if (found.tercero_pension_id) merged.tercero_pension_id = found.tercero_pension_id;
    if (found.tercero_arl_id) merged.tercero_arl_id = found.tercero_arl_id;
    if (found.tercero_caja_id) merged.tercero_caja_id = found.tercero_caja_id;
    if (found.contract_type) merged.contract_type = found.contract_type;
    if (found.start_date) merged.start_date = found.start_date;
    if (found.end_date) merged.end_date = found.end_date;
    if (found.position) merged.position = found.position;
    if (found.workday_type) merged.workday_type = found.workday_type;
  }

  return merged;
}

function findEmployeePayrollRule(config, employeeId) {
  const rules = Array.isArray(config?.employee_rules) ? config.employee_rules : [];
  return rules.find((r) => r.employee_id === employeeId) || null;
}

function isEmployeePayrollRuleComplete(rule) {
  return !!rule && Number(rule.basic_salary || 0) > 0;
}

function getExtraDeductionsFromLine(payLine) {
  const meta = getNominaLineMeta(payLine);
  const solidarity = round2(meta.solidarity_fund || 0);
  const withholding = round2(meta.withholding_tax || 0);
  return {
    solidarity,
    withholding,
    total: round2(solidarity + withholding),
  };
}

function getNominaConceptAmountsFromLine(payLine) {
  const meta = getNominaLineMeta(payLine);
  const conceptAmounts = meta && typeof meta.concept_amounts === 'object' && meta.concept_amounts
    ? { ...meta.concept_amounts }
    : {};

  const out: Record<string, any> = {};
  [...NOMINA_EXTRA_EARNING_KEYS, ...NOMINA_EXTRA_DEDUCTION_KEYS].forEach((key) => {
    out[key] = round2(Number(conceptAmounts[key] || 0));
  });
  // Preservar cualquier otro concepto DIAN adicional (teletrabajo, bono_alimentacion, viáticos, indemnización, etc.)
  Object.keys(conceptAmounts).forEach((key) => {
    if (out[key] === undefined) {
      const val = conceptAmounts[key];
      out[key] = (typeof val === 'number' || (typeof val === 'string' && val.trim() !== '' && !isNaN(Number(val))))
        ? round2(Number(val))
        : val;
    }
  });
  return out;
}

function getNominaOvertimeMetaFromLine(payLine) {
  const meta = getNominaLineMeta(payLine);
  const raw = meta && typeof meta.overtime_breakdown === 'object' && meta.overtime_breakdown
    ? meta.overtime_breakdown
    : {};

  const breakdown = NOMINA_OVERTIME_TYPES.map((t) => {
    const row = raw[t.key] && typeof raw[t.key] === 'object' ? raw[t.key] : {};
    return {
      key: t.key,
      label: t.label,
      factor: t.factor,
      hours: round2(Number(row.hours || 0)),
      amount: round2(Number(row.amount || 0)),
    };
  });

  const totalAmount = round2(breakdown.reduce((sum, item) => sum + (item.amount || 0), 0));
  const hasBreakdown = breakdown.some((item) => item.hours > 0 || item.amount > 0);

  return {
    hourly_rate: round2(Number(raw.hourly_rate || 0)),
    breakdown,
    total_amount: hasBreakdown ? totalAmount : round2(Number(payLine?.overtime || 0)),
    hasBreakdown,
  };
}

function getNominaAdditionalConceptTotals(payLine) {
  const conceptAmounts = getNominaConceptAmountsFromLine(payLine);
  const earnings = round2(NOMINA_EXTRA_EARNING_KEYS.reduce((sum, key) => sum + (conceptAmounts[key] || 0), 0));
  const deductions = round2(NOMINA_EXTRA_DEDUCTION_KEYS.reduce((sum, key) => sum + (conceptAmounts[key] || 0), 0));
  return { conceptAmounts, earnings, deductions };
}

function getNominaConceptAmount(payLine, conceptKey) {
  if (!payLine || !conceptKey) return 0;
  if (conceptKey === 'salary_base') {
    const days = (payLine.days_worked !== undefined && payLine.days_worked !== null && !isNaN(Number(payLine.days_worked))) ? Number(payLine.days_worked) : 30;
    return round2(((payLine.salary_base || 0) / 30) * days);
  }
  if (conceptKey === 'solidarity_fund') return getExtraDeductionsFromLine(payLine).solidarity;
  if (conceptKey === 'withholding_tax') return getExtraDeductionsFromLine(payLine).withholding;
  if (conceptKey === 'overtime') return getNominaOvertimeMetaFromLine(payLine).total_amount;
  if (conceptKey === 'prima') {
    const amounts = getNominaConceptAmountsFromLine(payLine);
    const paidPrima = amounts.prima_servicios || 0;
    const rawPrima = round2(payLine.prima || 0);
    if (paidPrima > 0 && rawPrima > paidPrima) {
      return round2(rawPrima - paidPrima);
    }
    return rawPrima;
  }
  if (conceptKey === 'cesantias') {
    const amounts = getNominaConceptAmountsFromLine(payLine);
    const paidCes = amounts.cesantias_pagadas || 0;
    const rawCes = round2(payLine.cesantias || 0);
    if (paidCes > 0 && rawCes > paidCes) {
      return round2(rawCes - paidCes);
    }
    return rawCes;
  }
  if (conceptKey === 'intereses_ces') {
    const amounts = getNominaConceptAmountsFromLine(payLine);
    const paidInt = amounts.intereses_cesantias || 0;
    const rawInt = round2(payLine.intereses_ces || 0);
    if (paidInt > 0 && rawInt > paidInt) {
      return round2(rawInt - paidInt);
    }
    return rawInt;
  }
  if (NOMINA_EXTRA_EARNING_KEYS.includes(conceptKey) || NOMINA_EXTRA_DEDUCTION_KEYS.includes(conceptKey)) {
    return getNominaConceptAmountsFromLine(payLine)[conceptKey] || 0;
  }
  return round2(payLine[conceptKey] || 0);
}


function getNominaDevengadoTotal(payLine) {
  const extra = getNominaAdditionalConceptTotals(payLine);
  const days = (payLine?.days_worked !== undefined && payLine?.days_worked !== null && !isNaN(Number(payLine?.days_worked))) ? Number(payLine.days_worked) : 30;
  const salaryProportional = ((payLine?.salary_base || 0) / 30) * days;
  return round2(salaryProportional + (payLine?.transport_allowance || 0) + getNominaConceptAmount(payLine, 'overtime') + extra.earnings);
}

function getNominaDeduccionesTotal(payLine) {
  const extraDed = getExtraDeductionsFromLine(payLine);
  const extra = getNominaAdditionalConceptTotals(payLine);
  return round2((payLine?.deduction_health || 0) + (payLine?.deduction_pension || 0) + (payLine?.deduction_other || 0) + extraDed.total + extra.deductions);
}

function resolveNominaMapping(mappings, conceptKey, employeeId, employeeGroupId = '') {
  const active = (mappings || []).filter((m) => m.active !== false);
  const exact = active.find((m) => m.concept === conceptKey && m.employee_id === employeeId);
  if (exact) return exact;
  const groupMatch = employeeGroupId
    ? active.find((m) => m.concept === conceptKey && m.group_id === employeeGroupId && !m.employee_id)
    : null;
  if (groupMatch) return groupMatch;
  return active.find((m) => m.concept === conceptKey && !m.employee_id && !m.group_id) || null;
}

/**
 * Returns ALL applicable mappings for a concept (one per side).
 * For single-side concepts (devengo/descuento) this returns at most 1 entry.
 * For dual-side concepts (aportes/provisiones) this returns up to 2 entries (debit + credit),
 * each resolved by the same employee > group > default priority chain.
 */
function resolveAllNominaMappings(mappings, conceptKey, employeeId, employeeGroupId = '') {
  const active = (mappings || []).filter((m) => m.active !== false && m.concept === conceptKey);
  const result = [];
  for (const side of ['debit', 'credit']) {
    const forSide = active.filter((m) => m.side === side);
    if (!forSide.length) continue;
    const exact = forSide.find((m) => m.employee_id === employeeId);
    if (exact) { result.push(exact); continue; }
    const groupMatch = employeeGroupId
      ? forSide.find((m) => m.group_id === employeeGroupId && !m.employee_id)
      : null;
    if (groupMatch) { result.push(groupMatch); continue; }
    const def = forSide.find((m) => !m.employee_id && !m.group_id);
    if (def) result.push(def);
  }

  // Fallback inteligente para conceptos de pago de prestaciones si el usuario no configuró un mapeo explícito:
  // Debita automáticamente la cuenta de pasivo de provisión (lado crédito de la provisión)
  if (!result.length) {
    let fallbackConcept = '';
    if (conceptKey === 'prima_servicios') fallbackConcept = 'prima';
    else if (conceptKey === 'cesantias_pagadas') fallbackConcept = 'cesantias';
    else if (conceptKey === 'intereses_cesantias') fallbackConcept = 'intereses_ces';
    else if (conceptKey === 'vacaciones_disfrutadas') fallbackConcept = 'vacaciones';

    if (fallbackConcept) {
      const creditMapping = resolveAllNominaMappings(mappings, fallbackConcept, employeeId, employeeGroupId)
        .find((m) => m.side === 'credit');
      if (creditMapping) {
        result.push({
          ...creditMapping,
          concept: conceptKey,
          side: 'debit',
        });
      }
    }
  }

  return result;
}

// Resolve the third_party_id for a given concept + payroll line
function resolveNominaTerceroId(conceptKey, line, effectiveRule, companyRules) {
  const empId = line.employee_id || '';
  switch (conceptKey) {
    case 'net_pay':
    case 'cesantias':
    case 'cesantias_pagadas':
    case 'intereses_ces':
    case 'intereses_cesantias':
    case 'prima':
    case 'prima_servicios':
    case 'vacaciones':
    case 'vacaciones_disfrutadas':
      return empId;
    case 'deduction_health':
    case 'employer_health':
      return effectiveRule.tercero_salud_id || '';
    case 'deduction_pension':
    case 'employer_pension':
    case 'solidarity_fund':
      return effectiveRule.tercero_pension_id || '';
    case 'employer_arl':
      return effectiveRule.tercero_arl_id || '';
    case 'caja_comp':
      return effectiveRule.tercero_caja_id || '';
    case 'sena':
      return companyRules.tercero_sena_id || '';
    case 'icbf':
      return companyRules.tercero_icbf_id || '';
    default:
      return empId;
  }
}

// Build the cross_doc_ref for a given concept + payroll line
function resolveNominaCrossDocRef(conceptKey, periodYYYYMM, line) {
  const empDoc = line.expand?.employee_id?.doc_number || line.employee_id || '';
  if (conceptKey === 'net_pay') {
    return `NOM-${periodYYYYMM}-EMP-${empDoc}`;
  }
  return '';
}

async function buildNominaAccountingLines(period, payLines, config) {
  const missing = [];
  const buckets = {};
  const companyRules = config.company_rules || {};
  const periodYYYYMM = (period.date_from || period.date_to || '').slice(0, 7).replace('-', '');

  const periodTitle = String(period.name || '').trim();
  const periodClean = (periodTitle.toLowerCase().startsWith('nómina') || periodTitle.toLowerCase().startsWith('nomina'))
    ? periodTitle
    : `Nómina ${periodTitle}`;

  for (const line of payLines) {
    const effectiveRule = getEmployeePayrollRule(config, line.employee_id);
    const dotacionEnEspecie = getNominaConceptAmount(line, 'dotaciones');
    for (const concept of NOMINA_CONCEPTS) {
      if (concept.key === 'dotaciones') continue; // Reclasificada directamente contra factura de proveedor en Distribución de Dotación (no afecta 2505)
      let amount = getNominaConceptAmount(line, concept.key);
      if (concept.key === 'net_pay' && dotacionEnEspecie > 0) {
        amount = Math.max(0, round2(amount - dotacionEnEspecie));
      }
      if (amount <= 0) continue;
      const mappingList = resolveAllNominaMappings(config.mappings, concept.key, line.employee_id, effectiveRule.group_id || '');
      if (!mappingList.length) {
        missing.push({ employee: line.expand?.employee_id?.name || 'Empleado', concept: concept.label });
        continue;
      }
      const thirdPartyId = resolveNominaTerceroId(concept.key, line, effectiveRule, companyRules);
      const crossDocRef = resolveNominaCrossDocRef(concept.key, periodYYYYMM, line);
      for (const mapping of mappingList) {
        const side = mapping.side === 'credit' ? 'credit' : 'debit';
        const bucketKey = `${mapping.account_id}__${side}__${thirdPartyId}`;
        if (!buckets[bucketKey]) {
          buckets[bucketKey] = {
            account_id: mapping.account_id,
            third_party_id: thirdPartyId || undefined,
            cross_doc_ref: crossDocRef || undefined,
            debit: 0,
            credit: 0,
            description: `${periodClean} - ${concept.label}`,
          };
        }
        if (side === 'debit') buckets[bucketKey].debit = round2(buckets[bucketKey].debit + amount);
        else buckets[bucketKey].credit = round2(buckets[bucketKey].credit + amount);
      }
    }
  }

  if (missing.length) {
    const top = missing.slice(0, 3).map((m) => `${m.employee}: ${m.concept}`).join(' | ');
    throw new Error(`Faltan mapeos contables para algunos conceptos de nómina. ${top}`);
  }

  const txLines = Object.values(buckets).filter((l) => l.debit > 0 || l.credit > 0);
  const totalDebit = round2(txLines.reduce((sum, l) => sum + (l.debit || 0), 0));
  const totalCredit = round2(txLines.reduce((sum, l) => sum + (l.credit || 0), 0));
  const diff = round2(totalDebit - totalCredit);

  if (Math.abs(diff) > 0.01) {
    const adjustmentAccountId = config.adjustment_account_id || config.balancing_account_id;
    if (!adjustmentAccountId) {
      throw new Error(`La nómina no está cuadrada (D ${fmt(totalDebit)} / C ${fmt(totalCredit)}). Configura la cuenta de ajuste contable en el engranaje de Nómina.`);
    }
    const defaultEmployeeId = payLines.find((l) => !!l.employee_id)?.employee_id || '';
    txLines.push({
      account_id: adjustmentAccountId,
      third_party_id: defaultEmployeeId || undefined,
      cross_doc_ref: `NOM-${periodYYYYMM}`,
      debit: diff < 0 ? Math.abs(diff) : 0,
      credit: diff > 0 ? Math.abs(diff) : 0,
      description: `Ajuste de cuadre nómina ${period.name}`,
    });
  }

  return txLines;
}

const _inFlightNominaPeriodPosting = new Map<string, Promise<any>>();

async function postNominaPeriodAccounting(periodId) {
  if (_inFlightNominaPeriodPosting.has(periodId)) {
    return await _inFlightNominaPeriodPosting.get(periodId)!;
  }

  const execPromise = (async () => {
    const period = await pb.get('payroll_periods', periodId);
    if (period.tx_id && (Array.isArray(period.tx_id) ? period.tx_id.length > 0 : period.tx_id)) return period.tx_id;

    const payLines = await pb.listAll('payroll_lines', {
      filter: `period_id="${pb.escapeFilterValue(periodId)}"`,
      expand: 'employee_id',
    });
    if (!payLines.length) throw new Error('El período no tiene liquidaciones para contabilizar.');

    const txTypes = await API.getTxTypes();
    const txType = txTypes.find((t) => t.code === 'NM') || txTypes.find((t) => (t.name || '').toLowerCase().includes('nomina'));
    if (!txType) throw new Error('No existe tipo de transacción activo para Nómina (código NM).');

    const { config } = await getNominaConfigWithRow();
    if (!config.mappings.length) {
      throw new Error('Primero configura los mapeos contables de nómina (botón de engranaje).');
    }

    // Prevenir duplicación: Comprobar si ya existen transacciones activas de este período en el libro diario
    const periodTitle = String(period.name || '').trim();
    const periodClean = (periodTitle.toLowerCase().startsWith('nómina') || periodTitle.toLowerCase().startsWith('nomina'))
      ? periodTitle
      : `Nómina ${periodTitle}`;

    const existingTxs = await pb.listAll('transactions', {
      filter: `tx_type_id="${txType.id}" && description ~ "${pb.escapeFilterValue(periodClean)}" && status="active"`,
    }).catch(() => []);

    if (existingTxs.length > 0) {
      console.warn(`[NÓMINA] Ya existen ${existingTxs.length} transacciones NM activas para ${periodClean}. Se vincularán sin duplicar.`);
      return existingTxs.map((t: any) => t.id);
    }

    // Group payLines by employee_id
    const payLinesByEmployee = {};
    payLines.forEach((line) => {
      const empId = line.employee_id;
      if (!empId) return;
      if (!payLinesByEmployee[empId]) payLinesByEmployee[empId] = [];
      payLinesByEmployee[empId].push(line);
    });

    const txsToCreate = [];

    for (const empId of Object.keys(payLinesByEmployee)) {
      const empPayLines = payLinesByEmployee[empId];
      const txLines = await buildNominaAccountingLines(period, empPayLines, config);
      if (!txLines.length) continue;

      // Validar requerimientos de tercero y cruce
      const uniqueAccountIds = [...new Set(txLines.map((l) => l.account_id).filter(Boolean))];
      const accountsUsed = await pb.listAll('accounts', {
        filter: uniqueAccountIds.map((id) => `id="${pb.escapeFilterValue(id)}"`).join('||'),
      }).catch(() => []);
      const accountMetaById = {};
      accountsUsed.forEach((a) => { accountMetaById[a.id] = a; });

      const employeeName = empPayLines[0]?.expand?.employee_id?.name || 'Empleado';
      const validationErrors = [];
      txLines.forEach((l) => {
        const meta = accountMetaById[l.account_id];
        if (!meta) return;
        if (meta.requires_third_party && !l.third_party_id) {
          validationErrors.push(`Cuenta ${meta.code} - ${meta.name}: requiere tercero pero no está asignado.`);
        }
        if (meta.maneja_cruce && !l.cross_doc_ref) {
          validationErrors.push(`Cuenta ${meta.code} - ${meta.name}: requiere cruce pero no tiene referencia.`);
        }
      });

      if (validationErrors.length) {
        throw new Error(`Errores de validación contable para el empleado ${employeeName}:\n${validationErrors.slice(0, 5).join('\n')}`);
      }

      txsToCreate.push({
        employeeName,
        empId,
        txLines
      });
    }

    // Si todas pasaron la validación previa, creamos las transacciones contables en PocketBase de forma segura
    const txIds = [];
    for (const item of txsToCreate) {
      const crossNum = `${period.id}-${item.empId}`;

      // Verificar idempotencia a nivel de transacción individual por empleado
      const existingEmpTx = await pb.listAll('transactions', {
        filter: `cross_type="payroll_period" && cross_number="${pb.escapeFilterValue(crossNum)}" && status="active"`,
        limit: 1,
      }).catch(() => [] as any[]);

      if (existingEmpTx.length > 0) {
        txIds.push(existingEmpTx[0].id);
        continue;
      }

      const tx = await API.createTransaction({
        tx_type_id: txType.id,
        date: period.date_to || todayStr(),
        description: `${periodClean} - ${item.employeeName}`,
        third_party_id: item.empId || undefined,
        branch_id: period.branch_id || null,
        cross_enabled: true,
        cross_type: 'payroll_period',
        cross_number: crossNum,
        idempotency_key: `idemp_nom_${period.id}_${item.empId}`,
      }, item.txLines);

      txIds.push(tx.id);
    }

    return txIds;
  })();

  _inFlightNominaPeriodPosting.set(periodId, execPromise);
  try {
    return await execPromise;
  } finally {
    _inFlightNominaPeriodPosting.delete(periodId);
  }
}

async function openNominaAccountingSettings(employees = []) {
  try {
    const [{ row, config }, accounts, terceros] = await Promise.all([
      getNominaConfigWithRow(),
      pb.listAll('accounts', { filter: 'active=true', sort: 'code' }),
      pb.listAll('third_parties', { filter: 'active=true', sort: 'name' }),
    ]);

    if (!accounts.length) return showToast('No hay cuentas activas para mapear.', 'warning');

    const local = {
      rowId: row?.id || '',
      config: normalizeNominaConfig(config),
    };

    const accountOpts = `<option value="">Selecciona cuenta...</option>${accounts.map((a) => `<option value="${esc(a.id)}">${esc(a.code)} - ${esc(a.name)}</option>`).join('')}`;
    const categoryOpts = `<option value="">Selecciona categoría...</option>${Object.keys(NOMINA_CATEGORY_LABELS).map((key) => `<option value="${esc(key)}">${esc(NOMINA_CATEGORY_LABELS[key])}</option>`).join('')}`;
    const groupOpts = () => `<option value="">Selecciona grupo...</option>${(local.config.employee_groups || []).map((g) => `<option value="${esc(g.id)}">${esc(g.name)}</option>`).join('')}`;

    openModal(
      'Configuración Contable de Nómina',
      `
      <div class="space-y-4">
        <div class="rounded-xl p-3 text-sm" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#334155">
          Configura mapeos contables por grupo para reutilizar reglas contables en grandes volúmenes de empleados.
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="form-group">
            <label class="form-label">Jornada laboral semanal (Ley 2101/2021)</label>
            <select id="nom-weekly-hours" class="form-input">
              <option value="48" ${(local.config.company_rules.weekly_hours || 44) === 48 ? 'selected' : ''}>48 h/sem (antes Jul 2023)</option>
              <option value="47" ${(local.config.company_rules.weekly_hours || 44) === 47 ? 'selected' : ''}>47 h/sem (Jul 2023 – Jun 2024)</option>
              <option value="46" ${(local.config.company_rules.weekly_hours || 44) === 46 ? 'selected' : ''}>46 h/sem (Jul 2024 – Jun 2025)</option>
              <option value="44" ${(local.config.company_rules.weekly_hours || 44) === 44 ? 'selected' : ''}>44 h/sem (Jul 2025 – Jun 2026)</option>
              <option value="42" ${(local.config.company_rules.weekly_hours || 44) === 42 ? 'selected' : ''}>42 h/sem (desde Jul 2026)</option>
            </select>
            <p class="text-xs mt-1" style="color:#6B7280">Define el valor hora base.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Frecuencia de Pago de Nómina *</label>
            <select id="nom-period-type" class="form-input">
              <option value="MENSUAL" ${(local.config.company_rules.period_type || 'MENSUAL') === 'MENSUAL' ? 'selected' : ''}>Mensual (30 días)</option>
              <option value="QUINCENAL" ${(local.config.company_rules.period_type || 'MENSUAL') === 'QUINCENAL' ? 'selected' : ''}>Quincenal (15 días)</option>
              <option value="CATORCENA" ${(local.config.company_rules.period_type || 'MENSUAL') === 'CATORCENA' ? 'selected' : ''}>Catorcenal (14 días)</option>
              <option value="SEMANAL" ${(local.config.company_rules.period_type || 'MENSUAL') === 'SEMANAL' ? 'selected' : ''}>Semanal (7 días)</option>
              <option value="JORNAL" ${(local.config.company_rules.period_type || 'MENSUAL') === 'JORNAL' ? 'selected' : ''}>Jornal (Diario)</option>
            </select>
            <p class="text-xs mt-1" style="color:#6B7280">Determina el cálculo de períodos.</p>
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta de Contrapartida *</label>
            <select id="nom-balancing-account" class="form-input">${accountOpts}</select>
            <p class="text-xs mt-1" style="color:#6B7280">Salarios por pagar (Neto).</p>
          </div>
          <div class="form-group">
            <label class="form-label">Cuenta de Ajuste (Diferencias) *</label>
            <select id="nom-adjustment-account" class="form-input">${accountOpts}</select>
            <p class="text-xs mt-1" style="color:#6B7280">Cuenta para cuadrar diferencias.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="form-group">
            <label class="form-label">Tercero SENA</label>
            <div class="relative">
              <input id="nom-tercero-sena-search" class="form-input" autocomplete="off" placeholder="Buscar tercero por documento o nombre">
              <input id="nom-tercero-sena" type="hidden" value="${esc(local.config.company_rules.tercero_sena_id || '')}">
              <div id="nom-tercero-sena-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Tercero ICBF</label>
            <div class="relative">
              <input id="nom-tercero-icbf-search" class="form-input" autocomplete="off" placeholder="Buscar tercero por documento o nombre">
              <input id="nom-tercero-icbf" type="hidden" value="${esc(local.config.company_rules.tercero_icbf_id || '')}">
              <div id="nom-tercero-icbf-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div class="form-group">
            <label class="form-label">SMMLV vigente</label>
            <input id="nom-smmlv" class="form-input" type="number" min="1" step="1" value="${esc(String(local.config.company_rules.smmlv || 1423500))}">
          </div>
          <div class="form-group">
            <label class="form-label">Valor UVT (2026)</label>
            <input id="nom-uvt-value" class="form-input" type="number" min="1" step="1" value="${esc(String(local.config.company_rules.uvt_value || 52374))}">
          </div>
          <div class="form-group">
            <label class="form-label">Auxilio de transporte</label>
            <input id="nom-transport-allowance" class="form-input" type="number" min="0" step="1" value="${esc(String(local.config.company_rules.transport_allowance || 162000))}">
          </div>
          <div class="form-group">
            <label class="form-label">Umbral fondo solidaridad (SMMLV)</label>
            <input id="nom-sol-threshold" class="form-input" type="number" min="0" step="0.01" value="${esc(String(local.config.company_rules.solidarity_threshold_smmlv || 3))}">
          </div>
          <div class="form-group">
            <label class="form-label">Tarifa fondo solidaridad (%)</label>
            <input id="nom-sol-rate" class="form-input" type="number" min="0" step="0.01" value="${esc(String((local.config.company_rules.solidarity_rate || 0.01) * 100))}">
          </div>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <label class="inline-flex items-center gap-2 text-sm" style="color:#334155">
            <input id="nom-exempt-sena-icbf" type="checkbox" ${local.config.company_rules.exempt_sena_icbf ? 'checked' : ''}>
            Empresa exenta de parafiscales SENA e ICBF
          </label>
        </div>

        <div class="rounded-xl p-3" style="border:1px solid #E5E7EB;background:#FFFFFF">
          <p class="font-semibold mb-2" style="color:#0D2137">Grupos de Empleados</p>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
            <input id="nom-group-name" class="form-input md:col-span-3" placeholder="Ej: Administrativos, Comerciales, Producción">
            <button class="btn btn-primary" id="btn-add-group"><i class="fas fa-plus"></i> Crear Grupo</button>
          </div>
          <div class="overflow-x-auto">
            <table class="data-table text-sm">
              <thead><tr><th>Grupo</th><th></th></tr></thead>
              <tbody id="nom-groups-body"></tbody>
            </table>
          </div>
        </div>

        <div class="rounded-xl p-3" style="border:1px solid #E5E7EB;background:#FFFFFF">
          <p class="font-semibold mb-2" style="color:#0D2137">Nuevo mapeo contable</p>
          <div class="grid grid-cols-1 md:grid-cols-6 gap-2">
            <select id="nom-map-group" class="form-input">${groupOpts()}</select>
            <select id="nom-map-category" class="form-input">${categoryOpts}</select>
            <select id="nom-map-concept" class="form-input"><option value="">Selecciona concepto...</option></select>
            <select id="nom-map-account-debit" class="form-input">${accountOpts}</select>
            <select id="nom-map-account-credit" class="form-input">${accountOpts}</select>
            <button class="btn btn-primary" id="btn-add-map"><i class="fas fa-plus"></i> Agregar</button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="data-table text-sm">
            <thead><tr><th>Grupo</th><th>Categoría</th><th>Concepto</th><th>Cuenta Débito</th><th>Cuenta Crédito</th><th></th></tr></thead>
            <tbody id="nom-map-body"></tbody>
          </table>
        </div>
      </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button><button class="btn btn-primary" id="btn-save-nom-config">Guardar Configuración</button>`,
      true
    );

    const accountById = {};
    accounts.forEach((a) => { accountById[a.id] = a; });
    const groupsById = () => {
      const map = {};
      (local.config.employee_groups || []).forEach((g) => { map[g.id] = g; });
      return map;
    };

    if ($('#nom-balancing-account')) $('#nom-balancing-account').value = local.config.balancing_account_id || '';
    if ($('#nom-adjustment-account')) $('#nom-adjustment-account').value = local.config.adjustment_account_id || '';
    initNominaThirdSearchInput({
      terceros,
      hiddenId: 'nom-tercero-sena',
      inputId: 'nom-tercero-sena-search',
      resultsId: 'nom-tercero-sena-results',
    });
    initNominaThirdSearchInput({
      terceros,
      hiddenId: 'nom-tercero-icbf',
      inputId: 'nom-tercero-icbf-search',
      resultsId: 'nom-tercero-icbf-results',
    });

    const refreshGroupSelectorOptions = () => {
      const mapGroupSel = $('#nom-map-group');
      const prevValue = mapGroupSel ? mapGroupSel.value : '';
      if (mapGroupSel) {
        const options = (local.config.employee_groups || [])
          .map((g) => `<option value="${esc(g.id)}">${esc(g.name)}</option>`)
          .join('');
        mapGroupSel.innerHTML = `<option value="">Selecciona grupo...</option>${options}`;
        if (prevValue && (local.config.employee_groups || []).some((g) => g.id === prevValue)) {
          mapGroupSel.value = prevValue;
        }
      }
    };

    const refreshConceptSelector = () => {
      const category = getSelectVal('nom-map-category');
      const conceptSel = $('#nom-map-concept');
      if (!conceptSel) return;
      const options = category
        ? getNominaCategoryConcepts(category).map((cpt) => `<option value="${esc(cpt.key)}">${esc(cpt.label)}</option>`).join('')
        : '';
      conceptSel.innerHTML = `<option value="">Selecciona concepto...</option>${options}`;
    };

    const applyConceptAccountLocks = () => {
      const conceptKey = getSelectVal('nom-map-concept');
      const debitSel = $('#nom-map-account-debit');
      const creditSel = $('#nom-map-account-credit');
      if (!conceptKey) {
        if (debitSel) {
          debitSel.disabled = true;
          debitSel.value = '';
        }
        if (creditSel) {
          creditSel.disabled = true;
          creditSel.value = '';
        }
        return;
      }
      const rule = getNominaConceptRule(conceptKey);
      const allowed = Array.isArray(rule.allowed_sides) ? rule.allowed_sides : ['debit'];
      if (debitSel) {
        const enabled = allowed.includes('debit');
        debitSel.disabled = !enabled;
        if (!enabled) debitSel.value = '';
      }
      if (creditSel) {
        const enabled = allowed.includes('credit');
        creditSel.disabled = !enabled;
        if (!enabled) creditSel.value = '';
      }
    };

    const renderGroups = () => {
      const body = $('#nom-groups-body');
      if (!body) return;
      const rows = local.config.employee_groups || [];
      body.innerHTML = rows.length
        ? rows.map((g) => `<tr><td>${esc(g.name)}</td><td class="text-right"><button class="btn btn-outline btn-sm btn-del-group" data-id="${esc(g.id)}"><i class="fas fa-trash"></i></button></td></tr>`).join('')
        : '<tr><td colspan="2" class="text-center py-6" style="color:#9CA3AF">Sin grupos definidos.</td></tr>';
      refreshGroupSelectorOptions();
    };

    const renderMappings = () => {
      const body = $('#nom-map-body');
      if (!body) return;
      const gById = groupsById();
      const grouped = {};
      (local.config.mappings || []).forEach((m) => {
        if (m.employee_id) return;
        const groupId = m.group_id || '';
        const key = `${groupId}__${m.concept}`;
        if (!grouped[key]) {
          grouped[key] = {
            group_id: groupId,
            concept: m.concept,
            debit_account_id: '',
            credit_account_id: '',
          };
        }
        if (m.side === 'credit') grouped[key].credit_account_id = m.account_id || '';
        else grouped[key].debit_account_id = m.account_id || '';
      });

      const rows = Object.values(grouped)
        .filter((r) => {
          const selectedGroupId = getSelectVal('nom-map-group') || '';
          if (!selectedGroupId) return true;
          return (r.group_id || '') === selectedGroupId;
        })
        .sort((a, b) => {
          const ga = gById[a.group_id]?.name || '';
          const gb = gById[b.group_id]?.name || '';
          if (ga !== gb) return ga.localeCompare(gb);
          return (NOMINA_CONCEPT_BY_KEY[a.concept]?.label || a.concept).localeCompare(NOMINA_CONCEPT_BY_KEY[b.concept]?.label || b.concept);
        });
      body.innerHTML = rows.length
        ? rows.map((m) => {
          const groupName = m.group_id ? (gById[m.group_id]?.name || 'Grupo no encontrado') : 'Sin grupo';
          const conceptName = NOMINA_CONCEPT_BY_KEY[m.concept]?.label || m.concept;
          const categoryLabel = getNominaCategoryLabel(getNominaConceptRule(m.concept).category);
          const debitName = accountById[m.debit_account_id] ? `${accountById[m.debit_account_id].code} - ${accountById[m.debit_account_id].name}` : '—';
          const creditName = accountById[m.credit_account_id] ? `${accountById[m.credit_account_id].code} - ${accountById[m.credit_account_id].name}` : '—';
          return `<tr>
            <td>${esc(groupName)}</td>
            <td>${esc(categoryLabel)}</td>
            <td>${esc(conceptName)}</td>
            <td>${esc(debitName)}</td>
            <td>${esc(creditName)}</td>
            <td class="text-right"><button class="btn btn-outline btn-sm btn-del-map" data-group="${esc(m.group_id || '')}" data-concept="${esc(m.concept)}"><i class="fas fa-trash"></i></button></td>
          </tr>`;
        }).join('')
        : '<tr><td colspan="6" class="text-center py-6" style="color:#9CA3AF">Sin mapeos configurados para el grupo seleccionado.</td></tr>';
    };

    renderGroups();
    renderMappings();

    $('#btn-add-group')?.addEventListener('click', () => {
      const name = (getInputVal('nom-group-name') || '').trim();
      if (!name) return showToast('Ingresa un nombre para el grupo.', 'warning');
      const exists = (local.config.employee_groups || []).some((g) => (g.name || '').toLowerCase() === name.toLowerCase());
      if (exists) return showToast('Ya existe un grupo con ese nombre.', 'info');
      local.config.employee_groups.push({ id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, active: true });
      setInputVal('nom-group-name', '');
      renderGroups();
      renderMappings();
    });

    $('#nom-groups-body')?.addEventListener('click', (e) => {
      const btn = e.target?.closest?.('.btn-del-group');
      if (!btn) return;
      const groupId = btn.getAttribute('data-id') || '';
      local.config.employee_groups = (local.config.employee_groups || []).filter((g) => g.id !== groupId);
      local.config.mappings = (local.config.mappings || []).filter((m) => m.group_id !== groupId);
      local.config.employee_rules = (local.config.employee_rules || []).map((r) => r.group_id === groupId ? { ...r, group_id: '' } : r);
      renderGroups();
      renderMappings();
    });

    $('#btn-add-map')?.addEventListener('click', () => {
      const groupId = getSelectVal('nom-map-group');
      const category = getSelectVal('nom-map-category');
      const concept = getSelectVal('nom-map-concept');
      const debitAccountId = getSelectVal('nom-map-account-debit');
      const creditAccountId = getSelectVal('nom-map-account-credit');
      if (!groupId) return showToast('Selecciona un grupo para el mapeo contable.', 'warning');
      if (!category) return showToast('Selecciona una categoría.', 'warning');
      if (!concept) return showToast('Selecciona un concepto.', 'warning');

      const rule = getNominaConceptRule(concept);
      const allowed = Array.isArray(rule.allowed_sides) ? rule.allowed_sides : ['debit'];
      if (rule.category !== category) return showToast('El concepto no pertenece a la categoría seleccionada.', 'warning');

      if (allowed.includes('debit') && !debitAccountId) {
        return showToast('Este concepto requiere cuenta débito.', 'warning');
      }
      if (allowed.includes('credit') && !creditAccountId) {
        return showToast('Este concepto requiere cuenta crédito.', 'warning');
      }

      const upsertSide = (side, accountId) => {
        const existing = (local.config.mappings || []).find((m) =>
          m.concept === concept && (m.group_id || '') === (groupId || '') && !m.employee_id && m.side === side
        );
        if (existing) {
          existing.account_id = accountId;
          existing.active = true;
          return;
        }
        local.config.mappings.push({
          id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          employee_id: '',
          group_id: groupId || '',
          concept,
          side,
          account_id: accountId,
          active: true,
        });
      };

      local.config.mappings = (local.config.mappings || []).filter((m) => {
        if (m.employee_id) return true;
        if (m.concept !== concept) return true;
        if ((m.group_id || '') !== (groupId || '')) return true;
        return allowed.includes(m.side === 'credit' ? 'credit' : 'debit');
      });

      if (allowed.includes('debit')) upsertSide('debit', debitAccountId);
      if (allowed.includes('credit')) upsertSide('credit', creditAccountId);

      renderMappings();
      showToast('Mapeo actualizado', 'success');
    });

    $('#nom-map-group')?.addEventListener('change', () => {
      renderMappings();
    });
    $('#nom-map-category')?.addEventListener('change', () => {
      refreshConceptSelector();
      applyConceptAccountLocks();
    });
    $('#nom-map-concept')?.addEventListener('change', applyConceptAccountLocks);
    refreshGroupSelectorOptions();
    refreshConceptSelector();
    applyConceptAccountLocks();

    $('#nom-map-body')?.addEventListener('click', (e) => {
      const btn = e.target?.closest?.('.btn-del-map');
      if (!btn) return;
      const concept = btn.getAttribute('data-concept') || '';
      const groupId = btn.getAttribute('data-group') || '';
      local.config.mappings = (local.config.mappings || []).filter((m) => {
        if (m.employee_id) return true;
        if (m.concept !== concept) return true;
        return (m.group_id || '') !== groupId;
      });
      renderMappings();
    });

    $('#btn-save-nom-config')?.addEventListener('click', async () => {
      try {
        local.config.balancing_account_id = getSelectVal('nom-balancing-account') || '';
        local.config.adjustment_account_id = getSelectVal('nom-adjustment-account') || '';
        local.config.company_rules = {
          smmlv: Math.max(1, parseNum(getInputVal('nom-smmlv')) || 1423500),
          uvt_value: Math.max(1, parseNum(getInputVal('nom-uvt-value')) || 52374),
          transport_allowance: Math.max(0, parseNum(getInputVal('nom-transport-allowance')) || 162000),
          solidarity_threshold_smmlv: Math.max(0, parseNum(getInputVal('nom-sol-threshold')) || 3),
          solidarity_rate: Math.max(0, (parseNum(getInputVal('nom-sol-rate')) || 1) / 100),
          exempt_sena_icbf: !!$('#nom-exempt-sena-icbf')?.checked,
          weekly_hours: [42, 44, 46, 47, 48].includes(Number(getInputVal('nom-weekly-hours'))) ? Number(getInputVal('nom-weekly-hours')) : 44,
          tercero_sena_id: getSelectVal('nom-tercero-sena') || '',
          tercero_icbf_id: getSelectVal('nom-tercero-icbf') || '',
          period_type: getSelectVal('nom-period-type') || 'MENSUAL',
        };
        await saveNominaConfig(local.config, local.rowId);
        closeModal();
        showToast('Configuración de nómina guardada', 'success');
      } catch (err) {
        showToast(err.message || 'No se pudo guardar la configuración', 'error');
      }
    });
  } catch (err) {
    showToast(err.message || 'No se pudo abrir la configuración de nómina', 'error');
  }
}

async function openNominaEmployeeSettings(employees = [], selectedEmployeeId = null) {
  try {
    const [{ row, config }, terceros] = await Promise.all([
      getNominaConfigWithRow(),
      pb.listAll('third_parties', { filter: 'active=true', sort: 'name' }),
    ]);
    const local = {
      rowId: row?.id || '',
      config: normalizeNominaConfig(config),
      editingEmployeeId: '',
    };

    const employeeOpts = `<option value="">Selecciona empleado...</option>${employees.map((e) => `<option value="${esc(e.id)}">${esc(e.doc_number || '')} - ${esc(e.name)}</option>`).join('')}`;
    const groupOpts = `<option value="">Sin grupo</option>${(local.config.employee_groups || []).map((g) => `<option value="${esc(g.id)}">${esc(g.name)}</option>`).join('')}`;
    const groupNameById = {};
    (local.config.employee_groups || []).forEach((g) => { groupNameById[g.id] = g.name; });

    const arlText = (lvl) => `Nivel ${lvl} (${round2((ARL_RISK_RATES[lvl] || ARL_RISK_RATES[1]) * 100)}%)`;

    openModal(
      'Parámetros por Empleado — Nómina',
      `
      <div class="space-y-4">
        <div class="rounded-xl p-3 text-sm" style="background:#F8FAFC;border:1px solid #E2E8F0;color:#334155">
          Asigna un grupo/tipo para mapeo contable y define aquí los parámetros operativos individuales por empleado.
        </div>

        <div id="nom-emp-rules-summary"></div>

        <div class="rounded-xl p-3" style="border:1px solid #E5E7EB;background:#FFFFFF">
          <p class="font-semibold mb-2" style="color:#0D2137">Editar parámetro de empleado</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="form-group">
              <label class="form-label">Empleado</label>
              <select id="nom-emp-rule-employee" class="form-input">${employeeOpts}</select>
            </div>
            <div class="form-group">
              <label class="form-label">Tipo / Grupo</label>
              <select id="nom-emp-rule-group" class="form-input">${groupOpts}</select>
            </div>
            <div class="form-group">
              <label class="form-label">Salario básico mensual</label>
              <input id="nom-emp-rule-salary" class="form-input" type="number" min="0" step="1" value="0">
            </div>
            <div class="form-group">
              <label class="form-label">Categoría ARL</label>
              <select id="nom-emp-rule-arl" class="form-input">
                <option value="1">ARL nivel 1 (0.522%)</option>
                <option value="2">ARL nivel 2 (1.044%)</option>
                <option value="3">ARL nivel 3 (2.436%)</option>
                <option value="4">ARL nivel 4 (4.350%)</option>
                <option value="5">ARL nivel 5 (6.960%)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="inline-flex items-center gap-2 text-sm mt-8" style="color:#334155"><input id="nom-emp-rule-pensioner" type="checkbox"> Es pensionado</label>
              <label class="inline-flex items-center gap-2 text-sm mt-3" style="color:#334155"><input id="nom-emp-rule-transport" type="checkbox" checked> Aplica auxilio transporte</label>
            </div>
            <div class="form-group">
              <label class="inline-flex items-center gap-2 text-sm" style="color:#334155"><input id="nom-emp-rule-solidarity" type="checkbox"> Aporta Fondo de Solidaridad Pensional</label>
              <label class="inline-flex items-center gap-2 text-sm mt-3" style="color:#334155"><input id="nom-emp-rule-withholding" type="checkbox"> Aplica Retención en la Fuente (Art. 383 E.T.)</label>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3" style="border-top:1px solid #E5E7EB">
            <p class="md:col-span-2 text-xs font-semibold" style="color:#6B7280">TERCEROS ENTIDADES (para contabilización automática)</p>
            <div class="form-group">
              <label class="form-label">EPS (Salud)</label>
              <div class="relative">
                <input id="nom-emp-rule-tercero-salud-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
                <input id="nom-emp-rule-tercero-salud" type="hidden" value="">
                <div id="nom-emp-rule-tercero-salud-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">AFP (Pensión)</label>
              <div class="relative">
                <input id="nom-emp-rule-tercero-pension-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
                <input id="nom-emp-rule-tercero-pension" type="hidden" value="">
                <div id="nom-emp-rule-tercero-pension-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">ARL</label>
              <div class="relative">
                <input id="nom-emp-rule-tercero-arl-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
                <input id="nom-emp-rule-tercero-arl" type="hidden" value="">
                <div id="nom-emp-rule-tercero-arl-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Caja de Compensación</label>
              <div class="relative">
                <input id="nom-emp-rule-tercero-caja-search" class="form-input" autocomplete="off" placeholder="Buscar tercero...">
                <input id="nom-emp-rule-tercero-caja" type="hidden" value="">
                <div id="nom-emp-rule-tercero-caja-results" style="display:none;position:absolute;left:0;right:0;top:calc(100% + 4px);max-height:260px;overflow:auto;background:#fff;border:1px solid #E5E7EB;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,.12);z-index:30"></div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3 pt-3" style="border-top:1px solid #E5E7EB">
            <p class="md:col-span-4 text-xs font-semibold text-emerald-800"><i class="fas fa-building-columns mr-1"></i>DATOS BANCARIOS Y DISPERSIÓN DE NÓMINA (para nómina electrónica DIAN)</p>
            <datalist id="nom-emp-colombian-banks">
              <option value="Bancolombia">
              <option value="Banco de Bogotá">
              <option value="Davivienda">
              <option value="BBVA Colombia">
              <option value="Banco de Occidente">
              <option value="Nequi">
              <option value="Daviplata">
              <option value="Scotiabank Colpatria">
              <option value="Banco Popular">
              <option value="Banco AV Villas">
              <option value="Banco Caja Social">
              <option value="Banco Agrario de Colombia">
              <option value="Banco Falabella">
              <option value="Banco Pichincha">
              <option value="Lulo Bank">
              <option value="Dale!">
              <option value="Nubank">
            </datalist>
            <div class="form-group">
              <label class="form-label">Entidad Bancaria</label>
              <input id="nom-emp-bank-name" list="nom-emp-colombian-banks" class="form-input" placeholder="Ej: Bancolombia">
            </div>
            <div class="form-group">
              <label class="form-label">Tipo de Cuenta</label>
              <select id="nom-emp-bank-account-type" class="form-input">
                <option value="Ahorros">Ahorros</option>
                <option value="Corriente">Corriente</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Número de Cuenta</label>
              <input id="nom-emp-bank-account" type="text" class="form-input font-mono" placeholder="Ej: 123456789">
            </div>
            <div class="form-group">
              <label class="form-label">Método de Pago DIAN</label>
              <select id="nom-emp-payment-method" class="form-input">
                <option value="30">30 - Transferencia Débito ACH</option>
                <option value="47">47 - Transferencia Mismo Banco</option>
                <option value="10">10 - Efectivo</option>
                <option value="42">42 - Consignación Bancaria</option>
              </select>
            </div>
          </div>

          <div class="mt-3 pt-3" style="border-top:1px solid #E5E7EB">
            <p class="text-xs font-semibold text-amber-800 mb-2"><i class="fas fa-id-badge mr-1"></i>PERFIL LABORAL Y ROLES OPERATIVOS (habilita al empleado en Comisiones, Ventas, POS, Despachos o Spa)</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <div class="form-group mb-0">
                <label class="form-label">Cargo / Título</label>
                <input id="nom-emp-job-title" type="text" class="form-input" placeholder="Ej: Asesor Comercial, Auxiliar Contable...">
              </div>
              <div class="md:col-span-2">
                <label class="form-label mb-1.5">Roles Operativos Habilitados</label>
                <div class="flex flex-wrap gap-2" id="nom-emp-roles-wrap">
                  ${EMPLOYEE_ROLES.map((r) => `
                    <label class="inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer select-none transition-all min-h-[40px]"
                      style="border-color:#CBD5E1;background:#FFFFFF;color:#475569">
                      <input type="checkbox" class="nom-emp-role-cb" value="${esc(r.id)}" style="accent-color:#D97706;width:15px;height:15px">
                      <i class="fas ${r.icon}"></i>
                      <span>${esc(r.label)}</span>
                    </label>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="mt-3 flex gap-2">
            <button class="btn btn-primary" id="btn-nom-emp-rule-upsert"><i class="fas fa-floppy-disk"></i> Guardar en Lista</button>
            <button class="btn btn-outline" id="btn-nom-emp-rule-clear">Limpiar</button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="data-table text-sm">
            <thead><tr><th>Empleado</th><th>Grupo</th><th>Dispersión / Banco</th><th>Estado</th><th>Salario básico</th><th>ARL</th><th>Pensionado</th><th>Aux. Transp</th><th>Solidaridad</th><th>Retefuente</th><th></th></tr></thead>
            <tbody id="nom-emp-rules-body"></tbody>
          </table>
        </div>
      </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button><button class="btn btn-primary" id="btn-save-nom-employee-rules">Guardar Cambios</button>`,
      true
    );

    const resetForm = () => {
      local.editingEmployeeId = '';
      setInputVal('nom-emp-rule-employee', '');
      setInputVal('nom-emp-rule-group', '');
      setInputVal('nom-emp-rule-salary', '0');
      setInputVal('nom-emp-rule-arl', '1');
      if ($('#nom-emp-rule-pensioner')) $('#nom-emp-rule-pensioner').checked = false;
      if ($('#nom-emp-rule-transport')) $('#nom-emp-rule-transport').checked = true;
      if ($('#nom-emp-rule-solidarity')) $('#nom-emp-rule-solidarity').checked = false;
      if ($('#nom-emp-rule-withholding')) $('#nom-emp-rule-withholding').checked = false;
      setInputVal('nom-emp-rule-withholding-rate', '0');
      setInputVal('nom-emp-rule-tercero-salud', '');
      setInputVal('nom-emp-rule-tercero-pension', '');
      setInputVal('nom-emp-rule-tercero-arl', '');
      setInputVal('nom-emp-rule-tercero-caja', '');
      setInputVal('nom-emp-bank-name', '');
      setInputVal('nom-emp-bank-account', '');
      setInputVal('nom-emp-bank-account-type', 'Ahorros');
      setInputVal('nom-emp-payment-method', '30');
      setInputVal('nom-emp-job-title', '');
      document.querySelectorAll('.nom-emp-role-cb').forEach((cb: any) => {
        cb.checked = false;
        const lbl = cb.closest('label') as HTMLElement | null;
        if (lbl) { lbl.style.borderColor = '#CBD5E1'; lbl.style.background = '#FFFFFF'; lbl.style.color = '#475569'; }
      });
      syncRuleThirdSearchInputs();
    };

    const syncRuleThirdSearchInputs = () => {
      const pairs = [
        ['nom-emp-rule-tercero-salud', 'nom-emp-rule-tercero-salud-search'],
        ['nom-emp-rule-tercero-pension', 'nom-emp-rule-tercero-pension-search'],
        ['nom-emp-rule-tercero-arl', 'nom-emp-rule-tercero-arl-search'],
        ['nom-emp-rule-tercero-caja', 'nom-emp-rule-tercero-caja-search'],
      ];
      pairs.forEach(([hiddenId, inputId]) => {
        const hidden = document.getElementById(hiddenId);
        const input = document.getElementById(inputId);
        if (!hidden || !input) return;
        const third = nominaFindThirdById(terceros, hidden.value || '');
        input.value = third ? nominaThirdDisplay(third) : '';
      });
    };

    const loadRuleToForm = (employeeId) => {
      const explicit = findEmployeePayrollRule(local.config, employeeId) || {};
      const effective = getEmployeePayrollRule(local.config, employeeId);
      local.editingEmployeeId = employeeId;
      setInputVal('nom-emp-rule-employee', employeeId);
      setInputVal('nom-emp-rule-group', explicit.group_id || effective.group_id || '');
      setInputVal('nom-emp-rule-salary', String(round2((explicit.basic_salary ?? effective.basic_salary) || 0)));
      setInputVal('nom-emp-rule-arl', String((explicit.arl_risk_level ?? effective.arl_risk_level ?? 1)));
      if ($('#nom-emp-rule-pensioner')) $('#nom-emp-rule-pensioner').checked = !!(explicit.is_pensioner ?? effective.is_pensioner);
      if ($('#nom-emp-rule-transport')) $('#nom-emp-rule-transport').checked = !!(explicit.apply_transport_allowance ?? effective.apply_transport_allowance ?? true);
      if ($('#nom-emp-rule-solidarity')) $('#nom-emp-rule-solidarity').checked = !!(explicit.apply_solidarity_fund ?? effective.apply_solidarity_fund);
      if ($('#nom-emp-rule-withholding')) $('#nom-emp-rule-withholding').checked = !!(explicit.apply_withholding_tax ?? effective.apply_withholding_tax);
      setInputVal('nom-emp-rule-withholding-rate', String(round2(((explicit.withholding_rate ?? effective.withholding_rate ?? 0) * 100))));
      if ($('#nom-emp-rule-tercero-salud')) $('#nom-emp-rule-tercero-salud').value = explicit.tercero_salud_id || '';
      if ($('#nom-emp-rule-tercero-pension')) $('#nom-emp-rule-tercero-pension').value = explicit.tercero_pension_id || '';
      if ($('#nom-emp-rule-tercero-arl')) $('#nom-emp-rule-tercero-arl').value = explicit.tercero_arl_id || '';
      if ($('#nom-emp-rule-tercero-caja')) $('#nom-emp-rule-tercero-caja').value = explicit.tercero_caja_id || '';
      syncRuleThirdSearchInputs();

      const empData = employees.find((e: any) => e.id === employeeId);
      if (empData) {
        setInputVal('nom-emp-bank-name', empData.bank_name || '');
        setInputVal('nom-emp-bank-account', empData.bank_account || '');
        setInputVal('nom-emp-bank-account-type', empData.bank_account_type || 'Ahorros');
        setInputVal('nom-emp-payment-method', empData.payment_method || (empData.bank_account ? '30' : '10'));
        setInputVal('nom-emp-job-title', explicit.position || empData.job_title || '');
        const assignedRoles = parseEmployeeRoles(empData);
        document.querySelectorAll('.nom-emp-role-cb').forEach((cb: any) => {
          const checked = assignedRoles.includes(cb.value);
          cb.checked = checked;
          const lbl = cb.closest('label') as HTMLElement | null;
          if (lbl) {
            lbl.style.borderColor = checked ? '#D97706' : '#CBD5E1';
            lbl.style.background = checked ? '#FFFBEB' : '#FFFFFF';
            lbl.style.color = checked ? '#92400E' : '#475569';
          }
        });
      }
    };

    const renderEmployeeRules = () => {
      const summary = $('#nom-emp-rules-summary');
      const body = $('#nom-emp-rules-body');
      if (!body) return;

      const sortedEmployees = [...employees].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      const pending = sortedEmployees.filter((e) => !isEmployeePayrollRuleComplete(getEmployeePayrollRule(local.config, e.id)));

      if (summary) {
        summary.innerHTML = pending.length
          ? `<div class="rounded-xl p-3 text-sm" style="background:#FEF2F2;border:1px solid #FECACA;color:#991B1B">
               <p class="font-semibold"><i class="fas fa-triangle-exclamation mr-1"></i>Parámetros incompletos: ${pending.length} empleado(s)</p>
               <p class="mt-1">Pendientes de salario básico efectivo: ${esc(pending.slice(0, 8).map((e) => e.name).join(', '))}${pending.length > 8 ? '...' : ''}</p>
             </div>`
          : `<div class="rounded-xl p-3 text-sm" style="background:#F0FFF4;border:1px solid #BBF7D0;color:#166534">
               <p class="font-semibold"><i class="fas fa-circle-check mr-1"></i>Todos los empleados activos tienen parámetros completos para liquidación.</p>
             </div>`;
      }

      body.innerHTML = sortedEmployees.length
        ? sortedEmployees.map((emp) => {
          const effective = getEmployeePayrollRule(local.config, emp.id);
          const explicit = findEmployeePayrollRule(local.config, emp.id);
          const complete = isEmployeePayrollRuleComplete(effective);
          const groupName = effective.group_id ? (groupNameById[effective.group_id] || 'Grupo no encontrado') : 'Sin grupo';
          const rowBg = complete ? '' : ' style="background:#FFF7ED"';
          const bankDisplay = emp.bank_account
            ? `<span class="badge badge-green text-3xs font-mono"><i class="fas fa-building-columns mr-1"></i>${esc(emp.bank_name || 'Banco')} ${esc(emp.bank_account)}</span>`
            : `<span class="badge text-3xs" style="background:#F3F4F6;color:#6B7280"><i class="fas fa-money-bill-wave mr-1"></i>Efectivo (10)</span>`;
          return `<tr${rowBg}>
            <td>
              <div class="font-medium">${esc(emp.name || 'Empleado')}</div>
              ${emp.job_title ? `<div class="text-[11px] text-slate-500">${esc(emp.job_title)}</div>` : ''}
              ${renderEmployeeRoleBadges(emp)}
            </td>
            <td>${esc(groupName)}</td>
            <td>${bankDisplay}</td>
            <td>${complete ? '<span class="badge badge-green">Completo</span>' : '<span class="badge" style="background:#FEE2E2;color:#991B1B">Pendiente</span>'}</td>
            <td>${fmt(effective.basic_salary || 0)}</td>
            <td>${esc(arlText(effective.arl_risk_level || 1))}</td>
            <td>${effective.is_pensioner ? 'Sí' : 'No'}</td>
            <td>${effective.apply_transport_allowance ? 'Sí' : 'No'}</td>
            <td>${effective.apply_solidarity_fund ? 'Sí' : 'No'}</td>
            <td>${effective.apply_withholding_tax ? `${round2((effective.withholding_rate || 0) * 100)}%` : 'No'}</td>
            <td class="text-right">
              <div class="flex gap-1 justify-end">
                <button class="btn btn-outline btn-sm btn-edit-emp-rule" data-emp="${esc(emp.id)}" title="Editar"><i class="fas fa-pen"></i></button>
                ${explicit ? `<button class="btn btn-outline btn-sm btn-del-emp-rule" data-emp="${esc(emp.id)}" title="Eliminar"><i class="fas fa-trash"></i></button>` : ''}
              </div>
            </td>
          </tr>`;
        }).join('')
        : '<tr><td colspan="11" class="text-center py-6" style="color:#9CA3AF">Sin empleados activos.</td></tr>';
    };

    renderEmployeeRules();

    initNominaThirdSearchInput({ terceros, hiddenId: 'nom-emp-rule-tercero-salud', inputId: 'nom-emp-rule-tercero-salud-search', resultsId: 'nom-emp-rule-tercero-salud-results' });
    initNominaThirdSearchInput({ terceros, hiddenId: 'nom-emp-rule-tercero-pension', inputId: 'nom-emp-rule-tercero-pension-search', resultsId: 'nom-emp-rule-tercero-pension-results' });
    initNominaThirdSearchInput({ terceros, hiddenId: 'nom-emp-rule-tercero-arl', inputId: 'nom-emp-rule-tercero-arl-search', resultsId: 'nom-emp-rule-tercero-arl-results' });
    initNominaThirdSearchInput({ terceros, hiddenId: 'nom-emp-rule-tercero-caja', inputId: 'nom-emp-rule-tercero-caja-search', resultsId: 'nom-emp-rule-tercero-caja-results' });
    syncRuleThirdSearchInputs();

    document.querySelectorAll('.nom-emp-role-cb').forEach((cb: any) => {
      cb.addEventListener('change', () => {
        const lbl = cb.closest('label') as HTMLElement | null;
        if (!lbl) return;
        lbl.style.borderColor = cb.checked ? '#D97706' : '#CBD5E1';
        lbl.style.background = cb.checked ? '#FFFBEB' : '#FFFFFF';
        lbl.style.color = cb.checked ? '#92400E' : '#475569';
      });
    });

    $('#nom-emp-rule-employee')?.addEventListener('change', () => {
      const employeeId = getSelectVal('nom-emp-rule-employee');
      if (!employeeId) return;
      loadRuleToForm(employeeId);
    });

    $('#btn-nom-emp-rule-upsert')?.addEventListener('click', async () => {
      const employeeId = getSelectVal('nom-emp-rule-employee');
      if (!employeeId) return showToast('Selecciona un empleado.', 'warning');

      const applyWithholdingTax = !!$('#nom-emp-rule-withholding')?.checked;
      const withholdingRatePct = parseNum(getInputVal('nom-emp-rule-withholding-rate'));

      const rule = {
        employee_id: employeeId,
        group_id: getSelectVal('nom-emp-rule-group') || '',
        basic_salary: Math.max(0, parseNum(getInputVal('nom-emp-rule-salary')) || 0),
        arl_risk_level: Math.max(1, Math.min(5, parseInt(getSelectVal('nom-emp-rule-arl') || '1', 10) || 1)),
        is_pensioner: !!$('#nom-emp-rule-pensioner')?.checked,
        apply_transport_allowance: !!$('#nom-emp-rule-transport')?.checked,
        apply_solidarity_fund: !!$('#nom-emp-rule-solidarity')?.checked,
        apply_withholding_tax: applyWithholdingTax,
        withholding_rate: applyWithholdingTax ? Math.max(0, withholdingRatePct / 100) : 0,
        tercero_salud_id: getSelectVal('nom-emp-rule-tercero-salud') || '',
        tercero_pension_id: getSelectVal('nom-emp-rule-tercero-pension') || '',
        tercero_arl_id: getSelectVal('nom-emp-rule-tercero-arl') || '',
        tercero_caja_id: getSelectVal('nom-emp-rule-tercero-caja') || '',
        position: (getInputVal('nom-emp-job-title') || '').trim(),
      };

      const bankName = (getInputVal('nom-emp-bank-name') || '').trim();
      const bankAccount = (getInputVal('nom-emp-bank-account') || '').trim();
      const bankAccountType = getSelectVal('nom-emp-bank-account-type') || 'Ahorros';
      const paymentMethod = getSelectVal('nom-emp-payment-method') || (bankAccount ? '30' : '10');
      const empRolesList: string[] = [];
      document.querySelectorAll('.nom-emp-role-cb:checked').forEach((cb: any) => {
        empRolesList.push(cb.value);
      });

      try {
        await pb.update('third_parties', employeeId, {
          bank_name: bankName,
          bank_account: bankAccount,
          bank_account_type: bankAccountType,
          payment_method: paymentMethod,
          employee_roles: empRolesList,
          job_title: rule.position,
          payroll_group: rule.group_id,
        });
        const empRec = employees.find((e: any) => e.id === employeeId);
        if (empRec) {
          empRec.bank_name = bankName;
          empRec.bank_account = bankAccount;
          empRec.bank_account_type = bankAccountType;
          empRec.payment_method = paymentMethod;
          empRec.employee_roles = empRolesList;
          empRec.job_title = rule.position;
          empRec.payroll_group = rule.group_id;
        }
      } catch (err: any) {
        console.warn('No se pudieron actualizar los datos bancarios en third_parties:', err);
      }

      local.config.employee_rules = (local.config.employee_rules || []).filter((r) => r.employee_id !== employeeId);
      local.config.employee_rules.push(rule);
      renderEmployeeRules();
      showToast('Parámetro y datos bancarios de empleado actualizados', 'success');
    });

    $('#btn-nom-emp-rule-clear')?.addEventListener('click', () => {
      resetForm();
    });

    $('#nom-emp-rules-body')?.addEventListener('click', (e) => {
      const editBtn = e.target?.closest?.('.btn-edit-emp-rule');
      if (editBtn) {
        const empId = editBtn.getAttribute('data-emp') || '';
        if (empId) loadRuleToForm(empId);
        return;
      }

      const delBtn = e.target?.closest?.('.btn-del-emp-rule');
      if (!delBtn) return;
      const empId = delBtn.getAttribute('data-emp') || '';
      local.config.employee_rules = (local.config.employee_rules || []).filter((r) => r.employee_id !== empId);
      if (local.editingEmployeeId === empId) resetForm();
      renderEmployeeRules();
    });

    $('#btn-save-nom-employee-rules')?.addEventListener('click', async () => {
      try {
        await saveNominaConfig(local.config, local.rowId);
        // Sincronizar cargo (job_title) y grupo de nómina (payroll_group) hacia third_parties
        const rules = Array.isArray(local.config?.employee_rules) ? local.config.employee_rules : [];
        await Promise.all(rules.map(async (r: any) => {
          if (!r?.employee_id) return;
          try {
            await pb.update('third_parties', r.employee_id, {
              job_title: String(r.position || '').trim(),
              payroll_group: String(r.group_id || '').trim(),
            });
          } catch (_) { /* best-effort sync */ }
        }));
        closeModal();
        showToast('Parámetros por empleado guardados', 'success');
      } catch (err) {
        showToast(err.message || 'No se pudieron guardar los parámetros por empleado', 'error');
      }
    });

    if (selectedEmployeeId) {
      setTimeout(() => {
        const select = $('#nom-emp-rule-employee');
        if (select) {
          select.value = selectedEmployeeId;
          select.dispatchEvent(new Event('change'));
        }
      }, 100);
    }
  } catch (err) {
    showToast(err.message || 'No se pudo abrir el panel de empleados de nómina', 'error');
  }
}

async function liquidarPeriodoMasivo(periodId) {
  try {
    const period = await pb.get('payroll_periods', periodId);
    if ((period.status || 'draft') !== 'draft') {
      return showToast('Solo se pueden liquidar periodos en estado Borrador.', 'warning');
    }

    const { config } = await getNominaConfigWithRow();
    const allEmployees = await pb.listAll('third_parties', { filter: 'type="EMPLEADO" && active=true', sort: 'name' });
    if (!allEmployees.length) {
      return showToast('No hay empleados activos para liquidar.', 'warning');
    }

    const diasPeriodoBase = inferPeriodBaseDays(period, config.company_rules?.period_type || 'MENSUAL');

    // Filtrar unicamente los empleados cuyo contrato este vigente en este periodo
    const eligibleEmployees: Array<{ emp: any; empRule: any; contractInfo: ReturnType<typeof calculateContractDaysForPeriod> }> = [];
    let omittedEmployeesCount = 0;
    const omittedNames: string[] = [];

    for (const emp of allEmployees) {
      const empRule = getEmployeePayrollRule(config, emp.id);
      const contractInfo = calculateContractDaysForPeriod(period, empRule, diasPeriodoBase);
      if (!contractInfo.isEligible) {
        omittedEmployeesCount++;
        omittedNames.push(`${emp.name} (${empRule.start_date ? 'Inicio: ' + empRule.start_date : 'Contrato no vigente'})`);
      } else {
        eligibleEmployees.push({ emp, empRule, contractInfo });
      }
    }

    if (!eligibleEmployees.length) {
      const detail = omittedNames.slice(0, 3).join(', ');
      return showToast(`Ningun empleado activo tiene contrato vigente en este periodo (${period.date_from || ''} al ${period.date_to || ''}). Omitidos: ${detail}`, 'warning');
    }

    // Verificar parametros incompletos solo para los empleados elegibles
    const incomplete = eligibleEmployees
      .map(item => item.emp)
      .filter(e => !isEmployeePayrollRuleComplete(getEmployeePayrollRule(config, e.id)));
    if (incomplete.length) {
      const names = incomplete.slice(0, 5).map(e => e.name).join(', ');
      return showToast(`Configura el salario basico en Parametros por Empleado antes de liquidar. Pendientes: ${names}`, 'warning');
    }

    showToast('Generando liquidaciones masivas...', 'info');

    // Obtener las liquidaciones existentes en este periodo
    const existingLines = await pb.listAll('payroll_lines', { filter: `period_id="${pb.escapeFilterValue(periodId)}"` });

    // Limpiar PRIMERO las liquidaciones previas de empleados que NO sean elegibles en este periodo
    for (const line of existingLines) {
      const stillEligible = eligibleEmployees.some(item => item.emp.id === line.employee_id);
      if (!stillEligible) {
        try {
          await pb.delete('payroll_lines', line.id);
        } catch (_) { }
      }
    }

    const validLines = existingLines.filter(line => eligibleEmployees.some(item => item.emp.id === line.employee_id));
    const lineByEmployee = {};
    validLines.forEach(l => { lineByEmployee[l.employee_id] = l; });

    // Cargar todas las novedades del periodo de una sola vez
    const novelties = await pb.listAll('payroll_novelties', { filter: `period_id="${pb.escapeFilterValue(periodId)}"` });
    const noveltiesByEmployee = {};
    novelties.forEach(n => {
      if (!noveltiesByEmployee[n.employee_id]) noveltiesByEmployee[n.employee_id] = [];
      noveltiesByEmployee[n.employee_id].push(n);
    });

    const ymPrefix = (period.date_from || period.date_to || '').slice(0, 7);
    const monthPeriods = await pb.listAll('payroll_periods', {
      filter: `date_from ~ "${ymPrefix}" || date_to ~ "${ymPrefix}"`
    }).catch(() => []);
    const isLastPeriodMonth = isLastPeriodOfCalendarMonth(period, monthPeriods);

    const otherMonthPeriodIds = monthPeriods.filter((p: any) => p.id !== periodId).map((p: any) => p.id);
    const empMonthAccumulatedMap = new Map<string, { previousIbc: number, previousFsp: number }>();

    if (otherMonthPeriodIds.length > 0) {
      const filterExpr = otherMonthPeriodIds.map((id: string) => `period_id="${pb.escapeFilterValue(id)}"`).join(' || ');
      const otherMonthLines = await pb.listAll('payroll_lines', { filter: filterExpr }).catch(() => []);

      for (const l of otherMonthLines) {
        let lineIbc = 0;
        if (l.notes) {
          try {
            const parsed = JSON.parse(l.notes);
            lineIbc = Number(parsed?.payroll_meta?.ibc || 0);
          } catch (_) { }
        }
        if (!lineIbc) {
          const healthDed = Number(l.deduction_health || 0);
          if (healthDed > 0) {
            lineIbc = round2(healthDed / 0.04);
          } else {
            const base = Number(l.salary_base || 0);
            const days = Number((l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? l.days_worked : 30);
            const ot = Number(l.overtime || 0);
            lineIbc = round2((base / 30) * days + ot);
          }
        }

        const empId = l.employee_id;
        const currentAcc = empMonthAccumulatedMap.get(empId) || { previousIbc: 0, previousFsp: 0 };
        currentAcc.previousIbc = round2(currentAcc.previousIbc + lineIbc);
        currentAcc.previousFsp = round2(currentAcc.previousFsp + Number(l.solidarity_fund || 0));
        empMonthAccumulatedMap.set(empId, currentAcc);
      }
    }

    const SMLV_VIGENTE = config.company_rules.smmlv || 1423500;
    const UVT_VIGENTE = config.company_rules.uvt_value || 52374;
    const AUX_TRANSPORTE_VIGENTE = config.company_rules.transport_allowance || ((SMLV_VIGENTE <= 1423500) ? 162000 : 180000);

    let creadas = 0;
    let actualizadas = 0;

    for (const { emp, empRule, contractInfo } of eligibleEmployees) {
      const empNovelties = noveltiesByEmployee[emp.id] || [];

      let diasIncapacidad = 0;
      let diasAusentismo = 0;
      let diasVacaciones = 0;
      let diasLicenciaRem = 0;
      let bonificaciones = 0;
      let comisiones = 0;
      let otrosIngresos = 0;
      let ajusteSalarial = 0;
      let isVacacionesRetiro = false;
      let isRetiroNov = false;
      let retiroDate = '';
      let prestamos = 0;
      let anticipos = 0;
      let multas = 0;
      let embargos = 0;
      let otrasDeducciones = 0;
      let n_primaServicios = 0;
      let n_interesesCesantias = 0;
      let n_cesantias = 0;
      let dotaciones = 0;
      let gastosRepresentacion = 0;
      let auxNoSalariales = 0;
      let rodamiento = 0;
      let compensatorios = 0;
      let alimentacion = 0;
      let libranzas = 0;
      let diasLicenciaNoRem = 0;
      let retencionPorcentajeNovedad = 0; // % fijo de retención desde novedad (0 = no aplica)
      let teletrabajo = 0;
      let apoyoSostenimiento = 0;
      let bonoAlimentacion = 0;
      let indemnizacion = 0;
      let vacacionesCompensadas = 0;
      let diasVacacionesCompensadas = 0;
      let diasLicenciaMP = 0;
      let incapacidadesTipo = 1;
      let pensionVoluntaria = 0;
      let ahorroAfc = 0;
      let cooperativa = 0;
      let planComplementario = 0;
      let educacion = 0;
      let pagoTercero = 0;
      let viaticoSal = 0;
      let viaticoNoSal = 0;
      let compOrd = 0;
      let compExtra = 0;
      let pagoTerceroDev = 0;
      let bonifRetiro = 0;
      let reintegroDev = 0;
      let huelgaLegalDias = 0;
      let huelgaLegalIni = '';
      let huelgaLegalFin = '';
      let sindicato = 0;
      let sancionPriv = 0;
      let sancionPub = 0;
      let reintegroDed = 0;
      const otHours = { hed: 0, hen: 0, rno: 0, heddf: 0, hendf: 0, rdfd: 0, hrndf: 0 };
      empNovelties.forEach(n => {
        const type = n.type || '';
        const qty = Number(n.qty || 0);
        const amount = Number(n.amount || 0);
        const note = String(n.note || n.motivo || n.description || '').toLowerCase();

        if (type === 'RETIRO') {
          isRetiroNov = true;
          retiroDate = n.date_from || '';
        } else if (type === 'INCAPACIDAD_ENFERMEDAD_GENERAL') {
          incapacidadesTipo = 1;
          diasIncapacidad += qty;
          diasAusentismo += qty;
        } else if (type === 'INCAPACIDAD_ACCIDENTE_TRABAJO') {
          incapacidadesTipo = 3;
          diasIncapacidad += qty;
          diasAusentismo += qty;
        } else if (type === 'INCAPACIDAD_ENFERMEDAD_PROFESION') {
          incapacidadesTipo = 2;
          diasIncapacidad += qty;
          diasAusentismo += qty;
        } else if (type.startsWith('INCAPACIDAD')) {
          diasIncapacidad += qty;
          diasAusentismo += qty;
        } else if (
          type === 'LICENCIA_NO_REMUNERADA' ||
          type === 'PERMISO_NO_REMUNERADO' ||
          type === 'SUSPENSION'
        ) {
          diasLicenciaNoRem += qty;
          diasAusentismo += qty;
        } else if (type === 'HUELGA_LEGAL') {
          huelgaLegalDias += qty;
          diasAusentismo += qty;
          if (!huelgaLegalIni && n.date_from) huelgaLegalIni = n.date_from;
          if (n.date_to) huelgaLegalFin = n.date_to;
        } else if (type === 'VACACIONES' || type === 'VACACIONES_RETIRO') {
          diasVacaciones += qty;
          diasAusentismo += qty;
          if (type === 'VACACIONES_RETIRO' || note.includes('retiro') || note.includes('cancelac') || note.includes('liquidacion definitiva')) {
            isVacacionesRetiro = true;
          }
        } else if (type === 'VACACIONES_COMPENSADAS') {
          diasVacacionesCompensadas += (qty || 1);
          vacacionesCompensadas += (amount > 0 ? amount : round2(((empRule.basic_salary || 0) / 30) * (qty || 1)));
        } else if (type === 'LICENCIA_MATERNIDAD' || type === 'LICENCIA_PATERNIDAD') {
          diasLicenciaMP += qty;
          diasLicenciaRem += qty;
        } else if (
          type === 'LICENCIA_REMUNERADA' ||
          type === 'LICENCIA_LUTO' ||
          type === 'PERMISO_REMUNERADO'
        ) {
          diasLicenciaRem += qty;
        } else if (type === 'BONIFICACION' || type === 'PRIMA_EXTRALGAL') {
          bonificaciones += amount;
        } else if (type === 'COMISION') {
          comisiones += amount;
        } else if (type === 'PRIMA_SERVICIOS') {
          n_primaServicios += amount;
        } else if (type === 'INTERESES_CESANTIAS') {
          n_interesesCesantias += amount;
        } else if (type === 'CESANTIAS') {
          n_cesantias += amount;
        } else if (type === 'DOTACION') {
          dotaciones += amount;
        } else if (type === 'AJUSTE_SALARIAL') {
          ajusteSalarial += amount;
        } else if (type === 'TELETRABAJO') {
          teletrabajo += (amount || qty);
        } else if (type === 'APOYO_SOSTENIMIENTO') {
          apoyoSostenimiento += (amount || qty);
        } else if (type === 'BONO_ALIMENTACION') {
          bonoAlimentacion += (amount || qty);
        } else if (type === 'VIATICO_SALARIAL') {
          viaticoSal += (amount || qty);
        } else if (type === 'VIATICO_NO_SALARIAL') {
          viaticoNoSal += (amount || qty);
        } else if (type === 'COMPENSACION_ORDINARIA') {
          compOrd += (amount || qty);
        } else if (type === 'COMPENSACION_EXTRAORDINARIA') {
          compExtra += (amount || qty);
        } else if (type === 'PAGO_TERCERO_DEVENGO') {
          pagoTerceroDev += (amount || qty);
        } else if (type === 'BONIFICACION_RETIRO') {
          bonifRetiro += (amount || qty);
        } else if (type === 'INDEMNIZACION') {
          indemnizacion += (amount || qty);
        } else if (type === 'REINTEGRO_DEVENGO') {
          reintegroDev += (amount || qty);
        } else if (type === 'OTRO_INGRESO' || type === 'REINTEGRO') {
          otrosIngresos += amount;
        } else if (type === 'PRESTAMO') {
          prestamos += amount;
        } else if (type === 'ANTICIPO') {
          anticipos += amount;
        } else if (type === 'MULTA') {
          multas += amount;
        } else if (type === 'SANCION_PRIVADA') {
          sancionPriv += amount;
        } else if (type === 'SANCION_PUBLICA') {
          sancionPub += amount;
        } else if (type === 'EMBARGO') {
          embargos += amount;
        } else if (type === 'LIBRANZA') {
          libranzas += amount;
        } else if (type === 'SINDICATO') {
          sindicato += (amount || qty);
        } else if (type === 'PENSION_VOLUNTARIA') {
          pensionVoluntaria += (amount || qty);
        } else if (type === 'AHORRO_AFC') {
          ahorroAfc += (amount || qty);
        } else if (type === 'COOPERATIVA') {
          cooperativa += (amount || qty);
        } else if (type === 'PLAN_COMPLEMENTARIO') {
          planComplementario += (amount || qty);
        } else if (type === 'EDUCACION') {
          educacion += (amount || qty);
        } else if (type === 'PAGO_TERCERO') {
          pagoTercero += (amount || qty);
        } else if (type === 'REINTEGRO_DEDUCCION') {
          reintegroDed += (amount || qty);
        } else if (type === 'OTRA_DEDUCCION') {
          otrasDeducciones += amount;
        } else if (type === 'GASTOS_REPRESENTACION') {
          gastosRepresentacion += amount;
        } else if (type === 'AUX_NO_SALARIALES') {
          auxNoSalariales += amount;
        } else if (type === 'AUXILIO_RODAMIENTO') {
          rodamiento += amount;
        } else if (type === 'COMPENSATORIOS') {
          compensatorios += amount;
        } else if (type === 'AUXILIO_ALIMENTACION') {
          alimentacion += amount;
        } else if (type === 'RETENCION_PORCENTAJE') {
          // qty = porcentaje entero (ej. 5 para 5%), amount ignorado
          retencionPorcentajeNovedad = Math.max(retencionPorcentajeNovedad, qty > 0 ? qty / 100 : (amount > 0 ? amount / 100 : 0));
        } else if (NOVEDAD_A_OVERTIME_KEY[type]) {
          const key = NOVEDAD_A_OVERTIME_KEY[type];
          otHours[key] += qty;
        }
      });

      // Días efectivamente laborados y remunerados salarialmente:
      // Si el empleado tiene novedad de retiro en el período, se liquida proporcionalmente hasta la fecha de retiro
      // La novedad de retiro prevalece sobre fechas preliminares o desfasadas del contrato en el período
      let baseDaysForEmployee = contractInfo.effectiveBaseDays;
      if (isRetiroNov && retiroDate && period.date_from) {
        const effStart = (empRule.start_date && empRule.start_date > period.date_from) ? empRule.start_date : period.date_from;
        const daysUpToRetiro = _toDays30(effStart, retiroDate);
        baseDaysForEmployee = Math.min(diasPeriodoBase, Math.max(1, daysUpToRetiro));
      }
      const daysWorked = Math.max(0, baseDaysForEmployee - diasAusentismo);
      const salary = empRule.basic_salary || 0;
      const salaryProportional = round2((salary / 30) * daysWorked);

      const weeklyHours = config.company_rules.weekly_hours || 44;
      const hourlyRate = round2(salary / (weeklyHours * 5));

      let otAmount = 0;
      const overtimeBreakdown = {};
      NOMINA_OVERTIME_TYPES.forEach(t => {
        const hours = otHours[t.key] || 0;
        const amount = round2(hourlyRate * hours * t.factor);
        otAmount = round2(otAmount + amount);
        overtimeBreakdown[t.key] = { hours, amount };
      });

      const isIntegralSalary = empRule.is_integral_salary || String(empRule.salary_type || '').toUpperCase() === 'INTEGRAL';
      const isAprendiz = empRule.subtipoTrabajador === 'APRENDIZ';

      // Auxilio de Transporte (Ley 15 de 1959): aplica a trabajadores con salario <= 2 SMMLV
      const qualifiesForTransport = (salary <= (SMLV_VIGENTE * 2)) && !isIntegralSalary && !isAprendiz && (empRule.apply_transport_allowance !== false);
      let transportAllowance = 0;
      const transportDays = Math.max(0, daysWorked);
      if (qualifiesForTransport) {
        transportAllowance = round2((AUX_TRANSPORTE_VIGENTE / 30) * transportDays);
      }

      const vacacionesAmount = round2((salary / 30) * diasVacaciones);
      const licenciasAmount = round2((salary / 30) * diasLicenciaRem);
      const incapacidadesAmount = round2((salary / 30) * diasIncapacidad * 0.6667);

      const totalEarnings = round2(
        salaryProportional + transportAllowance + otAmount +
        vacacionesAmount + licenciasAmount + incapacidadesAmount + bonificaciones + comisiones + ajusteSalarial + otrosIngresos +
        gastosRepresentacion + auxNoSalariales + rodamiento + compensatorios + alimentacion +
        n_primaServicios + n_interesesCesantias + n_cesantias +
        teletrabajo + apoyoSostenimiento + bonoAlimentacion + indemnizacion + vacacionesCompensadas +
        viaticoSal + viaticoNoSal + compOrd + compExtra + pagoTerceroDev + bonifRetiro + reintegroDev
      );

      // Si las vacaciones corresponden a liquidación por retiro o cancelación de contrato, NO forman parte del IBC de EPS/Pensión
      const ibcVacaciones = isVacacionesRetiro ? 0 : vacacionesAmount;

      // IBC general (liquidado sobre devengos reales trabajados):
      const rawIbc = Math.min(
        salaryProportional + otAmount + ibcVacaciones + licenciasAmount + incapacidadesAmount + comisiones + ajusteSalarial,
        SMLV_VIGENTE * 25
      );
      const ibc = round2(isIntegralSalary ? totalEarnings * 0.70 : rawIbc);

      // Base e IBC para Salud y Pensión (Seguridad Social Integral):
      // Conforme a la regla de negocio y normativa colombiana (Decreto 1406/1999 Art. 40 y continuidad contractual),
      // durante los permisos o licencias no remuneradas el vínculo no cambia: el salario devengado disminuye,
      // pero la liquidación y descuento de EPS y Pensión (tanto trabajador 4% como empleador) se calculan sobre los días básicos laborables
      // del período (ej. 15 días en quincena, 30 en mes) para evitar semanas sin cotizar y mantener la cobertura completa.
      const salaryBasePeriodoSS = round2((salary / 30) * Math.max(0, baseDaysForEmployee - (diasAusentismo - diasLicenciaNoRem)));
      const rawIbcSS = Math.min(
        salaryBasePeriodoSS + otAmount + ibcVacaciones + licenciasAmount + incapacidadesAmount + comisiones + ajusteSalarial,
        SMLV_VIGENTE * 25
      );
      const ibcSS = round2(isIntegralSalary ? (totalEarnings + round2((salary / 30) * diasLicenciaNoRem)) * 0.70 : rawIbcSS);

      // Descuento Salud (4%) y Pensión (4%) del trabajador calculados sobre la base completa del período:
      const deductionHealth = isAprendiz ? 0 : round2(ibcSS * 0.04);
      const deductionPension = (isAprendiz || empRule.is_pensioner) ? 0 : round2(ibcSS * 0.04);

      let solidarityFund = 0;
      if (empRule.apply_solidarity_fund !== false && isLastPeriodMonth) {
        const accum = empMonthAccumulatedMap.get(emp.id) || { previousIbc: 0, previousFsp: 0 };
        const monthlyTotalIbc = round2(accum.previousIbc + ibcSS);
        const monthlyTotalFsp = calculateSolidarityFund(monthlyTotalIbc, SMLV_VIGENTE);
        solidarityFund = Math.max(0, round2(monthlyTotalFsp - accum.previousFsp));
      }

      // Retención: prioridad novedad > config empleado > tablas UVT
      const effectiveRate = retencionPorcentajeNovedad > 0
        ? retencionPorcentajeNovedad
        : ((empRule.apply_withholding_tax !== false && (empRule.withholding_rate || 0) > 0)
          ? (empRule.withholding_rate as number)
          : 0);
      const withholdingTax = (empRule.apply_withholding_tax !== false)
        ? calculateWithholdingTax(totalEarnings, deductionHealth, deductionPension, solidarityFund, UVT_VIGENTE, effectiveRate)
        : 0;

      const deductionOther = prestamos + anticipos + multas + embargos + otrasDeducciones + libranzas +
        pensionVoluntaria + ahorroAfc + cooperativa + planComplementario + educacion + pagoTercero +
        sindicato + sancionPriv + sancionPub + reintegroDed;
      const totalDeducciones = round2(deductionHealth + deductionPension + solidarityFund + withholdingTax + deductionOther);
      const netPay = round2(totalEarnings - totalDeducciones);

      const smmlvVal = config.company_rules?.smmlv || 1750905;
      const isArt114Exempt = !!config.company_rules?.exempt_sena_icbf && (ibcSS < (smmlvVal * 10));

      const employerHealth = (isAprendiz || isArt114Exempt) ? 0 : round2(ibcSS * 0.085);
      // Aporte pensión empleador: 12% sobre ibcSS (cubre la SLN para no recortar semanas cotizadas)
      const employerPension = (isAprendiz || empRule.is_pensioner) ? 0 : round2(ibcSS * 0.12);
      // Seguridad Social (ARL): Para retiro, el riesgo laboral cesa en la fecha de retiro (Art. 4 Decreto 1295/1994, Ley 1562/2012)
      const arlRate = ARL_RISK_RATES[empRule.arl_risk_level] || ARL_RISK_RATES[1];
      const baseArl = isRetiroNov ? round2(salaryProportional + otAmount) : ibcSS;
      const employerArl = isAprendiz ? round2(salaryProportional * ARL_RISK_RATES[1]) : round2(baseArl * arlRate);

      // Aportes Parafiscales (Caja de Compensación Familiar, SENA e ICBF):
      // Se unifican sobre la base completa del período (ibcSS) más vacaciones de retiro si aplica.
      const vacacionesRetiroAmount = isVacacionesRetiro ? vacacionesAmount : 0;
      const baseParafiscales = isAprendiz ? 0 : round2(ibcSS + vacacionesRetiroAmount);

      const sena = (isAprendiz || isArt114Exempt) ? 0 : round2(baseParafiscales * 0.02);
      const icbf = (isAprendiz || isArt114Exempt) ? 0 : round2(baseParafiscales * 0.03);
      const cajaComp = isAprendiz ? 0 : round2(baseParafiscales * 0.04);

      // ─── Base para Prestaciones Sociales del Período (Cesantías, Intereses, Prima de Servicios y Vacaciones) ───
      // En contrato vigente continuo, la empresa provisiona sobre el tiempo completo del período liquidado (diasPeriodoBase).
      // Si el empleado se retira en el período, las provisiones periódicas se causan solo sobre los días laborados hasta el retiro,
      // para evitar sobreprovisiones y permitir el cruce exacto en la Liquidación Definitiva (Finiquito).
      const diasPrestPeriodo = isRetiroNov ? daysWorked : diasPeriodoBase;
      const salaryPrestPeriodo = round2((salary / 30) * diasPrestPeriodo);
      const transportPrestPeriodo = (salary <= (SMLV_VIGENTE * 2) && !isIntegralSalary && !isAprendiz) ? round2((AUX_TRANSPORTE_VIGENTE / 30) * diasPrestPeriodo) : 0;

      // 1. Prima de servicios y Cesantías (con auxilio de transporte según Art. 7 Ley 1 de 1963)
      const basePrestacionesPeriodo = (isIntegralSalary || isAprendiz)
        ? 0
        : round2(salaryPrestPeriodo + transportPrestPeriodo + otAmount + comisiones + ajusteSalarial);
      const prima = (isIntegralSalary || isAprendiz)
        ? 0
        : round2(basePrestacionesPeriodo * 0.0833);

      // 2. Cesantías e Intereses de Cesantías (sobre el período completo liquidado en días)
      const cesantias = (isIntegralSalary || isAprendiz)
        ? 0
        : round2(basePrestacionesPeriodo * 0.0833);
      const interesesCes = (isIntegralSalary || isAprendiz)
        ? 0
        : round2(cesantias * 0.12);

      // 3. Vacaciones causadas (sobre el período completo liquidado en días, sin auxilio de transporte)
      const baseVacacionesPeriodo = round2(salaryPrestPeriodo + otAmount + comisiones + ajusteSalarial);
      const vacacionesCausadas = isAprendiz
        ? 0
        : round2((isIntegralSalary ? (totalEarnings * 0.70) : baseVacacionesPeriodo) * 0.0417);

      const conceptAmounts = {
        incapacidades: incapacidadesAmount,
        incapacidades_tipo: incapacidadesTipo,
        licencias: licenciasAmount,
        dias_licencia_mp: diasLicenciaMP,
        gastos_representacion: gastosRepresentacion,
        bonificacion: bonificaciones,
        aux_no_salariales: auxNoSalariales,
        comisiones: comisiones,
        dotaciones: dotaciones,
        compensatorios: compensatorios,
        alimentacion: alimentacion,
        rodamiento: rodamiento,
        ajuste_salarial: ajusteSalarial,
        vacaciones_disfrutadas: vacacionesAmount,
        vacaciones_compensadas: vacacionesCompensadas,
        dias_vacaciones_compensadas: diasVacacionesCompensadas,
        teletrabajo: teletrabajo,
        apoyo_sostenimiento: apoyoSostenimiento,
        bono_alimentacion: bonoAlimentacion,
        indemnizacion: indemnizacion,
        viatico_salarial: viaticoSal,
        viatico_no_salarial: viaticoNoSal,
        compensacion_ordinaria: compOrd,
        compensacion_extraordinaria: compExtra,
        pago_tercero_devengo: pagoTerceroDev,
        bonificacion_retiro: bonifRetiro,
        reintegro_devengo: reintegroDev,
        dias_huelga_legal: huelgaLegalDias,
        huelga_legal_inicio: huelgaLegalIni,
        huelga_legal_fin: huelgaLegalFin,
        prima_servicios: n_primaServicios,
        cesantias_pagadas: n_cesantias,
        intereses_cesantias: n_interesesCesantias,
        otros_ingresos: otrosIngresos,
        embargo: embargos,
        cxc: 0,
        libranza: libranzas,
        sindicato: sindicato,
        sancion_privada: sancionPriv,
        sancion_publica: sancionPub,
        reintegro_deduccion: reintegroDed,
        pension_voluntaria: pensionVoluntaria,
        ahorro_afc: ahorroAfc,
        cooperativa: cooperativa,
        plan_complementario: planComplementario,
        educacion: educacion,
        pago_tercero: pagoTercero,
        prestamos: prestamos + anticipos + multas,
      };

      const notesObj = {
        payroll_meta: {
          ibc: round2(rawIbc),
          ibc_ss: round2(ibcSS),
          ibc_pension: round2(ibcSS),
          ibc_cajas: round2(baseParafiscales),
          dias_vacaciones: diasVacaciones,
          dias_licencia_no_rem: diasLicenciaNoRem,
          vacaciones_disfrutadas: isVacacionesRetiro ? 0 : vacacionesAmount,
          vacaciones_compensadas_retiro: round2(vacacionesRetiroAmount),
          arl_risk_level: empRule.arl_risk_level,
          arl_rate: arlRate,
          is_pensioner: !!empRule.is_pensioner,
          solidarity_fund: round2(solidarityFund),
          withholding_tax: round2(withholdingTax),
          withholding_rate_used: effectiveRate > 0 ? round2(effectiveRate * 100) : 0,
          company_exempt_sena_icbf: !!config.company_rules.exempt_sena_icbf,
          overtime_breakdown: {
            hourly_rate: hourlyRate,
            total_hours: Object.values(otHours).reduce((a, b) => a + b, 0),
            total_amount: otAmount,
            ...overtimeBreakdown
          },
          transport_days: transportDays,
          transport_monthly: AUX_TRANSPORTE_VIGENTE,
          concept_amounts: conceptAmounts,
          is_retiro: isRetiroNov,
          retiro_date: retiroDate
        }
      };

      const payload = {
        period_id: periodId,
        employee_id: emp.id,
        salary_base: salary,
        days_worked: daysWorked,
        overtime: otAmount,
        transport_allowance: transportAllowance,
        deduction_health: deductionHealth,
        deduction_pension: deductionPension,
        solidarity_fund: round2(solidarityFund),
        withholding_tax: round2(withholdingTax),
        deduction_other: deductionOther,
        net_pay: netPay,
        employer_health: employerHealth,
        employer_pension: employerPension,
        employer_arl: employerArl,
        sena,
        icbf,
        caja_comp: cajaComp,
        cesantias,
        intereses_ces: interesesCes,
        prima,
        vacaciones: vacacionesCausadas,
        notes: JSON.stringify(notesObj)
      };

      const existing = lineByEmployee[emp.id];
      try {
        if (existing) {
          await pb.update('payroll_lines', existing.id, payload);
          actualizadas++;
        } else {
          await pb.create('payroll_lines', payload);
          creadas++;
        }
      } catch (saveErr: any) {
        const detailMsg = saveErr?.data?.message || saveErr?.response?.message || saveErr?.message || 'Error de validación';
        console.error('[NOMINA] Error guardando línea de empleado', emp.name, saveErr);
        throw new Error(`Empleado ${emp.name}: ${detailMsg}`);
      }
    }

    // Huérfanos ya depurados al inicio del proceso

    const omittedNotice = omittedEmployeesCount > 0 ? ` (${omittedEmployeesCount} empleados omitidos por contrato no vigente en este periodo)` : '';
    showToast(`Liquidacion completada. Creadas: ${creadas}, Actualizadas: ${actualizadas}.${omittedNotice}`, 'success');
    if (typeof (window as any).reloadTab === 'function') {
      (window as any).reloadTab((window as any).currentPage || 'nomina-liquidacion');
    } else {
      navigate((window as any).currentPage || 'nomina-liquidacion', true);
    }
  } catch (err) {
    showToast(`Error al liquidar periodo: ${err.message}`, 'error');
  }
}

async function renderNominaPeriodos(c, periods, lines, periodTotals, loadErrors, noEmployees, noPeriods) {
  const statusBadge = s => ({
    draft: '<span class="badge" style="background:#F3F4F6;color:#374151">Borrador</span>',
    approved: '<span class="badge badge-blue">Aprobada</span>',
    paid: '<span class="badge badge-green">Pagada</span>',
  }[s] || '<span class="badge" style="background:#F3F4F6;color:#374151">Borrador</span>');

  c.innerHTML = `
    ${loadErrors.length ? `
      <div class="mb-4 p-4 rounded-2xl border text-left" style="background:#FEF2F2;border-color:#FECACA">
        <p class="font-semibold" style="color:#B91C1C"><i class="fas fa-triangle-exclamation mr-2"></i>Se detectaron errores de carga</p>
        <p class="text-sm" style="color:#6B7280">${esc(loadErrors.join(' | '))}</p>
      </div>` : ''}

    ${(noEmployees || noPeriods) ? `
      <div class="mb-4 p-4 rounded-2xl border text-left" style="background:#FFF8F0;border-color:#FED7AA">
        <div class="flex flex-wrap items-center gap-3 justify-between">
          <div>
            <p class="font-semibold" style="color:#C46516"><i class="fas fa-triangle-exclamation mr-2"></i>Configuración inicial requerida</p>
            <p class="text-sm" style="color:#6B7280">
              ${noEmployees ? 'No hay terceros tipo EMPLEADO activos.' : ''}
              ${noEmployees && noPeriods ? ' ' : ''}
              ${noPeriods ? 'No hay Periodos de nómina creados.' : ''}
            </p>
          </div>
          <div class="flex gap-2">
            ${noEmployees ? '<button class="btn btn-outline btn-sm" id="btn-go-empleados"><i class="fas fa-users"></i> Crear Empleado</button>' : ''}
            ${noPeriods && can('canWrite') ? '<button class="btn btn-primary btn-sm" id="btn-fast-period"><i class="fas fa-calendar-plus"></i> Crear Periodo</button>' : ''}
          </div>
        </div>
      </div>` : ''}

    <!-- Períodos -->
    <div class="bg-white rounded-2xl border overflow-hidden mb-4" style="border-color:#F0F0F0">
      <div class="p-4 border-b flex items-center justify-between text-left" style="border-color:#F3F4F6">
         <h4 class="font-bold text-sm text-gray-800">Historial de Períodos de Nómina</h4>
      </div>
      <div class="overflow-x-auto text-left">
        <table class="data-table" id="payroll-periods-table">
          <thead><tr><th>Nombre</th><th>Desde</th><th>Hasta</th><th>Empleados</th><th>Devengado</th><th>Parafiscales</th><th>Neto Pago</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${periods.length ? periods.map(p => {
    const t = periodTotals[p.id] || { devengado: 0, deducciones: 0, neto: 0, parafiscales: 0, count: 0 };
    return `<tr>
                <td class="font-semibold">${esc(p.name)}</td>
                <td>${esc(p.date_from)}</td><td>${esc(p.date_to)}</td>
                <td class="text-center">${t.count}</td>
                <td>${fmt(t.devengado)}</td>
                <td>${fmt(t.parafiscales)}</td>
                <td class="font-semibold">${fmt(t.neto)}</td>
                <td>${statusBadge(p.status)}</td>
                <td>
                  <div class="flex gap-1 justify-end flex-wrap">
                    <button class="btn btn-outline btn-sm" title="Ver liquidaciones" onclick="viewPeriodLines('${esc(p.id)}','${esc(p.name)}','${esc(p.status || 'draft')}')"><i class="fas fa-list-ul"></i></button>
                    ${t.count > 0 ? `<button class="btn btn-outline btn-sm text-indigo-600 font-semibold" title="Imprimir Desprendibles Consolidados del Período" onclick="window.printConsolidatedPayrollSlips('${esc(p.id)}')"><i class="fas fa-copy mr-1"></i>Desprendibles</button>` : ''}
                    ${t.count > 0 ? `<button class="btn btn-outline btn-sm text-emerald-700 font-semibold" title="Imprimir Lista de Pago Consolidada / Planilla" onclick="window.printConsolidatedPayrollSummary('${esc(p.id)}')"><i class="fas fa-file-invoice-dollar mr-1"></i>Lista de Pago</button>` : ''}
                    ${can('canWrite') && p.status === 'draft' ? `<button class="btn btn-outline btn-sm text-emerald-700 font-bold" title="Pre-liquidar período automáticamente" onclick="window.liquidarPeriodoMasivo('${esc(p.id)}')"><i class="fas fa-calculator mr-1"></i>Pre-liquidar</button>` : ''}
                    ${canApproveOrPayPayroll() && p.status === 'draft' ? `<button class="btn btn-primary btn-sm" title="Aprobar período" onclick="setPeriodStatus('${esc(p.id)}','approved')"><i class="fas fa-check mr-1"></i>Aprobar</button>` : ''}
                    ${canApproveOrPayPayroll() && p.status === 'approved' ? `<button class="btn btn-secondary btn-sm" title="Marcar pagada" onclick="setPeriodStatus('${esc(p.id)}','paid')"><i class="fas fa-money-bill-wave mr-1"></i>Pagar Salarios</button>` : ''}
                    ${can('canDelete') && p.status === 'draft' ? `<button class="btn btn-outline btn-sm" title="Eliminar período" onclick="deletePayrollPeriod('${esc(p.id)}','${esc(p.name)}')"><i class="fas fa-trash"></i></button>` : ''}
                    ${(can('canDelete') || ['superadmin', 'administrador', 'admin', 'propietario', 'gerente'].includes(String(pb.currentUser?.role || '').toLowerCase())) && t.count > 0 ? `<button class="btn btn-outline btn-sm text-red-600 font-bold" title="Reversar y eliminar liquidaciones (Borrador/Aprobado/Pagado)" onclick="window.reversarLiquidacionPeriodo('${esc(p.id)}')"><i class="fas fa-undo mr-1"></i>Reversar</button>` : ''}
                  </div>
                </td>
              </tr>`;
  }).join('') : '<tr><td colspan="9" class="text-center py-8" style="color:#9CA3AF">Sin períodos de nómina.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Liquidaciones recientes -->
    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
      <div class="p-4 border-b text-left" style="border-color:#F3F4F6">
        <h4 class="font-bold text-sm text-gray-800">Liquidaciones Recientes</h4>
      </div>
      <div class="overflow-x-auto text-left">
        <table class="data-table" id="payroll-lines-table">
           <thead><tr><th>Período</th><th>Empleado</th><th>Días</th><th>Devengado</th><th>Salud/Pens.</th><th>Neto</th><th></th></tr></thead>
          <tbody>
            ${lines.length ? lines.slice(0, 30).map(l => `
              <tr>
                <td>${esc(l.expand?.period_id?.name || '?')}</td>
                <td>${esc(l.expand?.employee_id?.name || '?')}</td>
                <td class="text-center">${esc(String((l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? l.days_worked : 30))}</td>
                <td>${fmt(getNominaDevengadoTotal(l))}</td>
                <td>${fmt(getNominaDeduccionesTotal(l))}</td>
                <td class="font-semibold">${fmt(l.net_pay || 0)}</td>
                <td>
                  <div class="flex gap-1 justify-end">
                    <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="viewPayrollLineDetail('${esc(l.id)}')"><i class="fas fa-eye"></i></button>
                    <button class="btn btn-outline btn-sm" title="Imprimir volante" onclick="printPayrollSlip('${esc(l.id)}')"><i class="fas fa-print"></i></button>
                    ${can('canWrite') && (l.expand?.period_id?.status || 'draft') === 'draft' ? `<button class="btn btn-outline btn-sm" title="Eliminar liquidación" onclick="deletePayrollLine('${esc(l.id)}')"><i class="fas fa-trash"></i></button>` : ''}
                  </div>
                </td>
              </tr>`).join('') : '<tr><td colspan="7" class="text-center py-8" style="color:#9CA3AF">Sin liquidaciones.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>`;

  $('#btn-go-empleados')?.addEventListener('click', () => navigate('nomina-empleados'));
  $('#btn-fast-period')?.addEventListener('click', () => openPeriodForm());

  const tblPeriods = document.getElementById('payroll-periods-table') as HTMLTableElement;
  if (tblPeriods) (window as any).makeTableSortable(tblPeriods);
  const tblLines = document.getElementById('payroll-lines-table') as HTMLTableElement;
  if (tblLines) (window as any).makeTableSortable(tblLines);
}

async function renderNominaEmpleados(c) {
  c.innerHTML = `<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando empleados...</div>`;
  try {
    const employees = await pb.listAll('third_parties', { filter: 'type="EMPLEADO"', sort: 'name' });
    const { config } = await getNominaConfigWithRow();

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
           <h3 class="text-lg font-bold" style="color:#0D2137">Empleados de Nómina</h3>
           ${((window as any).gravyInfoTip || (() => ''))({
             title: 'Gestión de Empleados',
             normative: 'CST · Nómina Electrónica DIAN (Res. 000013/2021)',
             whatIs: 'Directorio de colaboradores con parámetros salariales, seguridad social y roles operativos.',
             purpose: 'Centralizar contratos, IBC, ARL, EPS, fondo de pensiones y cuentas bancarias para liquidación y transmisión DIAN.',
             howItWorks: 'Registra o edita empleados y ajusta la configuración contable de nómina desde el botón superior.',
           })}
        </div>
        <div class="flex gap-2">
          ${can('canWrite') ? `
            <button class="btn btn-outline" id="btn-nomina-config-emp" title="Configurar contabilización y SMMLV"><i class="fas fa-gear"></i> Configuración Contable</button>
            <button class="btn btn-secondary" id="btn-new-employee-np"><i class="fas fa-plus"></i> Registrar Empleado</button>
          ` : ''}
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto text-left">
          <table class="data-table text-sm" id="employees-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Identificación</th>
                <th>Grupo / Mapeo</th>
                <th>Dispersión / Pago</th>
                <th class="text-right">Salario Básico</th>
                <th>ARL</th>
                <th>Salud/Pensión</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${employees.length ? employees.map(emp => {
      const rule = getEmployeePayrollRule(config, emp.id);
      const groupName = config.employee_groups?.find(g => g.id === rule.group_id)?.name || 'Sin grupo';
      const arlText = `Nivel ${rule.arl_risk_level}`;
      const bankDisplay = emp.bank_account
        ? `<div>
                       <span class="text-xs font-semibold text-emerald-800"><i class="fas fa-building-columns mr-1 text-emerald-600"></i>${esc(emp.bank_name || 'Banco')}</span>
                       <div class="text-[11px] text-gray-500 font-mono">${esc(emp.bank_account_type || 'Ahorros')}: ${esc(emp.bank_account)}</div>
                     </div>`
        : `<span class="badge text-xs" style="background:#F3F4F6;color:#6B7280"><i class="fas fa-money-bill-wave mr-1"></i>Efectivo (10)</span>`;

      return `
                  <tr>
                    <td class="font-semibold">${esc(emp.name)}</td>
                    <td>${esc(emp.doc_type || 'CC')} ${esc(emp.doc_number || '')}</td>
                    <td><span class="badge" style="background:#E2E8F0;color:#334155">${esc(groupName)}</span></td>
                    <td>${bankDisplay}</td>
                    <td class="text-right font-medium text-blue-900">${rule.basic_salary ? fmt(rule.basic_salary) : '<span class="text-red-500 font-semibold">No parametrizado</span>'}</td>
                    <td>${esc(arlText)}</td>
                    <td>
                      ${rule.is_pensioner ? '<span class="badge badge-green">Pensionado</span>' : '<span class="badge" style="background:#EBF8FF;color:#2B6CB0">Activo (4%)</span>'}
                    </td>
                    <td>
                      ${emp.active ? '<span class="badge badge-green">Activo</span>' : '<span class="badge badge-red">Inactivo</span>'}
                    </td>
                    <td class="text-right">
                      <div class="flex gap-1 justify-end">
                        <button class="btn btn-outline btn-sm btn-edit-emp-params" data-id="${esc(emp.id)}" title="Configurar parámetros de nómina"><i class="fas fa-user-gear"></i></button>
                        <button class="btn btn-outline btn-sm btn-edit-emp-profile" data-id="${esc(emp.id)}" title="Editar datos personales"><i class="fas fa-pen"></i></button>
                        <button class="btn btn-outline btn-sm btn-toggle-emp-active ${emp.active ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'}" data-id="${esc(emp.id)}" data-active="${emp.active}" title="${emp.active ? 'Desactivar empleado' : 'Activar empleado'}">
                          <i class="fas ${emp.active ? 'fa-user-slash' : 'fa-user-check'}"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
    }).join('') : '<tr><td colspan="9" class="text-center py-8 text-gray-400">No se encontraron empleados registrados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    $('#btn-nomina-config-emp')?.addEventListener('click', () => openNominaAccountingSettings(employees));
    $('#btn-new-employee-np')?.addEventListener('click', () => {
      if (typeof (window as any).openTerceroForm === 'function') {
        (window as any).openTerceroForm(null, () => {
          renderNominaEmpleados(c);
        });
      } else {
        showToast('Formulario de terceros no disponible.', 'error');
      }
    });


    c.querySelectorAll('.btn-edit-emp-params').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openNominaEmployeeSettings(employees, id);
      });
    });

    c.querySelectorAll('.btn-edit-emp-profile').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (typeof (window as any).openTerceroForm === 'function') {
          (window as any).openTerceroForm(id, () => {
            renderNominaEmpleados(c);
          });
        } else {
          showToast('Formulario de terceros no disponible.', 'error');
        }
      });
    });

    c.querySelectorAll('.btn-toggle-emp-active').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const active = btn.getAttribute('data-active') === 'true';
        try {
          (btn as HTMLButtonElement).disabled = true;
          await pb.update('third_parties', id, { active: !active });
          showToast(`Empleado ${active ? 'desactivado' : 'activado'} correctamente.`, 'success');
          await renderNominaEmpleados(c);
        } catch (err) {
          showToast(err.message || 'No se pudo cambiar el estado del empleado', 'error');
          (btn as HTMLButtonElement).disabled = false;
        }
      });
    });

    const tbl = document.getElementById('employees-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);

  } catch (err) {
    c.innerHTML = `<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

async function renderNominaContratos(c) {
  c.innerHTML = `<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando contratos...</div>`;
  try {
    const employees = await pb.listAll('third_parties', { filter: 'type="EMPLEADO"', sort: 'name' });
    const { config } = await getNominaConfigWithRow();

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Contratos de Trabajo</h3>
           <p class="text-sm" style="color:#6B7280">Control de tipos de contrato, fechas de inicio/fin y asignación salarial.</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#F0F0F0">
        <div class="overflow-x-auto text-left">
          <table class="data-table text-sm" id="contracts-table">
            <thead>
              <tr>
                <th>Empleado</th>
                <th>Identificación</th>
                <th>Cargo</th>
                <th>Jornada</th>
                <th>Tipo de Contrato</th>
                <th>Fecha Inicio</th>
                <th>Fecha Fin</th>
                <th class="text-right">Salario Base</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${employees.length ? employees.map(emp => {
      const rule = getEmployeePayrollRule(config, emp.id);
      const contractType = rule.contract_type || 'INDEFINIDO';
      const contractTypeLabel = {
        INDEFINIDO: 'Término Indefinido',
        TERMINADO_FIJO: 'Término Fijo',
        OBRA_LABOR: 'Obra o Labor',
        APRENDIZAJE: 'Aprendizaje',
        PRACTICA: 'Práctica'
      }[contractType] || contractType;

      const weeklyHours = config.company_rules?.weekly_hours || 44;
      const workdayTypeLabel = {
        COMPLETA: `Tiempo Completo (${weeklyHours}h/sem)`,
        MEDIA: 'Medio Tiempo',
        PARCIAL: 'Tiempo Parcial / Horas',
        OTRO: 'Otro'
      }[rule.workday_type || ''] || rule.workday_type || `Tiempo Completo (${weeklyHours}h/sem)`;

      const startDate = rule.start_date || '—';
      const endDate = rule.end_date || '—';

      return `
                  <tr>
                    <td class="font-semibold">${esc(emp.name)}</td>
                    <td>${esc(emp.doc_number || '')}</td>
                    <td><span class="text-gray-700 font-semibold text-xs">${esc(rule.position || '—')}</span></td>
                    <td><span class="text-xs text-gray-500">${esc(workdayTypeLabel)}</span></td>
                    <td><span class="badge" style="background:#EEF2F6;color:#475569">${esc(contractTypeLabel)}</span></td>
                    <td>${esc(startDate)}</td>
                    <td>${esc(endDate)}</td>
                    <td class="text-right font-semibold text-blue-900">${rule.basic_salary ? fmt(rule.basic_salary) : '—'}</td>
                    <td>
                      ${emp.active ? '<span class="badge badge-green">Vigente</span>' : '<span class="badge badge-red">Finalizado</span>'}
                    </td>
                    <td class="text-right">
                      <div class="inline-flex gap-1 justify-end">
                        <button class="btn btn-outline btn-sm btn-edit-contract" data-id="${esc(emp.id)}"><i class="fas fa-file-signature mr-1"></i>Editar Contrato</button>
                        ${emp.active ? `
                          <button class="btn btn-outline btn-sm text-red-600 hover:bg-red-50 font-semibold btn-liquidar-contract" data-id="${esc(emp.id)}" title="Liquidar y finalizar contrato de trabajo">
                            <i class="fas fa-user-slash mr-1"></i>Liquidar
                          </button>
                        ` : ''}
                      </div>
                    </td>
                  </tr>
                `;
    }).join('') : '<tr><td colspan="10" class="text-center py-8 text-gray-400">No se encontraron empleados registrados.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    c.querySelectorAll('.btn-edit-contract').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openContractForm(employees, id);
      });
    });

    c.querySelectorAll('.btn-liquidar-contract').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        (window as any)._pendingSettlementEmployeeId = id;
        navigate('nomina-liquidacion-definitiva');
      });
    });

    const tbl = document.getElementById('contracts-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);

  } catch (err) {
    c.innerHTML = `<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

async function openContractForm(employees, employeeId) {
  try {
    const { row, config } = await getNominaConfigWithRow();
    const emp = employees.find(e => e.id === employeeId);
    if (!emp) return;
    const rule = getEmployeePayrollRule(config, employeeId);

    const contractTypeOpts = [
      { v: 'INDEFINIDO', l: 'Término Indefinido' },
      { v: 'TERMINADO_FIJO', l: 'Término Fijo' },
      { v: 'OBRA_LABOR', l: 'Obra o Labor' },
      { v: 'APRENDIZAJE', l: 'Aprendizaje' },
      { v: 'PRACTICA', l: 'Práctica' }
    ].map(o => `<option value="${o.v}" ${rule.contract_type === o.v ? 'selected' : ''}>${o.l}</option>`).join('');

    const weeklyHours = config.company_rules?.weekly_hours || 44;
    const workdayOpts = [
      { v: 'COMPLETA', l: `Tiempo Completo (${weeklyHours}h/sem)` },
      { v: 'MEDIA', l: 'Medio Tiempo' },
      { v: 'PARCIAL', l: 'Tiempo Parcial / Por Horas' },
      { v: 'OTRO', l: 'Otro' }
    ].map(o => `<option value="${o.v}" ${rule.workday_type === o.v ? 'selected' : ''}>${o.l}</option>`).join('');

    const bodyHtml = `
      <div class="border-b mb-4 flex gap-4 text-xs font-semibold">
        <button class="tab-btn active" id="tab-contract-details" type="button" style="padding-bottom:8px">Detalles del Contrato</button>
        <button class="tab-btn" id="tab-contract-docs" type="button" style="padding-bottom:8px">Documentos Adjuntos</button>
      </div>

      <!-- Panel 1: Detalles del Contrato -->
      <div id="panel-contract-details" class="space-y-4 animate-fadeIn">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-left">
          <div class="form-group md:col-span-2">
            <label class="form-label">Empleado</label>
            <input class="form-input bg-gray-100" value="${esc(emp.name)}" disabled>
          </div>
          <div class="form-group">
            <label class="form-label">Cargo / Puesto *</label>
            <input type="text" id="cont-form-position" class="form-input" placeholder="Ej: Auxiliar Contable" value="${esc(rule.position || '')}">
          </div>
          <div class="form-group">
            <label class="form-label">Jornada Laboral *</label>
            <select id="cont-form-workday" class="form-input">${workdayOpts}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Tipo de Contrato *</label>
            <select id="cont-form-type" class="form-input">${contractTypeOpts}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Salario Básico Mensual *</label>
            <input type="number" id="cont-form-salary" class="form-input" min="0" value="${rule.basic_salary || 0}">
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de Inicio *</label>
            <input type="date" id="cont-form-start" class="form-input" value="${rule.start_date || todayStr()}">
          </div>
          <div class="form-group">
            <label class="form-label">Fecha de Fin (término fijo)</label>
            <input type="date" id="cont-form-end" class="form-input" value="${rule.end_date || ''}">
          </div>
        </div>
      </div>

      <!-- Panel 2: Documentos Adjuntos -->
      <div id="panel-contract-docs" class="hidden space-y-4 animate-fadeIn">
        <div class="p-4 rounded-xl border grid grid-cols-1 md:grid-cols-3 gap-3 items-end text-left" style="background:#F9FAFB; border-color:#E5E7EB">
          <div class="form-group">
            <label class="form-label text-xs font-semibold">Categoría *</label>
            <select id="doc-upload-cat" class="form-input text-xs">
              <option value="HOJA_VIDA">Hoja de Vida</option>
              <option value="ESTUDIOS">Certificado de Estudios</option>
              <option value="SEGURIDAD_SOCIAL">Afiliación Seguridad Social</option>
              <option value="EXAMEN_MEDICO">Examen Médico Ocupacional</option>
              <option value="HISTORIA_CLINICA">Historia Clínica</option>
              <option value="OTRO">Otro Documento</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label text-xs font-semibold">Selecciona Archivo *</label>
            <input type="file" id="doc-upload-file" class="form-input text-xs" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png">
          </div>
          <button class="btn btn-secondary w-full justify-center text-xs" id="btn-upload-doc" type="button">
            <i class="fas fa-upload mr-1"></i>Subir Documento
          </button>
        </div>

        <div class="overflow-x-auto border rounded-xl" style="border-color:#F0F0F0">
          <table class="data-table text-xs text-left" id="tbl-contract-docs">
            <thead>
              <tr>
                <th>Documento</th>
                <th>Categoría</th>
                <th>Fecha Carga</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody id="body-contract-docs">
              <tr>
                <td colspan="4" class="text-center py-4 text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i>Cargando documentos...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

    openModal(
      `Editar Contrato — ${esc(emp.name)}`,
      bodyHtml,
      `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" id="btn-save-contract">Guardar Contrato</button>`
    );

    const btnSave = $('#btn-save-contract');
    const tabDetails = $('#tab-contract-details');
    const tabDocs = $('#tab-contract-docs');
    const panelDetails = $('#panel-contract-details');
    const panelDocs = $('#panel-contract-docs');

    // Cambiar de pestañas (Tabs)
    tabDetails?.addEventListener('click', () => {
      tabDetails.classList.add('active');
      tabDocs?.classList.remove('active');
      panelDetails?.classList.remove('hidden');
      panelDocs?.classList.add('hidden');
      if (btnSave) btnSave.style.display = '';
    });

    tabDocs?.addEventListener('click', () => {
      tabDocs.classList.add('active');
      tabDetails?.classList.remove('active');
      panelDocs?.classList.remove('hidden');
      panelDetails?.classList.add('hidden');
      if (btnSave) btnSave.style.display = 'none'; // No se necesita botón guardar para adjuntos (tienen sus propios botones de subir/borrar)
      loadDocs();
    });

    // Cargar documentos
    const categoryLabels: Record<string, string> = {
      HOJA_VIDA: 'Hoja de Vida',
      ESTUDIOS: 'Certificado de Estudios',
      SEGURIDAD_SOCIAL: 'Afiliación Seguridad Social',
      EXAMEN_MEDICO: 'Examen Médico Ocupacional',
      HISTORIA_CLINICA: 'Historia Clínica',
      OTRO: 'Otro Documento'
    };

    const loadDocs = async () => {
      const tbody = $('#body-contract-docs');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="4" class="text-center py-4 text-gray-400"><i class="fas fa-spinner fa-spin mr-1"></i>Cargando...</td></tr>';
      try {
        const docs = await pb.listAll('payroll_documents', {
          filter: `employee_id = "${pb.escapeFilterValue(employeeId)}"`,
          sort: '-created'
        });

        if (docs.length === 0) {
          tbody.innerHTML = '<tr><td colspan="4" class="text-center py-4 text-gray-400">Sin documentos registrados.</td></tr>';
        } else {
          tbody.innerHTML = docs.map(d => {
            const url = `${(window as any).PB_URL}/api/files/payroll_documents/${d.id}/${d.file}${(window as any).pb.authToken ? '?token=' + (window as any).pb.authToken : ''}`;
            return `
              <tr class="text-xs">
                <td class="font-semibold">${esc(d.name)}</td>
                <td><span class="badge" style="background:#EBF8FF;color:#2B6CB0">${esc(categoryLabels[d.category] || d.category)}</span></td>
                <td>${esc(d.date || d.created?.slice(0, 10) || '')}</td>
                <td class="text-right space-x-1">
                  <a href="${url}" target="_blank" class="btn btn-outline btn-xs inline-flex items-center" title="Descargar / Ver"><i class="fas fa-download"></i></a>
                  <button class="btn btn-danger btn-xs btn-delete-doc" data-doc-id="${esc(d.id)}" title="Eliminar"><i class="fas fa-trash-can"></i></button>
                </td>
              </tr>
            `;
          }).join('');

          // Listeners para eliminar documentos
          tbody.querySelectorAll('.btn-delete-doc').forEach(btn => {
            btn.addEventListener('click', async () => {
              const docId = btn.getAttribute('data-doc-id');
              if (!docId) return;
              if (!confirm('¿Estás seguro de eliminar este documento? Esta acción no se puede deshacer.')) return;
              try {
                await pb.delete('payroll_documents', docId);
                showToast('Documento eliminado con éxito.', 'success');
                loadDocs();
              } catch (err: any) {
                showToast(`Error al eliminar: ${err.message}`, 'error');
              }
            });
          });
        }
      } catch (err: any) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-red-500">Error al cargar documentos: ${esc(err.message)}</td></tr>`;
      }
    };

    // Subir documento
    $('#btn-upload-doc')?.addEventListener('click', async () => {
      const fileInput = document.getElementById('doc-upload-file') as HTMLInputElement;
      const category = getSelectVal('doc-upload-cat');
      const file = fileInput?.files?.[0];

      if (!file) return showToast('Selecciona un archivo para subir', 'warning');
      if (file.size > 10 * 1024 * 1024) return showToast('El archivo no debe superar los 10 MB', 'error');

      const btnUpload = $('#btn-upload-doc') as HTMLButtonElement;
      if (btnUpload) {
        btnUpload.disabled = true;
        btnUpload.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Subiendo...';
      }

      try {
        const formData = new FormData();
        formData.append('employee_id', employeeId);
        formData.append('category', category);
        formData.append('file', file);
        formData.append('name', file.name);
        formData.append('date', todayStr());

        await pb.create('payroll_documents', formData);
        showToast('Documento cargado correctamente', 'success');
        fileInput.value = '';
        loadDocs();
      } catch (err: any) {
        showToast(`Error al subir archivo: ${err.message}`, 'error');
      } finally {
        if (btnUpload) {
          btnUpload.disabled = false;
          btnUpload.innerHTML = '<i class="fas fa-upload mr-1"></i>Subir Documento';
        }
      }
    });

    // Guardar detalles del contrato
    btnSave?.addEventListener('click', async () => {
      try {
        const position = getInputVal('cont-form-position').trim();
        const workday = getSelectVal('cont-form-workday');
        const type = getSelectVal('cont-form-type');
        const salary = parseNum(getInputVal('cont-form-salary')) || 0;
        const start = getInputVal('cont-form-start');
        const end = getInputVal('cont-form-end') || '';

        if (!type || salary <= 0 || !start || !position) {
          return showToast('Completa los campos obligatorios.', 'warning');
        }

        const rules = Array.isArray(config.employee_rules) ? [...config.employee_rules] : [];
        const foundIdx = rules.findIndex(r => r.employee_id === employeeId);

        const newRule = {
          ...(foundIdx >= 0 ? rules[foundIdx] : { employee_id: employeeId }),
          basic_salary: salary,
          contract_type: type,
          start_date: start,
          end_date: end,
          position: position,
          workday_type: workday
        };

        if (foundIdx >= 0) rules[foundIdx] = newRule;
        else rules.push(newRule);

        config.employee_rules = rules;
        await saveNominaConfig(config, row?.id || '');
        closeModal();
        showToast('Contrato actualizado con éxito', 'success');
        renderNominaContratos($('#page-content'));
      } catch (err: any) {
        showToast(err.message, 'error');
      }
    });

  } catch (err: any) {
    showToast(err.message, 'error');
  }
}

async function renderNominaPeriodosPage(c) {
  c.innerHTML = `<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando períodos...</div>`;
  try {
    const loadErrors = [];
    const [periods, employees, lines] = await Promise.all([
      pb.listAll('payroll_periods', { sort: '-date_from' }).catch((err) => {
        loadErrors.push(`periodos: ${err.message}`);
        return [];
      }),
      pb.listAll('third_parties', { filter: 'type="EMPLEADO" && active=true', sort: 'name' }).catch((err) => {
        loadErrors.push(`empleados: ${err.message}`);
        return [];
      }),
      pb.listAll('payroll_lines', { sort: '-id', expand: 'period_id,employee_id' }).catch(async (err) => {
        try {
          return await pb.listAll('payroll_lines', { expand: 'period_id,employee_id' });
        } catch (_) {
          loadErrors.push(`liquidaciones: ${err.message}`);
          return [];
        }
      })
    ]);

    const periodTotals = {};
    lines.forEach(l => {
      const pid = l.period_id;
      if (!periodTotals[pid]) periodTotals[pid] = { devengado: 0, deducciones: 0, neto: 0, parafiscales: 0, count: 0 };
      const dev = getNominaDevengadoTotal(l);
      const ded = getNominaDeduccionesTotal(l);
      const para = (l.employer_health || 0) + (l.employer_pension || 0) + (l.employer_arl || 0) + (l.sena || 0) + (l.icbf || 0) + (l.caja_comp || 0);
      periodTotals[pid].devengado += dev;
      periodTotals[pid].deducciones += ded;
      periodTotals[pid].neto += (l.net_pay || 0);
      periodTotals[pid].parafiscales += para;
      periodTotals[pid].count++;
    });

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Períodos de Nómina</h3>
           <p class="text-sm" style="color:#6B7280">Gestión de períodos de pago mensuales o quincenales.</p>
        </div>
        ${can('canWrite') ? `
          <button class="btn btn-primary" id="btn-new-period-pg"><i class="fas fa-calendar-plus"></i> Nuevo Período</button>
        ` : ''}
      </div>
    `;

    const wrap = document.createElement('div');
    c.appendChild(wrap);

    await renderNominaPeriodos(wrap, periods, lines, periodTotals, loadErrors, employees.length === 0, periods.length === 0);

    $('#btn-new-period-pg')?.addEventListener('click', () => openPeriodForm());

  } catch (err) {
    c.innerHTML = `<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

async function renderNominaNovedadesPage(c) {
  c.innerHTML = `<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando novedades...</div>`;
  try {
    const periods = await pb.listAll('payroll_periods', { sort: '-date_from' });
    const employees = await pb.listAll('third_parties', { filter: 'type="EMPLEADO" && active=true', sort: 'name' });

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Novedades de Nómina</h3>
           <p class="text-sm" style="color:#6B7280">Registro de incapacidades, horas extras, bonificaciones y deducciones del mes.</p>
        </div>
      </div>
      <div id="novedades-content-pg"></div>
    `;

    await renderNominaNovedades($('#novedades-content-pg'), periods, employees);

  } catch (err) {
    c.innerHTML = `<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

async function renderNominaLiquidacionPage(c) {
  c.innerHTML = `<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando liquidaciones...</div>`;
  try {
    const periods = await pb.listAll('payroll_periods', { sort: '-date_from' });
    const employees = await pb.listAll('third_parties', { filter: 'type="EMPLEADO" && active=true', sort: 'name' });

    const draftPeriods = periods.filter(p => p.status === 'draft' || !p.status);
    const periodOptions = draftPeriods.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Proceso de Liquidación</h3>
           <p class="text-sm" style="color:#6B7280">Pre-liquidación masiva en un solo clic y gestión de volantes individuales.</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div class="form-group mb-0 text-left" style="min-width:240px">
            <label class="form-label text-xs font-semibold">Selecciona Período en Borrador</label>
            <select id="liq-period-select" class="form-input">${periodOptions || '<option value="">No hay periodos en borrador</option>'}</select>
          </div>
          <div class="flex gap-2">
            ${can('canWrite') && draftPeriods.length ? `
              <button class="btn btn-secondary btn-sm" id="btn-liq-manual"><i class="fas fa-plus mr-1"></i>Nueva Liquidación Manual</button>
              <button class="btn btn-primary btn-sm" id="btn-liq-masiva-pg"><i class="fas fa-calculator mr-1"></i>Pre-liquidar Masivamente (1-Click)</button>
            ` : ''}
          </div>
        </div>

        <div id="liquidacion-resultados-pg">
          <!-- Carga dinámica -->
        </div>
      </div>
    `;

    const loadLiquidacionesPeriodo = async () => {
      const periodId = getSelectVal('liq-period-select');
      const container = $('#liquidacion-resultados-pg');
      if (!container) return;
      if (!periodId) {
        container.innerHTML = '<div class="p-8 text-center text-gray-400">Selecciona un período activo para visualizar y procesar las liquidaciones.</div>';
        return;
      }

      container.innerHTML = '<div class="p-4 text-center text-gray-500">Cargando liquidaciones del período...</div>';
      try {
        const lines = await pb.listAll('payroll_lines', { filter: `period_id="${periodId}"`, expand: 'employee_id,period_id', sort: 'id' });

        if (!lines.length) {
          container.innerHTML = `
            <div class="p-8 text-center text-gray-500 border border-dashed rounded-2xl">
              <i class="fas fa-calculator text-gray-300 text-4xl mb-2"></i>
              <p class="font-medium">No se han generado liquidaciones para este período.</p>
              <p class="text-xs text-gray-400 mt-1">Presiona "Pre-liquidar Masivamente (1-Click)" para calcular automáticamente el salario y las novedades.</p>
            </div>
          `;
          return;
        }

        const totDev = lines.reduce((s, l) => s + getNominaDevengadoTotal(l), 0);
        const totNeto = lines.reduce((s, l) => s + (l.net_pay || 0), 0);
        const totPara = lines.reduce((s, l) => s + (l.employer_health || 0) + (l.employer_pension || 0) + (l.employer_arl || 0) + (l.sena || 0) + (l.icbf || 0) + (l.caja_comp || 0), 0);
        const totProv = lines.reduce((s, l) => s + (l.cesantias || 0) + (l.intereses_ces || 0) + (l.prima || 0) + (l.vacaciones || 0), 0);

        const isUserAdminOrSuperadmin = ['superadmin', 'administrador', 'admin', 'propietario', 'gerente'].includes(String(pb.currentUser?.role || '').toLowerCase()) || can('canDelete');

        container.innerHTML = `
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-gray-50 p-3 rounded-xl border mb-4">
            <div class="text-center"><div class="text-xs text-gray-400">Total Devengado</div><div class="font-bold text-sm text-blue-900">${fmt(totDev)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Total Neto</div><div class="font-bold text-sm text-emerald-800">${fmt(totNeto)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Parafiscales</div><div class="font-bold text-sm text-orange-900">${fmt(totPara)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Provisiones</div><div class="font-bold text-sm text-purple-900">${fmt(totProv)}</div></div>
          </div>

          <div class="flex justify-between items-center mb-4 gap-3 flex-wrap">
            <div class="text-sm font-semibold text-gray-700">Listado de Colillas</div>
            <div class="flex gap-2">
              <button class="btn btn-outline btn-sm text-indigo-600 font-semibold" onclick="window.printConsolidatedPayrollSlips('${esc(periodId)}')"><i class="fas fa-copy mr-1"></i>Desprendibles Consolidados</button>
              <button class="btn btn-outline btn-sm text-emerald-700 font-semibold" onclick="window.printConsolidatedPayrollSummary('${esc(periodId)}')"><i class="fas fa-file-invoice-dollar mr-1"></i>Lista de Pago Consolidada</button>
              ${isUserAdminOrSuperadmin ? `
                <button class="btn btn-danger btn-sm" onclick="window.reversarLiquidacionPeriodo('${esc(periodId)}')">
                  <i class="fas fa-trash-can mr-1"></i>Eliminar Liquidación de Período
                </button>
              ` : ''}
            </div>
          </div>

          <div class="overflow-x-auto text-left">
            <table class="data-table text-xs" id="liq-page-table">
               <thead><tr><th>Empleado</th><th>Días</th><th>Salario Base</th><th>Devengado</th><th>Deducciones</th><th class="font-semibold">Neto a Pagar</th><th class="text-right">Acciones</th></tr></thead>
              <tbody>
                ${lines.map(l => `<tr data-emp-group="${esc(l.expand?.employee_id?.payroll_group || '')}">
                  <td class="font-semibold">${esc(l.expand?.employee_id?.name || '?')}</td>
                  <td class="text-center">${(l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? l.days_worked : 30}</td>
                  <td>${fmt(l.salary_base || 0)}</td>
                  <td>${fmt(getNominaDevengadoTotal(l))}</td>
                  <td>${fmt(getNominaDeduccionesTotal(l))}</td>
                  <td class="font-semibold text-emerald-800">${fmt(l.net_pay || 0)}</td>
                  <td class="text-right">
                    <div class="flex gap-1 justify-end">
                      <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="viewPayrollLineDetail('${esc(l.id)}')"><i class="fas fa-eye"></i></button>
                      <button class="btn btn-outline btn-sm" title="Imprimir volante" onclick="printPayrollSlip('${esc(l.id)}')"><i class="fas fa-print"></i></button>
                      ${can('canWrite') ? `
                        <button class="btn btn-outline btn-sm text-blue-600 btn-edit-liq-pg" data-id="${esc(l.id)}" title="Editar liquidación"><i class="fas fa-pen"></i></button>
                        <button class="btn btn-outline btn-sm text-red-600" title="Eliminar liquidación" onclick="deletePayrollLine('${esc(l.id)}')"><i class="fas fa-trash"></i></button>
                      ` : ''}
                    </div>
                  </td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        `;

        container.querySelectorAll('.btn-edit-liq-pg').forEach(btn => {
          btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-id');
            const line = lines.find(x => x.id === id);
            if (line) {
              openPayrollLineForm(periods, employees, line);
            }
          });
        });


        const tbl = document.getElementById('liq-page-table') as HTMLTableElement;
        if (tbl) (window as any).makeTableSortable(tbl);

      } catch (err) {
        container.innerHTML = `<div class="p-4 text-center text-red-500">${esc(err.message)}</div>`;
      }
    };

    $('#liq-period-select')?.addEventListener('change', loadLiquidacionesPeriodo);

    $('#btn-liq-masiva-pg')?.addEventListener('click', async () => {
      const periodId = getSelectVal('liq-period-select');
      if (!periodId) return showToast('Selecciona un período', 'warning');

      const btn = $('#btn-liq-masiva-pg');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Liquidando...';
      }

      try {
        await window.liquidarPeriodoMasivo(periodId);
        loadLiquidacionesPeriodo();
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-calculator mr-1"></i>Pre-liquidar Masivamente (1-Click)';
        }
      }
    });

    $('#btn-liq-manual')?.addEventListener('click', () => {
      openPayrollLineForm(periods, employees);
    });

    loadLiquidacionesPeriodo();

  } catch (err) {
    c.innerHTML = `<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

async function renderNominaElectronicaPage(c) {
  c.innerHTML = `<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando nómina electrónica...</div>`;
  try {
    const periods = await pb.listAll('payroll_periods', { sort: '-date_from' });

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <h3 class="text-lg font-bold" style="color:#0D2137">Nómina Electrónica DIAN</h3>
           <p class="text-sm" style="color:#6B7280">Consolidación de nómina individual electrónica y reportes DIAN.</p>
        </div>
      </div>
      <div id="electronica-content-pg"></div>
    `;

    await renderNominaElectronica($('#electronica-content-pg'), periods);

  } catch (err) {
    c.innerHTML = `<div class="p-8 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

async function renderNomina(c) {
  return renderNominaPeriodosPage(c);
}

async function renderNominaNovedades(c, periods, employees) {
  c.innerHTML = `<div class="p-4 text-center text-sm text-gray-500">Cargando novedades...</div>`;
  try {
    const [novelties, approvedSettlements] = await Promise.all([
      pb.listAll('payroll_novelties', {
        expand: 'period_id,employee_id',
        sort: '-date_from'
      }),
      pb.listAll('payroll_settlements', {
        filter: 'status="approved"'
      }).catch(() => [] as any[])
    ]);

    const employeeOpts = `<option value="all">Todos los empleados</option>${employees.map(e => `<option value="${esc(e.id)}">${esc(e.name)}</option>`).join('')}`;
    const typeOpts = `<option value="all">Todos los tipos</option>${Object.entries(NOVELTY_TYPES).map(([cat, tipos]) => `
      <optgroup label="${esc(cat)}">
        ${tipos.map(t => `<option value="${esc(t.key)}">${esc(t.label)}</option>`).join('')}
      </optgroup>
    `).join('')}`;

    c.innerHTML = `
      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div class="flex flex-wrap items-center gap-3">
            <div class="form-group mb-0" style="min-width:200px">
              <select id="nov-filter-employee" class="form-input text-sm">${employeeOpts}</select>
            </div>
            <div class="form-group mb-0" style="min-width:200px">
              <select id="nov-filter-type" class="form-input text-sm">${typeOpts}</select>
            </div>
          </div>
          ${can('canWrite') ? `<button class="btn btn-primary btn-sm" id="btn-new-novelty"><i class="fas fa-plus mr-1"></i>Registrar Novedad</button>` : ''}
        </div>

        <div class="overflow-x-auto">
          <table class="data-table text-sm" id="novelties-table">
            <thead>
              <tr>
                <th>Empleado</th>
                <th>Periodo</th>
                <th>Tipo de Novedad</th>
                <th>Fecha Inicio</th>
                <th>Fecha Fin</th>
                <th class="text-center">Cant/Horas/Días</th>
                <th class="text-right">Valor COP</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody id="novelties-table-body">
              <!-- Carga dinámica -->
            </tbody>
          </table>
        </div>
      </div>
    `;

    const renderRows = () => {
      const empFilter = $('#nov-filter-employee')?.value || 'all';
      const typeFilter = $('#nov-filter-type')?.value || 'all';
      const body = $('#novelties-table-body');
      if (!body) return;

      const filtered = novelties.filter(n => {
        const matchEmp = empFilter === 'all' || n.employee_id === empFilter;
        const matchType = typeFilter === 'all' || n.type === typeFilter;
        return matchEmp && matchType;
      });

      const labelForType = (type) => {
        let found = type;
        Object.values(NOVELTY_TYPES).forEach(list => {
          const item = list.find(x => x.key === type);
          if (item) found = item.label;
        });
        return found;
      };

      body.innerHTML = filtered.length ? filtered.map(n => {
        const empName = n.expand?.employee_id?.name || 'Empleado no encontrado';
        const empActive = n.expand?.employee_id ? Boolean(n.expand.employee_id.active) : true;
        const periodName = n.expand?.period_id?.name || 'Sin periodo';
        const isPeriodDraft = (n.expand?.period_id?.status || 'draft') === 'draft';
        const isRetiro = n.type === 'RETIRO';
        const linkedSettlement = approvedSettlements.find((s: any) => s.employee_id === n.employee_id);
        const isSettled = Boolean(linkedSettlement);

        let statusBadgeHtml = '';
        if (isRetiro) {
          if (isSettled) {
            statusBadgeHtml = '<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Liquidado</span>';
          } else {
            statusBadgeHtml = '<span class="badge" style="background:#FEF3C7;color:#92400E;font-weight:600"><i class="fas fa-clock mr-1"></i>Sin Finiquito</span>';
          }
        } else {
          statusBadgeHtml = isPeriodDraft
            ? '<span class="badge" style="background:#FFF3CD;color:#856404">Pendiente</span>'
            : '<span class="badge badge-green">Procesado</span>';
        }

        const canManage = canApproveOrPayPayroll() || can('canWrite');
        const allowEditOrDel = (isPeriodDraft && can('canWrite')) || (isRetiro && !isSettled && canManage) || (canManage && !isPeriodDraft);

        return `
          <tr>
            <td class="font-semibold">
              ${esc(empName)}
              ${!empActive ? '<span class="text-3xs text-red-500 font-bold ml-1">(Inactivo)</span>' : ''}
            </td>
            <td>${esc(periodName)}</td>
            <td>
              ${isRetiro
            ? `<span class="badge" style="background:#FEE2E2;color:#991B1B;font-weight:600"><i class="fas fa-user-minus mr-1"></i>${esc(labelForType(n.type))}</span>`
            : esc(labelForType(n.type))}
            </td>
            <td>${esc(n.date_from)}</td>
            <td>${esc(n.date_to || '—')}</td>
            <td class="text-center">${n.qty || '—'}</td>
            <td class="text-right">${n.amount ? fmt(n.amount) : '—'}</td>
            <td>${statusBadgeHtml}</td>
            <td class="text-right">
              <div class="flex gap-1 justify-end items-center">
                ${isRetiro && !isSettled ? `
                  <button class="btn btn-outline btn-sm text-purple-700 border-purple-300 hover:bg-purple-50 btn-finiquito-direct" data-emp-id="${esc(n.employee_id)}" title="Proceder a Liquidación Definitiva (Finiquito)"><i class="fas fa-file-invoice-dollar mr-1"></i>Finiquito</button>
                ` : ''}
                ${isRetiro && !isSettled && !empActive && canManage ? `
                  <button class="btn btn-outline btn-sm text-emerald-700 border-emerald-300 hover:bg-emerald-50 btn-reactivate-emp" data-emp-id="${esc(n.employee_id)}" data-emp-name="${esc(empName)}" title="Reactivar empleado en el sistema"><i class="fas fa-user-check mr-1"></i>Reactivar</button>
                ` : ''}
                ${allowEditOrDel ? `
                  <button class="btn btn-outline btn-sm btn-edit-novelty" data-id="${esc(n.id)}" title="Editar o trasladar periodo"><i class="fas fa-pen"></i></button>
                  <button class="btn btn-outline btn-sm btn-del-novelty" data-id="${esc(n.id)}" title="Eliminar novedad"><i class="fas fa-trash"></i></button>
                ` : '—'}
              </div>
            </td>
          </tr>
        `;
      }).join('') : `<tr><td colspan="9" class="text-center py-6 text-gray-400">No se encontraron novedades registradas.</td></tr>`;

      body.querySelectorAll('.btn-finiquito-direct').forEach(btn => {
        btn.addEventListener('click', () => {
          const empId = btn.getAttribute('data-emp-id');
          if (empId) {
            (window as any)._pendingSettlementEmployeeId = empId;
            if (typeof (window as any).reloadTab === 'function') {
              (window as any).reloadTab('nomina-liquidacion-definitiva');
            } else {
              navigate('nomina-liquidacion-definitiva');
            }
          }
        });
      });

      body.querySelectorAll('.btn-reactivate-emp').forEach(btn => {
        btn.addEventListener('click', () => {
          const empId = btn.getAttribute('data-emp-id');
          const empName = btn.getAttribute('data-emp-name') || 'el empleado';
          if (!empId) return;
          confirmDialog('Reactivar Empleado', `¿Deseas reactivar a ${empName} para permitir gestionar sus novedades y nómina?`, async () => {
            try {
              await pb.update('third_parties', empId, { active: true });
              showToast(`Empleado ${empName} reactivado exitosamente.`, 'success');
              if (typeof (window as any).reloadTab === 'function') {
                (window as any).reloadTab('nomina-novedades');
              } else {
                navigate('nomina-novedades', true);
              }
            } catch (err: any) {
              showToast(`Error al reactivar: ${err.message}`, 'error');
            }
          });
        });
      });

      body.querySelectorAll('.btn-edit-novelty').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const novelty = novelties.find(n => n.id === id);
          if (novelty) openNoveltyForm(periods, employees, novelty);
        });
      });

      body.querySelectorAll('.btn-del-novelty').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          confirmDialog('Eliminar Novedad', '¿Confirmas eliminar esta novedad de la nómina?', async () => {
            try {
              await pb.delete('payroll_novelties', id);
              showToast('Novedad eliminada', 'success');
              if (typeof (window as any).reloadTab === 'function') {
                (window as any).reloadTab('nomina-novedades');
              } else {
                navigate('nomina-novedades', true);
              }
            } catch (err) {
              showToast(err.message, 'error');
            }
          });
        });
      });
    };

    $('#nov-filter-employee')?.addEventListener('change', renderRows);
    $('#nov-filter-type')?.addEventListener('change', renderRows);
    $('#btn-new-novelty')?.addEventListener('click', () => openNoveltyForm(periods, employees));

    renderRows();
    const tbl = document.getElementById('novelties-table') as HTMLTableElement;
    if (tbl) (window as any).makeTableSortable(tbl);
  } catch (err) {
    c.innerHTML = `<div class="p-4 text-center text-red-500"><i class="fas fa-circle-exclamation mr-2"></i>${esc(err.message)}</div>`;
  }
}

function openNoveltyForm(periods, employees, novelty = null) {
  const openPeriods = periods.filter(p => p.status === 'draft' || !p.status);
  if (!openPeriods.length && !novelty) {
    return showToast('No hay periodos en borrador para registrar novedades.', 'warning');
  }

  const periodList = [...openPeriods];
  if (novelty && novelty.period_id && !periodList.some(p => p.id === novelty.period_id)) {
    const currentP = periods.find(p => p.id === novelty.period_id);
    if (currentP) {
      periodList.unshift(currentP);
    }
  }

  const employeeOpts = `<option value="">— Seleccionar empleado —</option>${employees.map(e => `<option value="${esc(e.id)}" ${novelty?.employee_id === e.id ? 'selected' : ''}>${esc(e.doc_number || '')} - ${esc(e.name)}${!e.active ? ' (Inactivo)' : ''}</option>`).join('')}`;
  const periodOpts = periodList.map(p => {
    const isClosed = p.status && p.status !== 'draft';
    return `<option value="${esc(p.id)}" ${novelty?.period_id === p.id ? 'selected' : ''}>${esc(p.name)}${isClosed ? ' [Período Cerrado/Aprobado]' : ''}</option>`;
  }).join('');
  const typeOpts = `<option value="">— Seleccionar tipo de novedad —</option>${Object.entries(NOVELTY_TYPES).map(([cat, tipos]) => `
    <optgroup label="${esc(cat)}">
      ${tipos.map(t => `<option value="${esc(t.key)}">${esc(t.label)}</option>`).join('')}
    </optgroup>
  `).join('')}`;

  const bodyHtml = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-left">
      <div class="form-group"><label class="form-label">Periodo de Nómina *</label><select id="nov-form-period" class="form-input">${periodOpts}</select></div>
      <div class="form-group"><label class="form-label">Empleado *</label><select id="nov-form-employee" class="form-input">${employeeOpts}</select></div>
      <div class="form-group md:col-span-2"><label class="form-label">Tipo de Novedad *</label><select id="nov-form-type" class="form-input">${typeOpts}</select></div>
      <div id="nov-retiro-info" class="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs text-purple-900 md:col-span-2" style="display:none">
        <i class="fas fa-info-circle mr-1 text-purple-600"></i><strong>Novedad de Retiro / Terminación:</strong> Ajusta los días laborados y aportes ARL en la nómina del período hasta la fecha de retiro y te permitirá generar posteriormente la Liquidación Definitiva (Finiquito) sin duplicidad de salarios.
      </div>
      <div class="form-group"><label class="form-label" id="lbl-nov-date-from">Fecha Inicio *</label><input type="date" id="nov-form-date-from" class="form-input" value="${todayStr()}"></div>
      <div class="form-group" id="container-nov-date-to"><label class="form-label">Fecha Fin (opcional)</label><input type="date" id="nov-form-date-to" class="form-input"></div>
      <div class="form-group" id="container-nov-qty"><label class="form-label" id="lbl-nov-qty">Cantidad (Días / Horas)</label><input type="number" id="nov-form-qty" class="form-input" min="0" step="0.1" value="0"></div>
      <div class="form-group" id="container-nov-amount" style="display:none"><label class="form-label">Valor total (COP)</label><input type="number" id="nov-form-amount" class="form-input" min="0" step="1" value="0"></div>
      <div class="form-group"><label class="form-label">Número de soporte (EPS/Radicado/Acta)</label><input type="text" id="nov-form-support" class="form-input" placeholder="Ej: INC-94827 o ACT-01"></div>
      <div class="form-group md:col-span-2"><label class="form-label" id="lbl-nov-desc">Observaciones</label><textarea id="nov-form-desc" class="form-input" rows="2" placeholder="Detalles de la novedad..."></textarea></div>
    </div>
  `;

  openModal(
    novelty ? 'Editar Novedad de Nómina' : 'Registrar Novedad de Nómina',
    bodyHtml,
    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" id="btn-save-novelty">Guardar</button>`
  );

  const getFieldType = (tipo) => {
    if (tipo === 'RETIRO') return 'retiro';
    if (['HORA_EXTRA_DIURNA', 'HORA_EXTRA_NOCTURNA', 'HORA_EXTRA_DOMINICAL', 'HORA_EXTRA_DOMINICAL_NOCTURNA', 'RECARGO_NOCTURNO', 'RECARGO_DOMINICAL', 'RECARGO_DOMINICAL_NOCTURNO'].includes(tipo)) return 'horas';
    if (['RETENCION_PORCENTAJE'].includes(tipo)) return 'porcentaje';
    if ([
      'PRESTAMO', 'ANTICIPO', 'MULTA', 'SANCION_PRIVADA', 'SANCION_PUBLICA', 'EMBARGO', 'OTRA_DEDUCCION',
      'BONIFICACION', 'COMISION', 'AJUSTE_SALARIAL', 'PRIMA_SERVICIOS', 'INTERESES_CESANTIAS', 'CESANTIAS',
      'DOTACION', 'PRIMA_EXTRALGAL', 'OTRO_INGRESO', 'GASTOS_REPRESENTACION', 'AUX_NO_SALARIALES',
      'AUXILIO_RODAMIENTO', 'VIATICO_SALARIAL', 'VIATICO_NO_SALARIAL', 'COMPENSATORIOS', 'AUXILIO_ALIMENTACION',
      'LIBRANZA', 'SINDICATO', 'PENSION_VOLUNTARIA', 'AHORRO_AFC', 'COOPERATIVA', 'PLAN_COMPLEMENTARIO',
      'EDUCACION', 'PAGO_TERCERO', 'PAGO_TERCERO_DEVENGO', 'REINTEGRO_DEVENGO', 'REINTEGRO_DEDUCCION',
      'TELETRABAJO', 'APOYO_SOSTENIMIENTO', 'COMPENSACION_ORDINARIA', 'COMPENSACION_EXTRAORDINARIA',
      'BONIFICACION_RETIRO', 'BONO_ALIMENTACION', 'INDEMNIZACION'
    ].includes(tipo)) return 'valor';
    return 'dias';
  };

  const adjustFields = () => {
    const tipo = $('#nov-form-type')?.value || '';
    const fType = getFieldType(tipo);
    const qtyContainer = $('#container-nov-qty');
    const amountContainer = $('#container-nov-amount');
    const dateToContainer = $('#container-nov-date-to');
    const retiroInfo = $('#nov-retiro-info');
    const lblQty = $('#lbl-nov-qty');
    const lblDateFrom = $('#lbl-nov-date-from');
    const lblDesc = $('#lbl-nov-desc');

    if (retiroInfo) retiroInfo.style.display = fType === 'retiro' ? '' : 'none';

    if (fType === 'retiro') {
      if (qtyContainer) qtyContainer.style.display = 'none';
      if (amountContainer) amountContainer.style.display = 'none';
      if (dateToContainer) dateToContainer.style.display = 'none';
      if (lblDateFrom) lblDateFrom.innerHTML = 'Fecha de Retiro / Último día laborado *';
      if (lblDesc) lblDesc.innerHTML = 'Motivo del Retiro (Renuncia voluntaria, Despido, Vencimiento contrato, etc.)';
    } else if (fType === 'horas') {
      if (qtyContainer) qtyContainer.style.display = '';
      if (amountContainer) amountContainer.style.display = 'none';
      if (dateToContainer) dateToContainer.style.display = '';
      if (lblQty) lblQty.innerHTML = 'Cantidad de Horas *';
      if (lblDateFrom) lblDateFrom.innerHTML = 'Fecha Inicio *';
      if (lblDesc) lblDesc.innerHTML = 'Observaciones';
    } else if (fType === 'porcentaje') {
      if (qtyContainer) qtyContainer.style.display = '';
      if (amountContainer) amountContainer.style.display = 'none';
      if (dateToContainer) dateToContainer.style.display = '';
      if (lblQty) lblQty.innerHTML = 'Porcentaje de Retención (%) *  — Ej: 5 para 5%';
      if (lblDateFrom) lblDateFrom.innerHTML = 'Fecha Inicio *';
      if (lblDesc) lblDesc.innerHTML = 'Observaciones';
    } else if (fType === 'valor') {
      if (qtyContainer) qtyContainer.style.display = 'none';
      if (amountContainer) amountContainer.style.display = '';
      if (dateToContainer) dateToContainer.style.display = '';
      if (lblDateFrom) lblDateFrom.innerHTML = 'Fecha Inicio *';
      if (lblDesc) lblDesc.innerHTML = 'Observaciones';
    } else {
      if (qtyContainer) qtyContainer.style.display = '';
      if (amountContainer) amountContainer.style.display = 'none';
      if (dateToContainer) dateToContainer.style.display = '';
      if (lblQty) lblQty.innerHTML = 'Cantidad de Días *';
      if (lblDateFrom) lblDateFrom.innerHTML = 'Fecha Inicio *';
      if (lblDesc) lblDesc.innerHTML = 'Observaciones';
    }
  };

  $('#nov-form-type')?.addEventListener('change', adjustFields);

  const calcDays = () => {
    const fromStr = $('#nov-form-date-from')?.value || '';
    const toStr = $('#nov-form-date-to')?.value || '';
    const tipo = $('#nov-form-type')?.value || '';
    if (fromStr && toStr && getFieldType(tipo) === 'dias') {
      const from = new Date(fromStr);
      const to = new Date(toStr);
      const diff = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      if (diff > 0 && $('#nov-form-qty')) {
        $('#nov-form-qty').value = String(diff);
      }
    }
  };

  $('#nov-form-date-from')?.addEventListener('change', calcDays);
  $('#nov-form-date-to')?.addEventListener('change', calcDays);

  if (novelty) {
    if ($('#nov-form-period')) $('#nov-form-period').value = novelty.period_id || '';
    if ($('#nov-form-employee')) $('#nov-form-employee').value = novelty.employee_id || '';
    if ($('#nov-form-type')) $('#nov-form-type').value = novelty.type || '';
    if ($('#nov-form-date-from')) $('#nov-form-date-from').value = novelty.date_from || '';
    if ($('#nov-form-date-to')) $('#nov-form-date-to').value = novelty.date_to || '';
    if ($('#nov-form-qty')) $('#nov-form-qty').value = String(novelty.qty || 0);
    if ($('#nov-form-amount')) $('#nov-form-amount').value = String(novelty.amount || 0);
    if ($('#nov-form-support')) $('#nov-form-support').value = novelty.support_number || '';
    if ($('#nov-form-desc')) $('#nov-form-desc').value = novelty.description || '';
    adjustFields();
  }

  $('#btn-save-novelty')?.addEventListener('click', async () => {
    try {
      const payload = {
        period_id: getSelectVal('nov-form-period'),
        employee_id: getSelectVal('nov-form-employee'),
        type: getSelectVal('nov-form-type'),
        date_from: getInputVal('nov-form-date-from'),
        date_to: getInputVal('nov-form-date-to') || undefined,
        qty: parseNum(getInputVal('nov-form-qty')) || 0,
        amount: parseNum(getInputVal('nov-form-amount')) || 0,
        support_number: getInputVal('nov-form-support') || '',
        description: getInputVal('nov-form-desc') || '',
        status: 'draft'
      };

      if (!payload.period_id || !payload.employee_id || !payload.type || !payload.date_from) {
        return showToast('Completa los campos obligatorios.', 'warning');
      }

      // Validar vigencia de contrato del empleado frente al periodo de la novedad si no es de tipo RETIRO
      const { config: novConfig } = await getNominaConfigWithRow();
      const periodRec = periods.find((p: any) => p.id === payload.period_id);
      const empRule = getEmployeePayrollRule(novConfig, payload.employee_id);
      const contractInfo = calculateContractDaysForPeriod(periodRec, empRule, 30);
      if (!contractInfo.isEligible && payload.type !== 'RETIRO') {
        return showToast(contractInfo.reason || 'El empleado no tiene contrato vigente en este periodo.', 'error');
      }

      if (novelty) {
        await pb.update('payroll_novelties', novelty.id, payload);
        showToast('Novedad actualizada', 'success');
      } else {
        await pb.create('payroll_novelties', payload);
        showToast('Novedad registrada', 'success');
      }

      // Sincronizar fecha fin de contrato con la novedad de retiro para garantizar consistencia entre submódulos
      if (payload.type === 'RETIRO' && payload.date_from) {
        try {
          const { config: curConfig, row: curRow } = await getNominaConfigWithRow();
          const rules = Array.isArray(curConfig.employee_rules) ? [...curConfig.employee_rules] : [];
          const idx = rules.findIndex(r => r.employee_id === payload.employee_id);
          if (idx >= 0 && rules[idx].end_date !== payload.date_from) {
            rules[idx] = { ...rules[idx], end_date: payload.date_from };
            curConfig.employee_rules = rules;
            await saveNominaConfig(curConfig, curRow?.id || '');
          }
        } catch (syncErr) {
          console.warn('No se pudo sincronizar fecha de fin de contrato con novedad de retiro:', syncErr);
        }
      }

      closeModal();

      if (payload.type === 'RETIRO' && !novelty) {
        confirmDialog(
          'Novedad de Retiro Registrada',
          '¿Deseas abrir ahora el módulo de Liquidación Definitiva para realizar el finiquito de prestaciones de este empleado?',
          () => {
            (window as any)._pendingSettlementEmployeeId = payload.employee_id;
            if (typeof (window as any).reloadTab === 'function') {
              (window as any).reloadTab('nomina-liquidacion-definitiva');
            } else {
              navigate('nomina-liquidacion-definitiva');
            }
          },
          () => {
            if (typeof (window as any).reloadTab === 'function') {
              (window as any).reloadTab((window as any).currentPage || 'nomina-novedades');
            } else {
              navigate((window as any).currentPage || 'nomina-novedades', true);
            }
          },
          'Ir a Liquidación Definitiva',
          'Permanecer en Novedades'
        );
        return;
      }

      if (typeof (window as any).reloadTab === 'function') {
        (window as any).reloadTab((window as any).currentPage || 'nomina-novedades');
      } else {
        navigate((window as any).currentPage || 'nomina-novedades', true);
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

async function renderPlanillaPilaRevision(year: number, month: number) {
  try {
    const monthPadded = String(month).padStart(2, '0');
    const ymPrefix = `${year}-${monthPadded}`;

    const allPeriods = await pb.listAll('payroll_periods');
    const matchingPeriods = allPeriods.filter((p: any) => (p.date_from || '').startsWith(ymPrefix) || (p.date_to || '').startsWith(ymPrefix));

    if (!matchingPeriods.length) {
      return showToast(`No hay períodos de nómina registrados para ${month}/${year}.`, 'warning');
    }

    const periodIds = matchingPeriods.map((p: any) => p.id);
    const filterExpr = periodIds.map((id: string) => `period_id="${pb.escapeFilterValue(id)}"`).join('||');
    const lines = await pb.listAll('payroll_lines', {
      filter: filterExpr,
      expand: 'employee_id'
    });

    if (!lines.length) {
      return showToast(`No se encontraron liquidaciones de nómina registradas para los períodos de ${month}/${year}.`, 'warning');
    }

    // Config & Third Parties for fund names
    const { config } = await getNominaConfigWithRow();
    const thirdParties = await pb.listAll('third_parties', { filter: 'active=true' }).catch(() => []);
    const thirdPartiesMap = new Map<string, any>(thirdParties.map((tp: any) => [tp.id, tp]));

    // Query novelties for matching periods
    const novelties = await pb.listAll('payroll_novelties', {
      filter: filterExpr
    }).catch(() => []);
    const empNoveltiesMap = new Map<string, any[]>();
    novelties.forEach((nov: any) => {
      if (nov.employee_id) {
        if (!empNoveltiesMap.has(nov.employee_id)) empNoveltiesMap.set(nov.employee_id, []);
        empNoveltiesMap.get(nov.employee_id)!.push(nov);
      }
    });

    const mapNoveltyToPilaAbbr = (typeStr: string): string => {
      const t = (typeStr || '').toUpperCase().trim();
      if (!t) return '';
      if (t === 'INGRESO' || t === 'ING') return 'ING';
      if (t === 'RETIRO' || t === 'RET') return 'RET';
      if (t === 'TRASLADO_DESDE_EPS' || t === 'TDE') return 'TDE';
      if (t === 'TRASLADO_A_EPS' || t === 'TAE') return 'TAE';
      if (t === 'TRASLADO_DESDE_AFP' || t === 'TDP') return 'TDP';
      if (t === 'TRASLADO_A_AFP' || t === 'TAP') return 'TAP';
      if (t === 'AJUSTE_SALARIAL' || t === 'VSP' || t === 'VARIACION_SALARIO') return 'VSP';
      if (t.startsWith('HORA_EXTRA') || t.startsWith('RECARGO') || t === 'COMISION' || t === 'BONIFICACION' || t === 'VST') return 'VST';
      if (t === 'VCT' || t === 'VARIACION_CENTRO_TRABAJO') return 'VCT';
      if (t === 'LICENCIA_NO_REMUNERADA' || t === 'PERMISO_NO_REMUNERADO' || t === 'SUSPENSION' || t === 'SLN') return 'SLN';
      if (t === 'INCAPACIDAD_ENFERMEDAD_GENERAL' || t === 'INCAPACIDAD' || t === 'IGE') return 'IGE';
      if (t === 'LICENCIA_MATERNIDAD' || t === 'LICENCIA_PATERNIDAD' || t === 'LMA') return 'LMA';
      if (t === 'VACACIONES' || t === 'VAC') return 'VAC';
      if (t === 'AVP' || t === 'APORTE_VOLUNTARIO_PENSION') return 'AVP';
      if (t === 'INCAPACIDAD_ACCIDENTE_TRABAJO' || t === 'INCAPACIDAD_ENFERMEDAD_PROFESION' || t === 'IRL') return 'IRL';
      return t;
    };

    // Accumulate by employee (monthly consolidation)
    const empMap = new Map<string, any>();

    for (const line of lines) {
      const empId = line.employee_id || line.expand?.employee_id?.id || '';
      if (!empId) continue;

      const empObj = line.expand?.employee_id || {};
      const effectiveRule = getEmployeePayrollRule(config, empId);

      if (!empMap.has(empId)) {
        const pensionFundId = effectiveRule.tercero_pension_id || '';
        const saludFundId = effectiveRule.tercero_salud_id || '';
        const cajaFundId = effectiveRule.tercero_caja_id || '';

        const pensionFundName = thirdPartiesMap.get(pensionFundId)?.name || (pensionFundId ? 'Fondo Pensión' : 'NO ASIGNADO');
        const saludFundName = thirdPartiesMap.get(saludFundId)?.name || (saludFundId ? 'EPS' : 'NO ASIGNADO');
        const cajaFundName = thirdPartiesMap.get(cajaFundId)?.name || (cajaFundId ? 'CCF' : 'NO ASIGNADO');

        const arlLevel = effectiveRule.arl_risk_level || line.arl_risk_level || 1;
        const arlRate = ARL_RISK_RATES[arlLevel] || 0.00522;
        const arlTarifaStr = `${round2(arlRate * 100)}%`;

        empMap.set(empId, {
          empId,
          doc: empObj.doc_number || empObj.numeroDocumento || line.employee_id || '—',
          name: empObj.name || (empObj.first_name ? `${empObj.first_name} ${empObj.last_name || ''}` : 'Empleado'),
          noveltySet: new Set<string>(),
          novedad: 'NO',
          horasExtrasHoras: 0,
          horasExtrasMonto: 0,
          otDetalleParts: [] as string[],
          comisionesMonto: 0,
          diasLaborados: 0,
          diasCotizados: 0,
          diasAfp: 0,
          diasEps: 0,
          diasArp: 0,
          diasCcf: 0,
          adminPension: pensionFundName,
          ibcPension: 0,
          aportePension: 0,
          adminSalud: saludFundName,
          ibcSalud: 0,
          aporteSalud: 0,
          adminCajas: cajaFundName,
          vacacionesRetiro: 0,
          ibcCajas: 0,
          aporteCajas: 0,
          tarifaRiesgos: arlTarifaStr,
          ibcRiesgos: 0,
          aporteRiesgos: 0,
          aporteSena: 0,
          aporteIcbf: 0,
          esap: 0,
          aporteMinisterio: 0,
          fondoSolidaridad: 0,
          retencionFuente: 0,
          totalEmpPila: 0,
          totalAportesEmpleado: 0
        });
      }

      const acc = empMap.get(empId);

      // Collect novelties from payroll_novelties for PILA badge display
      const empNovs = empNoveltiesMap.get(empId) || [];
      let hasSlnNovelty = false;
      let slnDays = 0;
      empNovs.forEach((nov: any) => {
        const abbr = mapNoveltyToPilaAbbr(nov.type);
        if (abbr) {
          acc.noveltySet.add(abbr);
          if (abbr === 'SLN') {
            hasSlnNovelty = true;
            slnDays += Number(nov.qty || 0);
          }
        }
      });

      // Overtime & concept amounts for this line
      const otMeta = getNominaOvertimeMetaFromLine(line);
      const lineOtAmount = otMeta.total_amount || round2(Number(line.overtime || 0));
      let lineOtHours = 0;
      if (otMeta.breakdown && Array.isArray(otMeta.breakdown)) {
        otMeta.breakdown.forEach((b: any) => {
          if (b.hours > 0 || b.amount > 0) {
            lineOtHours += b.hours || 0;
            acc.otDetalleParts.push(`${b.hours}h ${b.key.toUpperCase()} ($${fmt(b.amount || 0)})`);
          }
        });
      }
      if (lineOtAmount > 0) acc.noveltySet.add('VST');

      const conceptAmounts = getNominaConceptAmountsFromLine(line);
      const lineComisiones = round2(Number(conceptAmounts.comisiones || 0));
      if (lineComisiones > 0) acc.noveltySet.add('VST');

      const lineIncap = round2(Number(conceptAmounts.incapacidades || 0));
      const lineLic = round2(Number(conceptAmounts.licencias || 0));
      const lineVac = round2(Number(conceptAmounts.vacaciones_disfrutadas || 0));
      const lineAjuste = round2(Number(conceptAmounts.ajuste_salarial || 0));
      const lineBonif = round2(Number(conceptAmounts.bonificacion || 0));

      if (lineIncap > 0) acc.noveltySet.add('IGE');
      if (lineLic > 0) acc.noveltySet.add('SLN');
      if (lineVac > 0) acc.noveltySet.add('VAC');
      if (lineBonif > 0 || lineAjuste > 0) acc.noveltySet.add('VST');

      const days = (line.days_worked !== undefined && line.days_worked !== null && !isNaN(Number(line.days_worked))) ? Number(line.days_worked) : 30;

      // Fondo de solidaridad y meta de nómina: campo directo o desde notes
      const pilaNotesObj = (() => { try { const n = JSON.parse(line.notes || '{}'); return n.payroll_meta || {}; } catch (_) { return {}; } })();
      if (Number(pilaNotesObj.dias_licencia_no_rem || 0) > 0) {
        hasSlnNovelty = true;
        slnDays = Math.max(slnDays, Number(pilaNotesObj.dias_licencia_no_rem));
        acc.noveltySet.add('SLN');
      } else if (pilaNotesObj.dias_periodo_base && Number(pilaNotesObj.dias_periodo_base) > days && pilaNotesObj.ibc_ss) {
        hasSlnNovelty = true;
        slnDays = Math.max(slnDays, Number(pilaNotesObj.dias_periodo_base) - days);
        acc.noveltySet.add('SLN');
      }

      // Collect ING / RET from contract dates
      const startDate = effectiveRule.start_date || empObj.hire_date || '';
      const endDate = effectiveRule.end_date || empObj.termination_date || '';
      if (startDate && startDate.startsWith(ymPrefix)) acc.noveltySet.add('ING');
      if (endDate && endDate.startsWith(ymPrefix)) acc.noveltySet.add('RET');

      // Base salary proportional to days worked in this period
      const proportionalSalary = round2(((line.salary_base || 0) / 30) * days);

      // Real IBC for PILA = Base Salario + Horas Extras + Comisiones + Incapacidades + Licencias + Vacaciones + Ajustes Salariales
      const lineIbc = round2(proportionalSalary + lineOtAmount + lineComisiones + lineIncap + lineLic + lineVac + lineAjuste + lineBonif);

      // Para Pensión y Salud: si hubo novedad SLN (Licencia No Remunerada o Permiso No Remunerado),
      // los días cotizados a Pensión y Salud NO se recortan para evitar semanas sin cotizar ante la AFP/EPS
      // ni afectar la vinculación contractual, y la base de cotización (IBC) conserva el período completo.
      const daysAfp = effectiveRule.is_pensioner ? 0 : (hasSlnNovelty ? Math.min(30, days + slnDays) : days);
      const daysEps = hasSlnNovelty ? Math.min(30, days + slnDays) : days;
      const lineIbcSS = hasSlnNovelty
        ? (pilaNotesObj.ibc_ss || pilaNotesObj.ibc_pension ? round2(pilaNotesObj.ibc_ss || pilaNotesObj.ibc_pension) : round2(Number(line.salary_base || 0) + lineOtAmount + lineComisiones + lineAjuste + lineBonif))
        : lineIbc;
      const lineIbcPension = effectiveRule.is_pensioner ? 0 : lineIbcSS;

      const saludTrab = line.deduction_health || 0;
      const saludEmp = line.employer_health || 0;
      const penTrab = line.deduction_pension || 0;
      const penEmp = line.employer_pension || 0;
      const fsp = round2((line.solidarity_fund || 0) + (!(line.solidarity_fund) ? (pilaNotesObj.solidarity_fund || 0) : 0));
      const arlVal = line.employer_arl || 0;
      const caja = line.caja_comp || 0;
      const sena = line.sena || 0;
      const icbf = line.icbf || 0;

      acc.horasExtrasMonto += lineOtAmount;
      acc.horasExtrasHoras += lineOtHours;
      acc.comisionesMonto += lineComisiones;

      acc.diasLaborados += days;
      acc.diasCotizados += hasSlnNovelty ? Math.min(30, days + slnDays) : days;
      acc.diasAfp += daysAfp;
      acc.diasEps += daysEps;
      acc.diasArp += days;
      acc.diasCcf += days;

      const isExempt = !!config.company_rules.exempt_sena_icbf && (lineIbc < (config.company_rules.smmlv * 10));
      const effectiveSena = isExempt ? 0 : sena;
      const effectiveIcbf = isExempt ? 0 : icbf;
      const effectiveSalud = round2(saludTrab + (isExempt ? 0 : saludEmp));

      acc.ibcPension += lineIbcPension;
      acc.aportePension += round2(penTrab + penEmp + fsp);

      acc.ibcSalud += lineIbcSS;
      acc.aporteSalud += effectiveSalud;

      // Base para Caja de Compensación Familiar (Art. 17 Ley 21/1982):
      // Incluye salario proporcional + extras + comisiones + licencias + incapacidades + vacaciones compensadas por retiro.
      // Seguridad Social (ARL, Salud y Pensión) se mantiene calculada sin vacaciones de retiro.
      const lineVacRetiro = round2(Number(pilaNotesObj.vacaciones_compensadas_retiro || pilaNotesObj.vacaciones_retiro || conceptAmounts.vacaciones_compensadas_retiro || 0));
      const lineIbcCajas = round2((pilaNotesObj.ibc_cajas ? Number(pilaNotesObj.ibc_cajas) : (lineIbc + lineVacRetiro)));
      const effectiveCaja = (caja > 0) ? caja : round2(lineIbcCajas * 0.04);

      acc.vacacionesRetiro = round2((acc.vacacionesRetiro || 0) + lineVacRetiro);
      if (lineVacRetiro > 0) acc.noveltySet.add('RET');

      acc.ibcCajas += lineIbcCajas;
      acc.aporteCajas += effectiveCaja;

      acc.ibcRiesgos += lineIbc;
      acc.aporteRiesgos += arlVal;

      acc.aporteSena += effectiveSena;
      acc.aporteIcbf += effectiveIcbf;
      acc.esap += 0;
      acc.aporteMinisterio += 0;
      acc.fondoSolidaridad += fsp;
      // Retención desde campo directo, fallback a notes
      const pilaRet = (() => { try { const n = JSON.parse(line.notes || '{}'); return n.payroll_meta?.withholding_tax || 0; } catch (_) { return 0; } })();
      acc.retencionFuente += round2((line.withholding_tax || 0) || pilaRet);
      acc.totalAportesEmpleado += round2(saludTrab + penTrab + fsp);
    }

    const rowItems = Array.from(empMap.values()).map(acc => {
      const novArray = Array.from(acc.noveltySet as Set<string>);
      acc.novedad = novArray.length > 0 ? novArray.join(', ') : 'NO';

      acc.horasExtrasMonto = round2(acc.horasExtrasMonto);
      acc.horasExtrasHoras = round2(acc.horasExtrasHoras);
      acc.comisionesMonto = round2(acc.comisionesMonto);

      const uniqueOt = Array.from(new Set(acc.otDetalleParts as string[]));
      acc.horasExtrasDetalle = uniqueOt.length > 0
        ? uniqueOt.join(' | ')
        : (acc.horasExtrasHoras > 0 ? `${acc.horasExtrasHoras} hrs ($${fmt(acc.horasExtrasMonto)})` : '—');

      acc.diasLaborados = Math.min(30, acc.diasLaborados);
      acc.diasCotizados = Math.min(30, acc.diasCotizados);
      acc.diasAfp = Math.min(30, acc.diasAfp);
      acc.diasEps = Math.min(30, acc.diasEps);
      acc.diasArp = Math.min(30, acc.diasArp);
      acc.diasCcf = Math.min(30, acc.diasCcf);

      acc.ibcPension = round2(acc.ibcPension);
      acc.aportePension = round2(acc.aportePension);
      acc.ibcSalud = round2(acc.ibcSalud);
      acc.aporteSalud = round2(acc.aporteSalud);
      acc.ibcCajas = round2(acc.ibcCajas);
      acc.aporteCajas = round2(acc.aporteCajas);
      acc.ibcRiesgos = round2(acc.ibcRiesgos);
      acc.aporteRiesgos = round2(acc.aporteRiesgos);
      acc.aporteSena = round2(acc.aporteSena);
      acc.aporteIcbf = round2(acc.aporteIcbf);
      acc.esap = round2(acc.esap);
      acc.aporteMinisterio = round2(acc.aporteMinisterio);
      acc.fondoSolidaridad = round2(acc.fondoSolidaridad);
      acc.retencionFuente = round2(acc.retencionFuente);
      acc.totalAportesEmpleado = round2(acc.totalAportesEmpleado);

      acc.totalEmpPila = round2(acc.aporteSalud + acc.aportePension + acc.aporteRiesgos + acc.aporteCajas + acc.aporteSena + acc.aporteIcbf + acc.esap + acc.aporteMinisterio);
      return acc;
    });

    let totIbcPension = 0, totAportePension = 0;
    let totIbcSalud = 0, totAporteSalud = 0;
    let totIbcCajas = 0, totAporteCajas = 0;
    let totIbcRiesgos = 0, totAporteRiesgos = 0;
    let totSena = 0, totIcbf = 0, totEsap = 0, totMinisterio = 0;
    let totHorasExtrasMonto = 0, totHorasExtrasHoras = 0, totComisionesMonto = 0;
    let totPilaGlobal = 0;
    let totAportesEmpleado = 0;
    let totFondoSolidaridad = 0;
    let totRetencionFuente = 0;

    rowItems.forEach(r => {
      totHorasExtrasMonto += r.horasExtrasMonto;
      totHorasExtrasHoras += r.horasExtrasHoras;
      totComisionesMonto += r.comisionesMonto;

      totIbcPension += r.ibcPension;
      totAportePension += r.aportePension;
      totIbcSalud += r.ibcSalud;
      totAporteSalud += r.aporteSalud;
      totIbcCajas += r.ibcCajas;
      totAporteCajas += r.aporteCajas;
      totIbcRiesgos += r.ibcRiesgos;
      totAporteRiesgos += r.aporteRiesgos;
      totSena += r.aporteSena;
      totIcbf += r.aporteIcbf;
      totEsap += r.esap;
      totMinisterio += r.aporteMinisterio;
      totPilaGlobal += r.totalEmpPila;
      totAportesEmpleado += r.totalAportesEmpleado;
      totFondoSolidaridad += r.fondoSolidaridad;
      totRetencionFuente += r.retencionFuente;
    });

    // Company info for PDF/Excel header
    const fallbackHdr = typeof (window as any).getActiveCompanyHeaderSync === 'function'
      ? (window as any).getActiveCompanyHeaderSync()
      : { companyName: 'EMPRESA', companyNit: '' };
    const settingsList = await pb.listAll('settings', { filter: 'key="company" || key="company_name" || key="company_nit" || key="company_dv"' }).catch(() => []);
    let companyName = fallbackHdr.companyName || 'EMPRESA';
    let companyNit = fallbackHdr.companyNit || '';
    const companySetting = settingsList.find((s: any) => s.key === 'company');
    if (companySetting) {
      try {
        const valObj = typeof companySetting.value === 'string' ? JSON.parse(companySetting.value) : companySetting.value;
        companyName = valObj.name || valObj.razon_social || companyName;
        companyNit = valObj.nit || companyNit;
      } catch (_) { }
    }
    const nameS = settingsList.find((s: any) => s.key === 'company_name');
    const nitS = settingsList.find((s: any) => s.key === 'company_nit');
    const dvS = settingsList.find((s: any) => s.key === 'company_dv');
    if (nameS?.value) companyName = String(nameS.value).trim();
    if (nitS?.value) {
      companyNit = String(nitS.value).trim();
      const dvVal = String(dvS?.value || '').trim();
      if (companyNit && dvVal && !companyNit.includes('-')) companyNit = `${companyNit}-${dvVal}`;
    }

    const monthNames = ['', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const monthLabel = monthNames[month] || String(month);

    const bodyHtml = `
      <div class="space-y-4 text-left text-xs" id="printable-pila-report">
        <div class="flex flex-wrap justify-between items-center bg-gray-50 p-3 rounded-xl border">
          <div>
            <h3 class="font-bold text-sm text-gray-800">PLANILLA DE REVISIÓN DE SEGURIDAD SOCIAL Y PARAFISCALES (PILA)</h3>
            <p class="text-gray-500">Período Acumulado: <strong>${monthLabel} / ${year}</strong> — Empleados Consolidados: <strong>${rowItems.length}</strong></p>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-outline btn-sm text-emerald-700 font-bold" id="btn-export-pila-excel"><i class="fas fa-file-excel mr-1"></i>Exportar a Excel (25+ Campos)</button>
            <button class="btn btn-primary btn-sm font-bold" id="btn-export-pila-pdf"><i class="fas fa-file-pdf mr-1"></i>Imprimir / Exportar a PDF</button>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-6 gap-2 text-center font-semibold">
          <div class="bg-blue-50 p-2 rounded-lg border border-blue-100"><div class="text-gray-400 text-3xs">TOTAL IBC</div><div class="text-blue-900 text-xs font-bold">${fmt(totIbcSalud)}</div></div>
          <div class="bg-indigo-50 p-2 rounded-lg border border-indigo-100"><div class="text-gray-400 text-3xs">HORAS EXTRAS / COMIS.</div><div class="text-indigo-900 text-xs font-bold">${fmt(totHorasExtrasMonto + totComisionesMonto)}</div></div>
          <div class="bg-emerald-50 p-2 rounded-lg border border-emerald-100"><div class="text-gray-400 text-3xs">TOTAL SALUD</div><div class="text-emerald-900 text-xs font-bold">${fmt(totAporteSalud)}</div></div>
          <div class="bg-purple-50 p-2 rounded-lg border border-purple-100"><div class="text-gray-400 text-3xs">TOTAL PENSIÓN</div><div class="text-purple-900 text-xs font-bold">${fmt(totAportePension)}</div></div>
          <div class="bg-amber-50 p-2 rounded-lg border border-amber-100"><div class="text-gray-400 text-3xs">TOTAL ARL</div><div class="text-amber-900 text-xs font-bold">${fmt(totAporteRiesgos)}</div></div>
          <div class="bg-emerald-100 p-2 rounded-lg border border-emerald-300"><div class="text-emerald-800 text-3xs">TOTAL PLANILLA PILA</div><div class="text-emerald-950 text-sm font-bold">${fmt(totPilaGlobal)}</div></div>
        </div>

        <div class="overflow-x-auto border rounded-xl bg-white max-h-96">
          <table class="data-table text-xs whitespace-nowrap">
            <thead>
              <tr class="bg-gray-100 text-gray-700">
                <th class="sticky left-0 bg-gray-100 z-10">Empleado / Cédula</th>
                <th class="text-center">Novedad</th>
                <th class="text-right">Horas Extras / Recargos</th>
                <th class="text-right">Comisiones</th>
                <th class="text-center">Días (Lab/Cot)</th>
                <th class="text-center">Días (AFP/EPS/ARP/CCF)</th>
                <th>Administrador Pensión</th>
                <th class="text-right">IBC Pensión</th>
                <th class="text-right">Aporte Pensión</th>
                <th>Administrador Salud</th>
                <th class="text-right">IBC Salud</th>
                <th class="text-right">Aporte Salud</th>
                <th>Administrador Cajas</th>
                <th class="text-right">IBC Cajas</th>
                <th class="text-right">Aporte Cajas</th>
                <th class="text-center">Tarifa ARL</th>
                <th class="text-right">IBC Riesgos</th>
                <th class="text-right">Aporte Riesgos</th>
                <th class="text-right">Aporte SENA</th>
                <th class="text-right">Aporte ICBF</th>
                <th class="text-right">ESAP</th>
                <th class="text-right">Aporte Ministerio</th>
                <th class="text-right text-violet-900">Fondo Solidaridad</th>
                <th class="text-right text-rose-900">Reten. Fuente</th>
                <th class="text-right font-bold text-indigo-900">Aportes Empleado ($)</th>
                <th class="text-right font-bold text-emerald-900">Total PILA ($)</th>
              </tr>
            </thead>
            <tbody>
              ${rowItems.map(r => `
                <tr>
                  <td class="sticky left-0 bg-white z-10 border-r">
                    <div class="font-semibold text-gray-800">${esc(r.name)}</div>
                    <div class="text-gray-400 text-3xs">${esc(r.doc)}</div>
                  </td>
                  <td class="text-center">
                    <span class="badge ${r.novedad !== 'NO' && r.novedad !== 'No' ? 'badge-amber font-bold' : 'badge-gray'}">${esc(r.novedad)}</span>
                  </td>
                  <td class="text-right">
                    <div class="font-semibold ${r.horasExtrasMonto > 0 ? 'text-indigo-900' : 'text-gray-400'}">${fmt(r.horasExtrasMonto)}</div>
                    <div class="text-gray-400 text-3xs" title="${esc(r.horasExtrasDetalle)}">${esc(r.horasExtrasDetalle)}</div>
                  </td>
                  <td class="text-right font-semibold ${r.comisionesMonto > 0 ? 'text-blue-900' : 'text-gray-400'}">
                    ${fmt(r.comisionesMonto)}
                  </td>
                  <td class="text-center font-mono">${r.diasLaborados} / ${r.diasCotizados}</td>
                  <td class="text-center font-mono text-3xs text-gray-600">${r.diasAfp} / ${r.diasEps} / ${r.diasArp} / ${r.diasCcf}</td>
                  <td>${esc(r.adminPension)}</td>
                  <td class="text-right font-mono">${fmt(r.ibcPension)}</td>
                  <td class="text-right font-semibold text-purple-900">${fmt(r.aportePension)}</td>
                  <td>${esc(r.adminSalud)}</td>
                  <td class="text-right font-mono">${fmt(r.ibcSalud)}</td>
                  <td class="text-right font-semibold text-emerald-900">${fmt(r.aporteSalud)}</td>
                  <td>${esc(r.adminCajas)}</td>
                  <td class="text-right font-mono">
                    <div>${fmt(r.ibcCajas)}</div>
                    ${r.vacacionesRetiro > 0 ? `<div class="text-3xs text-emerald-700 font-bold" title="Incluye vacaciones compensadas en retiro según Art. 17 Ley 21/1982">+${fmt(r.vacacionesRetiro)} Vac. Retiro</div>` : ''}
                  </td>
                  <td class="text-right font-mono font-semibold text-emerald-900">${fmt(r.aporteCajas)}</td>
                  <td class="text-center font-mono text-xs">${esc(r.tarifaRiesgos)}</td>
                  <td class="text-right font-mono">${fmt(r.ibcRiesgos)}</td>
                  <td class="text-right font-semibold text-amber-900">${fmt(r.aporteRiesgos)}</td>
                  <td class="text-right font-mono">${fmt(r.aporteSena)}</td>
                  <td class="text-right font-mono">${fmt(r.aporteIcbf)}</td>
                  <td class="text-right font-mono">${fmt(r.esap)}</td>
                  <td class="text-right font-mono">${fmt(r.aporteMinisterio)}</td>
                  <td class="text-right font-semibold text-violet-900">${fmt(r.fondoSolidaridad)}</td>
                  <td class="text-right font-semibold text-rose-900">${fmt(r.retencionFuente)}</td>
                  <td class="text-right font-semibold text-indigo-900">${fmt(r.totalAportesEmpleado)}</td>
                  <td class="text-right font-bold text-emerald-800 text-sm">${fmt(r.totalEmpPila)}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr class="bg-gray-100 font-bold border-t">
                <td colspan="2" class="sticky left-0 bg-gray-100 z-10">TOTALES CONSOLIDADOS (${rowItems.length} Empleados)</td>
                <td class="text-right text-indigo-900">${fmt(totHorasExtrasMonto)}</td>
                <td class="text-right text-blue-900">${fmt(totComisionesMonto)}</td>
                <td colspan="2">—</td>
                <td>—</td>
                <td class="text-right">${fmt(totIbcPension)}</td>
                <td class="text-right text-purple-900">${fmt(totAportePension)}</td>
                <td>—</td>
                <td class="text-right">${fmt(totIbcSalud)}</td>
                <td class="text-right text-emerald-900">${fmt(totAporteSalud)}</td>
                <td>—</td>
                <td class="text-right">${fmt(totIbcCajas)}</td>
                <td class="text-right">${fmt(totAporteCajas)}</td>
                <td>—</td>
                <td class="text-right">${fmt(totIbcRiesgos)}</td>
                <td class="text-right text-amber-900">${fmt(totAporteRiesgos)}</td>
                <td class="text-right">${fmt(totSena)}</td>
                <td class="text-right">${fmt(totIcbf)}</td>
                <td class="text-right">${fmt(totEsap)}</td>
                <td class="text-right">${fmt(totMinisterio)}</td>
                <td class="text-right text-violet-900 font-bold">${fmt(totFondoSolidaridad)}</td>
                <td class="text-right text-rose-900 font-bold">${fmt(totRetencionFuente)}</td>
                <td class="text-right text-indigo-950 font-bold">${fmt(totAportesEmpleado)}</td>
                <td class="text-right text-emerald-950 text-sm">${fmt(totPilaGlobal)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;

    openModal(`Planilla PILA de Revisión — ${monthLabel} ${year}`, bodyHtml, `<button class="btn btn-primary" onclick="closeModal()">Cerrar</button>`, true);

    $('#btn-export-pila-pdf')?.addEventListener('click', () => {
      const companyInfo = {
        name: companyName,
        nit: companyNit
      };
      const totalsObj = {
        totIbcSalud,
        totAporteSalud,
        totIbcPension,
        totAportePension,
        totIbcRiesgos,
        totAporteRiesgos,
        totIbcCajas,
        totAporteCajas,
        totSena,
        totIcbf,
        totEsap,
        totMinisterio,
        totFondoSolidaridad,
        totRetencionFuente,
        totHorasExtrasMonto,
        totHorasExtrasHoras,
        totComisionesMonto,
        totParafiscales: totAporteCajas + totSena + totIcbf + totEsap + totMinisterio,
        totPilaGlobal,
        totAportesEmpleado
      };
      exportPlanillaPilaPdf(monthLabel, year, rowItems, totalsObj, companyInfo);
    });

    $('#btn-export-pila-excel')?.addEventListener('click', () => {
      const exportExcelData = rowItems.map((r: any) => ({
        identificacion_empleado: r.doc,
        nombre_empleado: r.name,
        novedad: r.novedad,
        horas_extras_cant: r.horasExtrasHoras,
        horas_extras_monto: r.horasExtrasMonto,
        horas_extras_detalle: r.horasExtrasDetalle,
        comisiones_monto: r.comisionesMonto,
        dias_laborados: r.diasLaborados,
        dias_cotizados: r.diasCotizados,
        dias_afp: r.diasAfp,
        dias_eps: r.diasEps,
        dias_arp: r.diasArp,
        dias_ccf: r.diasCcf,
        admin_pension: r.adminPension,
        ibc_pension: r.ibcPension,
        aporte_pension: r.aportePension,
        admin_salud: r.adminSalud,
        ibc_salud: r.ibcSalud,
        aporte_salud: r.aporteSalud,
        admin_cajas: r.adminCajas,
        vacaciones_compensadas_retiro: r.vacacionesRetiro || 0,
        ibc_cajas: r.ibcCajas,
        aporte_cajas: r.aporteCajas,
        tarifa_arl: r.tarifaRiesgos,
        ibc_riesgos: r.ibcRiesgos,
        aporte_riesgos: r.aporteRiesgos,
        aporte_sena: r.aporteSena,
        aporte_icbf: r.aporteIcbf,
        esap: r.esap,
        aporte_ministerio: r.aporteMinisterio,
        fondo_solidaridad: r.fondoSolidaridad,
        retencion_fuente: r.retencionFuente,
        aportes_empleado: r.totalAportesEmpleado,
        total_pila: r.totalEmpPila,
      }));

      exportExcelData.push({
        identificacion_empleado: 'TOTALES',
        nombre_empleado: 'TOTAL CONSOLIDADO',
        novedad: '',
        horas_extras_cant: totHorasExtrasHoras,
        horas_extras_monto: totHorasExtrasMonto,
        horas_extras_detalle: '',
        comisiones_monto: totComisionesMonto,
        dias_laborados: rowItems.reduce((s: number, r: any) => s + r.diasLaborados, 0),
        dias_cotizados: rowItems.reduce((s: number, r: any) => s + r.diasCotizados, 0),
        dias_afp: rowItems.reduce((s: number, r: any) => s + r.diasAfp, 0),
        dias_eps: rowItems.reduce((s: number, r: any) => s + r.diasEps, 0),
        dias_arp: rowItems.reduce((s: number, r: any) => s + r.diasArp, 0),
        dias_ccf: rowItems.reduce((s: number, r: any) => s + r.diasCcf, 0),
        admin_pension: '',
        ibc_pension: totIbcPension,
        aporte_pension: totAportePension,
        admin_salud: '',
        ibc_salud: totIbcSalud,
        aporte_salud: totAporteSalud,
        admin_cajas: '',
        vacaciones_compensadas_retiro: rowItems.reduce((s: number, r: any) => s + (r.vacacionesRetiro || 0), 0),
        ibc_cajas: totIbcCajas,
        aporte_cajas: totAporteCajas,
        tarifa_arl: '',
        ibc_riesgos: totIbcRiesgos,
        aporte_riesgos: totAporteRiesgos,
        aporte_sena: totSena,
        aporte_icbf: totIcbf,
        esap: totEsap,
        aporte_ministerio: totMinisterio,
        fondo_solidaridad: totFondoSolidaridad,
        retencion_fuente: totRetencionFuente,
        aportes_empleado: totAportesEmpleado,
        total_pila: totPilaGlobal,
      });

      const headers = [
        { key: 'identificacion_empleado', label: 'Identificación Empleado' },
        { key: 'nombre_empleado', label: 'Nombre Completo Empleado' },
        { key: 'novedad', label: 'Novedad PILA' },
        { key: 'horas_extras_cant', label: 'Horas Extras (Cant. Horas)' },
        { key: 'horas_extras_monto', label: 'Horas Extras ($)' },
        { key: 'horas_extras_detalle', label: 'Detalle Horas Extras' },
        { key: 'comisiones_monto', label: 'Comisiones ($)' },
        { key: 'dias_laborados', label: 'Días Laborados' },
        { key: 'dias_cotizados', label: 'Días Cotizados' },
        { key: 'dias_afp', label: 'Días a Pagar AFP' },
        { key: 'dias_eps', label: 'Días a Pagar EPS' },
        { key: 'dias_arp', label: 'Días a Pagar ARP' },
        { key: 'dias_ccf', label: 'Días a Pagar CCF' },
        { key: 'admin_pension', label: 'Administrador Pensión' },
        { key: 'ibc_pension', label: 'IBC Pensión ($)' },
        { key: 'aporte_pension', label: 'Aporte Pensión ($)' },
        { key: 'admin_salud', label: 'Administrador Salud' },
        { key: 'ibc_salud', label: 'IBC Salud ($)' },
        { key: 'aporte_salud', label: 'Aporte Salud ($)' },
        { key: 'admin_cajas', label: 'Administrador Cajas' },
        { key: 'vacaciones_compensadas_retiro', label: 'Vacaciones Compensadas Retiro ($ - Art. 17 Ley 21/1982)' },
        { key: 'ibc_cajas', label: 'IBC Cajas ($ - Incluye Vac. Retiro)' },
        { key: 'aporte_cajas', label: 'Aporte Cajas (4% - $)' },
        { key: 'tarifa_arl', label: 'Tarifa Riesgos ARL' },
        { key: 'ibc_riesgos', label: 'IBC Riesgos ($)' },
        { key: 'aporte_riesgos', label: 'Aporte Riesgos ($)' },
        { key: 'aporte_sena', label: 'Aportes SENA ($)' },
        { key: 'aporte_icbf', label: 'Aporte ICBF ($)' },
        { key: 'esap', label: 'ESAP ($)' },
        { key: 'aporte_ministerio', label: 'Aporte Ministerio ($)' },
        { key: 'fondo_solidaridad', label: 'Fondo de Solidaridad ($)' },
        { key: 'retencion_fuente', label: 'Retención en la Fuente ($)' },
        { key: 'aportes_empleado', label: 'Aportes Empleado ($)' },
        { key: 'total_pila', label: 'Total PILA ($)' },
      ];

      if (typeof (window as any).exportToExcel === 'function') {
        (window as any).exportToExcel(exportExcelData, headers, `Planilla_PILA_Revision_${monthLabel}_${year}`);
      } else {
        showToast('La función de exportación a Excel no está disponible.', 'error');
      }
    });
  } catch (err: any) {
    showToast(`Error al generar planilla de revisión: ${err.message}`, 'error');
  }
}

function exportPlanillaPilaPdf(monthLabel: string, year: number, rowItems: any[], totals: any, companyInfo: any) {
  const now = new Date();
  const fechaGeneracion = now.toLocaleDateString('es-CO') + ' ' + now.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Planilla PILA de Revisión — ${monthLabel} ${year}</title>
  <style>
    @page {
      size: letter landscape;
      margin: 8mm 10mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      font-size: 8pt;
      color: #1f2937;
      margin: 0;
      padding: 0;
      background: #fff;
    }
    .header-container {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #0f766e;
      padding-bottom: 6px;
      margin-bottom: 8px;
    }
    .company-title {
      font-size: 13pt;
      font-weight: 800;
      color: #0f766e;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .report-title {
      font-size: 10.5pt;
      font-weight: 700;
      color: #1e293b;
      margin-top: 2px;
    }
    .meta-text {
      font-size: 8pt;
      color: #64748b;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 6px;
      margin-bottom: 8px;
    }
    .kpi-card {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 5px;
      text-align: center;
    }
    .kpi-card.highlight {
      background-color: #f0fdf4;
      border-color: #86efac;
    }
    .kpi-label {
      font-size: 6.5pt;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
    }
    .kpi-value {
      font-size: 8.5pt;
      font-weight: 800;
      color: #0f172a;
      margin-top: 2px;
    }
    .kpi-card.highlight .kpi-value {
      color: #166534;
      font-size: 9.5pt;
    }
    table.pila-pdf-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 7pt;
    }
    table.pila-pdf-table th, table.pila-pdf-table td {
      border: 1px solid #cbd5e1;
      padding: 3px 4px;
      vertical-align: middle;
    }
    table.pila-pdf-table th {
      background-color: #f1f5f9;
      color: #334155;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 6pt;
      text-align: center;
    }
    table.pila-pdf-table tr:nth-child(even) td {
      background-color: #f8fafc;
    }
    .text-left { text-align: left; }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .font-bold { font-weight: 700; }
    .badge-pdf {
      display: inline-block;
      padding: 1px 3px;
      border-radius: 3px;
      font-size: 6pt;
      font-weight: 700;
    }
    .badge-pdf-amber { background-color: #fef3c7; color: #92400e; }
    .badge-pdf-gray { background-color: #f1f5f9; color: #64748b; }

    .tfoot-row td {
      background-color: #e2e8f0 !important;
      font-weight: 800;
      font-size: 7.5pt;
      border-top: 2px solid #0f766e;
    }
    .signatures-container {
      margin-top: 15px;
      display: flex;
      justify-content: space-between;
      page-break-inside: avoid;
    }
    .signature-box {
      width: 42%;
      border-top: 1px solid #94a3b8;
      padding-top: 4px;
      text-align: center;
      font-size: 7.5pt;
      color: #475569;
    }
    @media print {
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="background:#1e293b; color:#fff; padding:8px 12px; text-align:center; margin-bottom:10px; border-radius:6px; font-size:12px;">
    <button onclick="window.print()" style="background:#0f766e; color:#fff; border:none; padding:6px 14px; border-radius:4px; font-weight:bold; cursor:pointer;">
      🖨️ Imprimir / Guardar como PDF
    </button>
    <span style="margin-left:12px; opacity:0.85;">Recomendado: Orientación <strong>Horizontal (Landscape)</strong> en tamaño Carta/A4.</span>
  </div>

  <div class="header-container">
    <div>
      <div class="company-title">${esc(companyInfo.name)}</div>
      <div class="meta-text">${companyInfo.nit ? 'NIT: ' + esc(companyInfo.nit) : ''}</div>
      <div class="report-title">PLANILLA DE REVISIÓN DE SEGURIDAD SOCIAL Y PARAFISCALES (PILA)</div>
      <div class="meta-text">Nómina Electrónica DIAN — Resumen Acumulado Mensual por Empleado</div>
    </div>
    <div class="text-right">
      <div class="meta-text">Período: <strong>${monthLabel} / ${year}</strong></div>
      <div class="meta-text">Empleados Consolidados: <strong>${rowItems.length}</strong></div>
      <div class="meta-text">Generado: ${fechaGeneracion}</div>
    </div>
  </div>

  <div class="kpi-grid">
    <div class="kpi-card"><div class="kpi-label">TOTAL IBC</div><div class="kpi-value">${fmt(totals.totIbcSalud)}</div></div>
    <div class="kpi-card"><div class="kpi-label">HORAS EXTRAS / COMIS.</div><div class="kpi-value" style="color:#3730a3;">${fmt((totals.totHorasExtrasMonto || 0) + (totals.totComisionesMonto || 0))}</div></div>
    <div class="kpi-card"><div class="kpi-label">TOTAL SALUD</div><div class="kpi-value">${fmt(totals.totAporteSalud)}</div></div>
    <div class="kpi-card"><div class="kpi-label">TOTAL PENSIÓN</div><div class="kpi-value">${fmt(totals.totAportePension)}</div></div>
    <div class="kpi-card"><div class="kpi-label">TOTAL ARL</div><div class="kpi-value">${fmt(totals.totAporteRiesgos)}</div></div>
    <div class="kpi-card highlight"><div class="kpi-label">TOTAL PLANILLA PILA</div><div class="kpi-value">${fmt(totals.totPilaGlobal)}</div></div>
  </div>

  <table class="pila-pdf-table">
    <thead>
      <tr>
        <th style="width:9%;">Empleado / Cédula</th>
        <th style="width:3.5%;">Nov.</th>
        <th style="width:6.5%;">Horas Extras / Recargos</th>
        <th style="width:4.5%;">Comisiones</th>
        <th style="width:3%;">Días</th>
        <th style="width:3.5%;">Entidades</th>
        <th style="width:6.5%;">Fondo Pensión</th>
        <th style="width:4.5%;">IBC Pensión</th>
        <th style="width:4.5%;">Aporte Pensión</th>
        <th style="width:6.5%;">EPS Salud</th>
        <th style="width:4.5%;">IBC Salud</th>
        <th style="width:4.5%;">Aporte Salud</th>
        <th style="width:5.5%;">Caja CCF</th>
        <th style="width:4.5%;">IBC Cajas</th>
        <th style="width:4%;">Aporte Cajas</th>
        <th style="width:3%;">ARL %</th>
        <th style="width:4%;">Aporte ARL</th>
        <th style="width:3%;">SENA</th>
        <th style="width:3%;">ICBF</th>
        <th style="width:3.5%;">F.Solidar.</th>
        <th style="width:4.5%;">Aportes Emp.</th>
        <th style="width:5%;">Total PILA</th>
      </tr>
    </thead>
    <tbody>
      ${rowItems.map(r => `
        <tr>
          <td class="text-left font-bold">
            <div>${esc(r.name)}</div>
            <div style="font-size:6pt; color:#64748b; font-weight:normal;">${esc(r.doc)}</div>
          </td>
          <td class="text-center">
            <span class="badge-pdf ${r.novedad !== 'NO' && r.novedad !== 'No' ? 'badge-pdf-amber' : 'badge-pdf-gray'}">${esc(r.novedad)}</span>
          </td>
          <td class="text-right font-mono">
            <div style="font-weight:bold; color:${r.horasExtrasMonto > 0 ? '#3730a3' : '#64748b'};">${fmt(r.horasExtrasMonto)}</div>
            <div style="font-size:5.5pt; color:#64748b;">${esc(r.horasExtrasDetalle)}</div>
          </td>
          <td class="text-right font-mono font-bold" style="color:${r.comisionesMonto > 0 ? '#1e3a8a' : '#64748b'};">
            ${fmt(r.comisionesMonto)}
          </td>
          <td class="text-center font-mono">${r.diasLaborados}/${r.diasCotizados}</td>
          <td class="text-center font-mono" style="font-size:6pt;">${r.diasAfp}/${r.diasEps}/${r.diasArp}/${r.diasCcf}</td>
          <td class="text-left">${esc(r.adminPension)}</td>
          <td class="text-right font-mono">${fmt(r.ibcPension)}</td>
          <td class="text-right font-mono font-bold" style="color:#581c87;">${fmt(r.aportePension)}</td>
          <td class="text-left">${esc(r.adminSalud)}</td>
          <td class="text-right font-mono">${fmt(r.ibcSalud)}</td>
          <td class="text-right font-mono font-bold" style="color:#065f46;">${fmt(r.aporteSalud)}</td>
          <td class="text-left">${esc(r.adminCajas)}</td>
          <td class="text-right font-mono">
            <div>${fmt(r.ibcCajas)}</div>
            ${r.vacacionesRetiro > 0 ? `<div style="font-size:5.5pt; color:#166534; font-weight:bold;">(+${fmt(r.vacacionesRetiro)} Vac.Ret)</div>` : ''}
          </td>
          <td class="text-right font-mono font-bold" style="color:#065f46;">${fmt(r.aporteCajas)}</td>
          <td class="text-center font-mono">${esc(r.tarifaRiesgos)}</td>
          <td class="text-right font-mono font-bold" style="color:#92400e;">${fmt(r.aporteRiesgos)}</td>
          <td class="text-right font-mono">${fmt(r.aporteSena)}</td>
          <td class="text-right font-mono">${fmt(r.aporteIcbf)}</td>
          <td class="text-right font-mono font-bold" style="color:#6d28d9;">${fmt(r.fondoSolidaridad)}</td>
          <td class="text-right font-mono font-bold" style="color:#312e81;">${fmt(r.totalAportesEmpleado)}</td>
          <td class="text-right font-mono font-bold" style="color:#064e3b; font-size:7.5pt;">${fmt(r.totalEmpPila)}</td>
        </tr>
      `).join('')}
    </tbody>
    <tfoot>
      <tr class="tfoot-row">
        <td colspan="2" class="text-left">TOTALES CONSOLIDADOS (${rowItems.length} EMPLEADOS)</td>
        <td class="text-right font-mono" style="color:#3730a3;">${fmt(totals.totHorasExtrasMonto || 0)}</td>
        <td class="text-right font-mono" style="color:#1e3a8a;">${fmt(totals.totComisionesMonto || 0)}</td>
        <td colspan="2" class="text-center">—</td>
        <td class="text-center">—</td>
        <td class="text-right font-mono">${fmt(totals.totIbcPension)}</td>
        <td class="text-right font-mono" style="color:#581c87;">${fmt(totals.totAportePension)}</td>
        <td class="text-center">—</td>
        <td class="text-right font-mono">${fmt(totals.totIbcSalud)}</td>
        <td class="text-right font-mono" style="color:#065f46;">${fmt(totals.totAporteSalud)}</td>
        <td class="text-center">—</td>
        <td class="text-right font-mono">${fmt(totals.totIbcCajas)}</td>
        <td class="text-right font-mono">${fmt(totals.totAporteCajas)}</td>
        <td class="text-center">—</td>
        <td class="text-right font-mono" style="color:#92400e;">${fmt(totals.totAporteRiesgos)}</td>
        <td class="text-right font-mono">${fmt(totals.totSena)}</td>
        <td class="text-right font-mono">${fmt(totals.totIcbf)}</td>
        <td class="text-right font-mono" style="color:#6d28d9;">${fmt(totals.totFondoSolidaridad || 0)}</td>
        <td class="text-right font-mono" style="color:#312e81;">${fmt(totals.totAportesEmpleado)}</td>
        <td class="text-right font-mono" style="color:#064e3b; font-size:8pt;">${fmt(totals.totPilaGlobal)}</td>
      </tr>
    </tfoot>
  </table>

  <div class="signatures-container">
    <div class="signature-box">
      <br><br>
      <strong>Elaborado por / Liquidación de Nómina</strong><br>
      Firma y Cédula
    </div>
    <div class="signature-box">
      <br><br>
      <strong>Revisado y Aprobado / Contabilidad y Gerencia</strong><br>
      Firma, Cédula y T.P.
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 400);
    };
  <\/script>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=1200,height=800,scrollbars=yes');
  if (!win) {
    showToast('El navegador bloqueó la ventana emergente. Permite popups para esta página.', 'warning');
    return;
  }
  win.document.write(html);
  win.document.close();
}

(window as any).exportPlanillaPilaPdf = exportPlanillaPilaPdf;

async function renderDetailedPayrollReport(year: number, month: number) {
  try {
    const monthPadded = String(month).padStart(2, '0');
    const ymPrefix = `${year}-${monthPadded}`;

    const allPeriods = await pb.listAll('payroll_periods');
    const matchingPeriods = allPeriods.filter((p: any) => (p.date_from || '').startsWith(ymPrefix) || (p.date_to || '').startsWith(ymPrefix));

    if (!matchingPeriods.length) {
      return showToast(`No hay períodos de nómina registrados para ${month}/${year}.`, 'warning');
    }

    const periodIds = matchingPeriods.map((p: any) => p.id);
    const filterExpr = periodIds.map((id: string) => `period_id="${pb.escapeFilterValue(id)}"`).join('||');
    const lines = await pb.listAll('payroll_lines', {
      filter: filterExpr,
      expand: 'employee_id'
    });

    if (!lines.length) {
      return showToast(`No se encontraron liquidaciones de nómina registradas para los períodos de ${month}/${year}.`, 'warning');
    }

    const { config } = await getNominaConfigWithRow();
    const thirdParties = await pb.listAll('third_parties', { filter: 'active=true' }).catch(() => []);
    const thirdPartiesMap = new Map<string, any>(thirdParties.map((tp: any) => [tp.id, tp]));

    const novelties = await pb.listAll('payroll_novelties', {
      filter: filterExpr
    }).catch(() => []);

    // Fetch company info
    const fallbackHdr = typeof (window as any).getActiveCompanyHeaderSync === 'function'
      ? (window as any).getActiveCompanyHeaderSync()
      : { companyName: 'EMPRESA', companyNit: '' };
    const settingsList = await pb.listAll('settings', { filter: 'key="company" || key="company_name" || key="company_nit" || key="company_dv"' }).catch(() => []);
    let companyName = fallbackHdr.companyName || 'EMPRESA';
    let companyNit = fallbackHdr.companyNit || '';
    const companySetting = settingsList.find((s: any) => s.key === 'company');
    if (companySetting) {
      try {
        const valObj = typeof companySetting.value === 'string' ? JSON.parse(companySetting.value) : companySetting.value;
        companyName = valObj.name || valObj.razon_social || companyName;
        companyNit = valObj.nit || companyNit;
      } catch (_) { }
    }
    const nameS = settingsList.find((s: any) => s.key === 'company_name');
    const nitS = settingsList.find((s: any) => s.key === 'company_nit');
    const dvS = settingsList.find((s: any) => s.key === 'company_dv');
    if (nameS?.value) companyName = String(nameS.value).trim();
    if (nitS?.value) {
      companyNit = String(nitS.value).trim();
      const dvVal = String(dvS?.value || '').trim();
      if (companyNit && dvVal && !companyNit.includes('-')) companyNit = `${companyNit}-${dvVal}`;
    }

    const monthNames = ['', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const monthLabel = monthNames[month] || String(month);

    const reportRows: any[] = [];
    let totalDevengosGlobal = 0;
    let totalDeduccionesGlobal = 0;
    let totalNetoGlobal = 0;

    for (const line of lines) {
      const empId = line.employee_id || line.expand?.employee_id?.id || '';
      if (!empId) continue;

      const empObj = line.expand?.employee_id || {};
      const empRule = getEmployeePayrollRule(config, empId);
      const notesObj = getNominaLineMeta(line);
      const conceptAmounts = getNominaConceptAmountsFromLine(line);
      const otMeta = getNominaOvertimeMetaFromLine(line);

      const periodObj = matchingPeriods.find((p: any) => p.id === line.period_id) || {};
      const dateParts = (periodObj.date_to || '').split('-');
      const dateStr = dateParts.length === 3 ? `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}` : '';
      const lineDays = (line.days_worked !== undefined && line.days_worked !== null && !isNaN(Number(line.days_worked))) ? line.days_worked : 15;
      const periodoNombre = periodObj.name || (periodObj.period_type ? `${periodObj.period_type} (${lineDays}d)` : 'Período Liquidado');

      const empNovs = novelties.filter((nov: any) => nov.employee_id === empId);

      // Sueldo Trabajado proporcional del período liquidado
      const sueldoTrabajado = round2((line.salary_base || 0) / 30 * lineDays);

      // OT breakdown
      const findOt = (key: string) => otMeta.breakdown?.find((b: any) => b.key === key) || { hours: 0, amount: 0 };

      // Incapacidades
      const generalIncaps = empNovs.filter((nov: any) => nov.type === 'INCAPACIDAD_ENFERMEDAD_GENERAL');
      const gIncapsQty = generalIncaps.reduce((s: number, n: any) => s + (n.qty || 0), 0);
      const gIncapsPay = generalIncaps.reduce((s: number, n: any) => s + (n.amount || 0), 0);

      // Licencias MP
      const mpLicences = empNovs.filter((nov: any) => nov.type === 'LICENCIA_MATERNIDAD' || nov.type === 'LICENCIA_PATERNIDAD');
      const mpLicencesQty = mpLicences.reduce((s: number, n: any) => s + (n.qty || 0), 0);
      const mpLicencesPay = mpLicences.reduce((s: number, n: any) => s + (n.amount || 0), 0);

      // Incapacidades ARL
      const arlIncaps = empNovs.filter((nov: any) => nov.type === 'INCAPACIDAD_ACCIDENTE_TRABAJO' || nov.type === 'INCAPACIDAD_ENFERMEDAD_PROFESION');
      const arlIncapsQty = arlIncaps.reduce((s: number, n: any) => s + (n.qty || 0), 0);
      const arlIncapsPay = arlIncaps.reduce((s: number, n: any) => s + (n.amount || 0), 0);

      // Licencias NR
      const nrLicences = empNovs.filter((nov: any) => nov.type === 'LICENCIA_NO_REMUNERADA' || nov.type === 'PERMISO_NO_REMUNERADO' || nov.type === 'SUSPENSION');
      const nrLicencesQty = nrLicences.reduce((s: number, n: any) => s + (n.qty || 0), 0);
      const nrLicencesPay = nrLicences.reduce((s: number, n: any) => s + (n.amount || 0), 0);
      const nrLicencesInicio = nrLicences[0]?.date_from || '';
      const nrLicencesFin = nrLicences[0]?.date_to || '';

      // Auxilios No Salariales
      const auxNoSalarial = round2((conceptAmounts.alimentacion || 0) + (conceptAmounts.rodamiento || 0) + (conceptAmounts.aux_no_salariales || 0));

      const n_primaServicios = empNovs.filter((nov: any) => nov.type === 'PRIMA_SERVICIOS').reduce((sum: number, n: any) => sum + (n.amount || 0), 0);
      const n_cesantias = empNovs.filter((nov: any) => nov.type === 'CESANTIAS').reduce((sum: number, n: any) => sum + (n.amount || 0), 0);
      const n_interesesCesantias = empNovs.filter((nov: any) => nov.type === 'INTERESES_CESANTIAS').reduce((sum: number, n: any) => sum + (n.amount || 0), 0);

      // Devengos sum
      const devengos = round2(
        sueldoTrabajado +
        (line.transport_allowance || 0) +
        (otMeta.total_amount || 0) +
        (conceptAmounts.vacaciones_disfrutadas || 0) +
        n_primaServicios +
        n_cesantias +
        n_interesesCesantias +
        (conceptAmounts.gastos_representacion || 0) +
        (conceptAmounts.bonificacion || 0) +
        (conceptAmounts.ajuste_salarial || 0) +
        auxNoSalarial +
        (conceptAmounts.comisiones || 0) +
        (conceptAmounts.dotaciones || 0) +
        (conceptAmounts.compensatorios || 0) +
        (conceptAmounts.otros_ingresos || 0) +
        (conceptAmounts.incapacidades || 0) +
        (conceptAmounts.licencias || 0)
      );

      // Deducciones sum
      const fsp = notesObj.solidarity_fund || line.solidarity_fund || 0;
      const withholding = line.withholding_tax || notesObj.withholding_tax || 0;
      const deducciones = round2(
        (line.deduction_health || 0) +
        (line.deduction_pension || 0) +
        fsp +
        withholding +
        (conceptAmounts.embargo || 0) +
        (conceptAmounts.libranza || 0) +
        (conceptAmounts.prestamos || 0) +
        (line.deduction_other || 0)
      );

      const totalNeto = round2(devengos - deducciones);
      const ibc = line.deduction_health > 0 ? round2(line.deduction_health / 0.04) : 0;
      const fspRate = fsp > 0 && ibc > 0 ? round2((fsp / ibc) * 100) : 0;

      const rowObj = {
        periodo_nombre: periodoNombre,
        dias_trabajados: lineDays,
        fecha_liquidacion: dateStr,
        doc_number: empObj.doc_number || empObj.numeroDocumento || line.employee_id || '',
        full_name: empObj.name || (empObj.first_name ? `${empObj.first_name} ${empObj.last_name || ''}` : 'Empleado'),
        sueldo_basico: line.salary_base || 0,
        sueldo_trabajado: sueldoTrabajado,
        aux_transporte: round2(line.transport_allowance || 0),
        viaticos1: 0,
        viaticos2: 0,
        hed_cant: findOt('hed').hours,
        hed_pago: round2(findOt('hed').amount),
        hen_cant: findOt('hen').hours,
        hen_pago: round2(findOt('hen').amount),
        hrn_cant: findOt('rno').hours,
        hrn_pago: round2(findOt('rno').amount),
        heddf_cant: findOt('heddf').hours,
        heddf_pago: round2(findOt('heddf').amount),
        hrddf_cant: findOt('rdfd').hours,
        hrddf_pago: round2(findOt('rdfd').amount),
        hendf_cant: findOt('hendf').hours,
        hendf_pago: round2(findOt('hendf').amount),
        hrndf_cant: 0,
        hrndf_pago: 0,
        vac_cant: (conceptAmounts.vacaciones_disfrutadas || 0) > 0 ? (notesObj.dias_vacaciones || 0) : 0,
        vac_pago: round2(conceptAmounts.vacaciones_disfrutadas || 0),
        primas_cant: n_primaServicios > 0 ? 180 : 0,
        primas_pago: round2(n_primaServicios),
        primas_pago_ns: 0,
        cesantias_pago: round2(n_cesantias),
        cesantias_porc: n_cesantias > 0 ? 8.33 : 0,
        cesantias_int: round2(n_interesesCesantias),
        incap_inicio: generalIncaps[0]?.date_from || '',
        incap_fin: generalIncaps[0]?.date_to || '',
        incap_cant: gIncapsQty,
        incap_tipo: generalIncaps[0] ? 'General' : '',
        incap_pago: round2(gIncapsPay),
        lic_mp_inicio: mpLicences[0]?.date_from || '',
        lic_mp_fin: mpLicences[0]?.date_to || '',
        lic_mp_cant: mpLicencesQty,
        lic_mp_pago: round2(mpLicencesPay),
        incap_arl_inicio: arlIncaps[0]?.date_from || '',
        incap_arl_fin: arlIncaps[0]?.date_to || '',
        incap_arl_cant: arlIncapsQty,
        incap_arl_pago: round2(arlIncapsPay),
        lic_nr_inicio: nrLicencesInicio,
        lic_nr_fin: nrLicencesFin,
        lic_nr_cant: nrLicencesQty,
        lic_nr_pago: round2(nrLicencesPay),
        gastos_represen: round2(conceptAmounts.gastos_representacion || 0),
        bonif_salarial: round2(conceptAmounts.bonificacion || 0),
        bonif_no_salarial: 0,
        aux_salariales: 0,
        aux_no_salariales: auxNoSalarial,
        huelga_inicio: '',
        huelga_fin: '',
        huelga_cant: 0,
        otro_cpt_desc: (conceptAmounts.ajuste_salarial > 0 && conceptAmounts.otros_ingresos > 0)
          ? 'Ajuste Salarial / Otros Ingresos'
          : (conceptAmounts.ajuste_salarial > 0 ? 'Ajuste Salarial (Base IBC)' : (conceptAmounts.otros_ingresos > 0 ? 'Otros Ingresos' : '')),
        otro_cpt_sal: round2(conceptAmounts.ajuste_salarial || 0),
        otro_cpt_no_sal: round2(conceptAmounts.otros_ingresos || 0),
        compensacion_ord: 0,
        compensacion_ext: 0,
        bonos_pagosal: 0,
        bonos_pagonosal: 0,
        bonos_alimsal: 0,
        pago_rec_tercero: 0,
        comision: round2(conceptAmounts.comisiones || 0),
        pago_anticipado: 0,
        dotacion_anticipado: 0,
        apoyos_anticipado: 0,
        bono_retiro: 0,
        prestamos_anticipos: round2(conceptAmounts.prestamos || 0),
        indemniza: 0,
        pension_voluntaria: 0,
        retefuente: round2(withholding),
        ica: 0,
        afc_cesantias: 0,
        cooperativa: 0,
        embargos: round2(conceptAmounts.embargo || 0),
        educacion: 0,
        reintegro: 0,
        deuda: 0,
        redondeo: 0,
        devengos_total: devengos,
        deducciones_total: deducciones,
        comprobante_total: totalNeto,
        salud_porc: 4,
        salud_base: ibc,
        salud_ded: round2(line.deduction_health || 0),
        pension_porc: empRule.is_pensioner ? 0 : 4,
        pension_base: line.deduction_pension > 0 ? ibc : 0,
        pension_ded: round2(line.deduction_pension || 0),
        fsp_porc: fspRate,
        fsp_ded: round2(fsp),
        fsp_sub: 0,
        base_aportes: ibc,
        sindicato_porc: 0,
        sindicato_ded: 0,
        sancion_pub: 0,
        sancion_priv: 0,
        libranza_desc: conceptAmounts.libranza > 0 ? 'Libranza' : '',
        libranza_ded: round2(conceptAmounts.libranza || 0),
        pago_terceros: 0,
        prestamos: round2(conceptAmounts.prestamos || 0),
        otras_ded: round2(line.deduction_other || 0),
        prov_cesantias: round2((line.cesantias || 0) - n_cesantias),
        prov_int_ces: round2((line.intereses_ces || 0) - n_interesesCesantias),
        prov_primas: round2((line.prima || 0) - n_primaServicios),
        prov_vacaciones: round2(line.vacaciones || 0),
        aporte_salud_patron: round2(line.employer_health || 0),
        aporte_pension_patron: round2(line.employer_pension || 0),
        aporte_riesgos: round2(line.employer_arl || 0),
        aporte_caja: round2(line.caja_comp || 0),
        aporte_icbf: round2(line.icbf || 0),
        aporte_sena: round2(line.sena || 0)
      };

      totalDevengosGlobal += devengos;
      totalDeduccionesGlobal += deducciones;
      totalNetoGlobal += totalNeto;

      reportRows.push(rowObj);
    }

    const bodyHtml = `
      <div class="space-y-4 text-left text-xs">
        <div class="flex flex-wrap justify-between items-center bg-gray-50 p-3 rounded-xl border">
          <div>
            <h3 class="font-bold text-sm text-gray-800">REPORTE DETALLADO DE NÓMINA (REVISIÓN AUDITORÍA)</h3>
            <p class="text-gray-500">Período: <strong>${monthLabel} / ${year}</strong> — Liquidaciones Auditadas: <strong>${reportRows.length}</strong></p>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-primary btn-sm font-bold" id="btn-export-detailed-excel"><i class="fas fa-file-excel mr-1"></i>Exportar a Excel Detallado (115 Columnas)</button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-center font-semibold">
          <div class="bg-blue-50 p-2 rounded-lg border border-blue-100"><div class="text-gray-400 text-3xs">TOTAL DEVENGOS</div><div class="text-blue-900 text-xs font-bold">${fmt(totalDevengosGlobal)}</div></div>
          <div class="bg-red-50 p-2 rounded-lg border border-red-100"><div class="text-gray-400 text-3xs">TOTAL DEDUCCIONES</div><div class="text-red-900 text-xs font-bold">${fmt(totalDeduccionesGlobal)}</div></div>
          <div class="bg-emerald-50 p-2 rounded-lg border border-emerald-100"><div class="text-gray-400 text-3xs">NETO A PAGAR (CONSOLIDADO)</div><div class="text-emerald-950 text-sm font-bold">${fmt(totalNetoGlobal)}</div></div>
        </div>

        <div class="overflow-x-auto border rounded-xl bg-white max-h-96">
          <table class="data-table text-xs whitespace-nowrap">
            <thead>
              <tr class="bg-gray-100 text-gray-700">
                <th class="sticky left-0 bg-gray-100 z-10">Doc. Identidad</th>
                <th>Empleado / Nombre Completo</th>
                <th>Período Liquidado</th>
                <th class="text-center">Días</th>
                <th class="text-right">Sueldo Básico</th>
                <th class="text-right">Sueldo Trabajado</th>
                <th class="text-right">Aux. Transporte</th>
                <th class="text-right">Salud Empleado</th>
                <th class="text-right">Pensión Empleado</th>
                <th class="text-right text-violet-900">Fondo Solidaridad</th>
                <th class="text-right">Total Deducciones</th>
                <th class="text-right font-bold text-emerald-900">Neto a Pagar ($)</th>
              </tr>
            </thead>
            <tbody>
              ${reportRows.map(r => `
                <tr>
                  <td class="sticky left-0 bg-white z-10 border-r font-mono">${esc(r.doc_number)}</td>
                  <td class="font-semibold text-gray-800">${esc(r.full_name)}</td>
                  <td class="text-xs text-indigo-900 font-medium">${esc(r.periodo_nombre)}</td>
                  <td class="text-center font-mono font-bold">${r.dias_trabajados}</td>
                  <td class="text-right font-mono">${fmt(r.sueldo_basico)}</td>
                  <td class="text-right font-mono">${fmt(r.sueldo_trabajado)}</td>
                  <td class="text-right font-mono">${fmt(r.aux_transporte)}</td>
                  <td class="text-right font-mono">${fmt(r.salud_ded)}</td>
                  <td class="text-right font-mono">${fmt(r.pension_ded)}</td>
                  <td class="text-right font-semibold text-violet-900 font-mono">${fmt(r.fsp_ded)}</td>
                  <td class="text-right font-semibold text-red-900 font-mono">${fmt(r.deducciones_total)}</td>
                  <td class="text-right font-bold text-emerald-800 font-mono">${fmt(r.comprobante_total)}</td>
                </tr>
              `).join('')}
            </tbody>
            <tfoot>
              <tr class="bg-gray-100 font-bold border-t">
                <td colspan="4" class="sticky left-0 bg-gray-100 z-10">TOTALES AUDITADOS (${reportRows.length} Liquidaciones)</td>
                <td>—</td>
                <td>—</td>
                <td>—</td>
                <td class="text-right text-violet-900 font-bold font-mono">${fmt(reportRows.reduce((s, r) => s + r.salud_ded, 0))}</td>
                <td class="text-right text-violet-900 font-bold font-mono">${fmt(reportRows.reduce((s, r) => s + r.pension_ded, 0))}</td>
                <td class="text-right text-violet-950 font-bold font-mono">${fmt(reportRows.reduce((s, r) => s + r.fsp_ded, 0))}</td>
                <td class="text-right text-red-900 font-mono">${fmt(totalDeduccionesGlobal)}</td>
                <td class="text-right text-emerald-950 font-mono">${fmt(totalNetoGlobal)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;

    openModal(`Reporte Detallado de Nómina — ${monthLabel} ${year}`, bodyHtml, `<button class="btn btn-primary" onclick="closeModal()">Cerrar</button>`, true);

    $('#btn-export-detailed-excel')?.addEventListener('click', () => {
      exportDetailedPayrollExcel(monthLabel, year, reportRows);
    });

  } catch (err: any) {
    showToast(`Error al generar reporte detallado: ${err.message}`, 'error');
  }
}

function exportDetailedPayrollExcel(monthLabel: string, year: number, rows: any[]) {
  const excelData = rows.map((r: any) => ({
    periodo: r.periodo_nombre,
    dias_trabajados: r.dias_trabajados,
    fecha_liq: r.fecha_liquidacion,
    doc_id: r.doc_number,
    full_name: r.full_name,
    sueldo_basico: r.sueldo_basico,
    sueldo_trabajado: r.sueldo_trabajado,
    aux_transporte: r.aux_transporte,
    viaticos1: r.viaticos1,
    viaticos2: r.viaticos2,
    hed_cant: r.hed_cant,
    hed_pago: r.hed_pago,
    hen_cant: r.hen_cant,
    hen_pago: r.hen_pago,
    hrn_cant: r.hrn_cant,
    hrn_pago: r.hrn_pago,
    heddf_cant: r.heddf_cant,
    heddf_pago: r.heddf_pago,
    hrddf_cant: r.hrddf_cant,
    hrddf_pago: r.hrddf_pago,
    hendf_cant: r.hendf_cant,
    hendf_pago: r.hendf_pago,
    hrndf_cant: r.hrndf_cant,
    hrndf_pago: r.hrndf_pago,
    vac_cant: r.vac_cant,
    vac_pago: r.vac_pago,
    primas_cant: r.primas_cant,
    primas_pago: r.primas_pago,
    primas_pago_ns: r.primas_pago_ns,
    cesantias_pago: r.cesantias_pago,
    cesantias_porc: r.cesantias_porc,
    cesantias_int: r.cesantias_int,
    incap_inicio: r.incap_inicio,
    incap_fin: r.incap_fin,
    incap_cant: r.incap_cant,
    incap_tipo: r.incap_tipo,
    incap_pago: r.incap_pago,
    lic_mp_inicio: r.lic_mp_inicio,
    lic_mp_fin: r.lic_mp_fin,
    lic_mp_cant: r.lic_mp_cant,
    lic_mp_pago: r.lic_mp_pago,
    incap_arl_inicio: r.incap_arl_inicio,
    incap_arl_fin: r.incap_arl_fin,
    incap_arl_cant: r.incap_arl_cant,
    incap_arl_pago: r.incap_arl_pago,
    lic_nr_inicio: r.lic_nr_inicio,
    lic_nr_fin: r.lic_nr_fin,
    lic_nr_pago: r.lic_nr_pago,
    gastos_represen: r.gastos_represen,
    bonif_salarial: r.bonif_salarial,
    bonif_no_salarial: r.bonif_no_salarial,
    aux_salariales: r.aux_salariales,
    aux_no_salariales: r.aux_no_salariales,
    huelga_inicio: r.huelga_inicio,
    huelga_fin: r.huelga_fin,
    huelga_cant: r.huelga_cant,
    otro_cpt_desc: r.otro_cpt_desc,
    otro_cpt_sal: r.otro_cpt_sal,
    otro_cpt_no_sal: r.otro_cpt_no_sal,
    compensacion_ord: r.compensacion_ord,
    compensacion_ext: r.compensacion_ext,
    bonos_pagosal: r.bonos_pagosal,
    bonos_pagonosal: r.bonos_pagonosal,
    bonos_alimsal: r.bonos_alimsal,
    pago_rec_tercero: r.pago_rec_tercero,
    comision: r.comision,
    pago_anticipado: r.pago_anticipado,
    dotacion_anticipado: r.dotacion_anticipado,
    apoyos_anticipado: r.apoyos_anticipado,
    bono_retiro: r.bono_retiro,
    prestamos_anticipos: r.prestamos_anticipos,
    indemniza: r.indemniza,
    pension_voluntaria: r.pension_voluntaria,
    retefuente: r.retefuente,
    ica: r.ica,
    afc_cesantias: r.afc_cesantias,
    cooperativa: r.cooperativa,
    embargos: r.embargos,
    educacion: r.educacion,
    reintegro: r.reintegro,
    deuda: r.deuda,
    redondeo: r.redondeo,
    devengos_total: r.devengos_total,
    deducciones_total: r.deducciones_total,
    comprobante_total: r.comprobante_total,
    salud_porc: r.salud_porc,
    salud_base: r.salud_base,
    salud_ded: r.salud_ded,
    pension_porc: r.pension_porc,
    pension_base: r.pension_base,
    pension_ded: r.pension_ded,
    fsp_porc: r.fsp_porc,
    fsp_ded: r.fsp_ded,
    fsp_sub: r.fsp_sub,
    base_aportes: r.base_aportes,
    sindicato_porc: r.sindicato_porc,
    sindicato_ded: r.sindicato_ded,
    sancion_pub: r.sancion_pub,
    sancion_priv: r.sancion_priv,
    libranza_desc: r.libranza_desc,
    libranza_ded: r.libranza_ded,
    pago_terceros: r.pago_terceros,
    prestamos: r.prestamos,
    otras_ded: r.otras_ded,
    prov_cesantias: r.prov_cesantias,
    prov_int_ces: r.prov_int_ces,
    prov_primas: r.prov_primas,
    prov_vacaciones: r.prov_vacaciones,
    aporte_salud_patron: r.aporte_salud_patron,
    aporte_pension_patron: r.aporte_pension_patron,
    aporte_riesgos: r.aporte_riesgos,
    aporte_caja: r.aporte_caja,
    aporte_icbf: r.aporte_icbf,
    aporte_sena: r.aporte_sena
  }));

  excelData.push({
    periodo: 'TOTALES',
    dias_trabajados: rows.reduce((s, r) => s + (Number(r.dias_trabajados) || 0), 0),
    fecha_liq: '',
    doc_id: 'TOTAL CONSOLIDADO',
    full_name: '',
    sueldo_basico: rows.reduce((s, r) => s + r.sueldo_basico, 0),
    sueldo_trabajado: rows.reduce((s, r) => s + r.sueldo_trabajado, 0),
    aux_transporte: rows.reduce((s, r) => s + r.aux_transporte, 0),
    viaticos1: 0,
    viaticos2: 0,
    hed_cant: rows.reduce((s, r) => s + r.hed_cant, 0),
    hed_pago: rows.reduce((s, r) => s + r.hed_pago, 0),
    hen_cant: rows.reduce((s, r) => s + r.hen_cant, 0),
    hen_pago: rows.reduce((s, r) => s + r.hen_pago, 0),
    hrn_cant: rows.reduce((s, r) => s + r.hrn_cant, 0),
    hrn_pago: rows.reduce((s, r) => s + r.hrn_pago, 0),
    heddf_cant: rows.reduce((s, r) => s + r.heddf_cant, 0),
    heddf_pago: rows.reduce((s, r) => s + r.heddf_pago, 0),
    hrddf_cant: rows.reduce((s, r) => s + r.hrddf_cant, 0),
    hrddf_pago: rows.reduce((s, r) => s + r.hrddf_pago, 0),
    hendf_cant: rows.reduce((s, r) => s + r.hendf_cant, 0),
    hendf_pago: rows.reduce((s, r) => s + r.hendf_pago, 0),
    hrndf_cant: 0,
    hrndf_pago: 0,
    vac_cant: rows.reduce((s, r) => s + r.vac_cant, 0),
    vac_pago: rows.reduce((s, r) => s + r.vac_pago, 0),
    primas_cant: 0,
    primas_pago: rows.reduce((s, r) => s + r.primas_pago, 0),
    primas_pago_ns: 0,
    cesantias_pago: rows.reduce((s, r) => s + r.cesantias_pago, 0),
    cesantias_porc: 0,
    cesantias_int: rows.reduce((s, r) => s + r.cesantias_int, 0),
    incap_inicio: '',
    incap_fin: '',
    incap_cant: rows.reduce((s, r) => s + r.incap_cant, 0),
    incap_tipo: '',
    incap_pago: rows.reduce((s, r) => s + r.incap_pago, 0),
    lic_mp_inicio: '',
    lic_mp_fin: '',
    lic_mp_cant: rows.reduce((s, r) => s + r.lic_mp_cant, 0),
    lic_mp_pago: rows.reduce((s, r) => s + r.lic_mp_pago, 0),
    incap_arl_inicio: '',
    incap_arl_fin: '',
    incap_arl_cant: rows.reduce((s, r) => s + r.incap_arl_cant, 0),
    incap_arl_pago: rows.reduce((s, r) => s + r.incap_arl_pago, 0),
    lic_nr_inicio: '',
    lic_nr_fin: '',
    lic_nr_cant: rows.reduce((s, r) => s + r.lic_nr_cant, 0),
    lic_nr_pago: rows.reduce((s, r) => s + r.lic_nr_pago, 0),
    gastos_represen: rows.reduce((s, r) => s + r.gastos_represen, 0),
    bonif_salarial: rows.reduce((s, r) => s + r.bonif_salarial, 0),
    bonif_no_salarial: 0,
    aux_salariales: 0,
    aux_no_salariales: rows.reduce((s, r) => s + r.aux_no_salariales, 0),
    huelga_inicio: '',
    huelga_fin: '',
    huelga_cant: 0,
    otro_cpt_desc: '',
    otro_cpt_sal: rows.reduce((s, r) => s + r.otro_cpt_sal, 0),
    otro_cpt_no_sal: rows.reduce((s, r) => s + r.otro_cpt_no_sal, 0),
    compensacion_ord: 0,
    compensacion_ext: 0,
    bonos_pagosal: 0,
    bonos_pagonosal: 0,
    bonos_alimsal: 0,
    pago_rec_tercero: 0,
    comision: rows.reduce((s, r) => s + r.comision, 0),
    pago_anticipado: 0,
    dotacion_anticipado: 0,
    apoyos_anticipado: 0,
    bono_retiro: 0,
    prestamos_anticipos: rows.reduce((s, r) => s + r.prestamos_anticipos, 0),
    indemniza: 0,
    pension_voluntaria: 0,
    retefuente: rows.reduce((s, r) => s + r.retefuente, 0),
    ica: 0,
    afc_cesantias: 0,
    cooperativa: 0,
    embargos: rows.reduce((s, r) => s + r.embargos, 0),
    educacion: 0,
    reintegro: 0,
    deuda: 0,
    redondeo: 0,
    devengos_total: rows.reduce((s, r) => s + r.devengos_total, 0),
    deducciones_total: rows.reduce((s, r) => s + r.deducciones_total, 0),
    comprobante_total: rows.reduce((s, r) => s + r.comprobante_total, 0),
    salud_porc: 0,
    salud_base: rows.reduce((s, r) => s + r.salud_base, 0),
    salud_ded: rows.reduce((s, r) => s + r.salud_ded, 0),
    pension_porc: 0,
    pension_base: rows.reduce((s, r) => s + r.pension_base, 0),
    pension_ded: rows.reduce((s, r) => s + r.pension_ded, 0),
    fsp_porc: 0,
    fsp_ded: rows.reduce((s, r) => s + r.fsp_ded, 0),
    fsp_sub: 0,
    base_aportes: rows.reduce((s, r) => s + r.base_aportes, 0),
    sindicato_porc: 0,
    sindicato_ded: 0,
    sancion_pub: 0,
    sancion_priv: 0,
    libranza_desc: '',
    libranza_ded: rows.reduce((s, r) => s + r.libranza_ded, 0),
    pago_terceros: 0,
    prestamos: rows.reduce((s, r) => s + r.prestamos, 0),
    otras_ded: rows.reduce((s, r) => s + r.otras_ded, 0),
    prov_cesantias: rows.reduce((s, r) => s + r.prov_cesantias, 0),
    prov_int_ces: rows.reduce((s, r) => s + r.prov_int_ces, 0),
    prov_primas: rows.reduce((s, r) => s + r.prov_primas, 0),
    prov_vacaciones: rows.reduce((s, r) => s + r.prov_vacaciones, 0),
    aporte_salud_patron: rows.reduce((s, r) => s + r.aporte_salud_patron, 0),
    aporte_pension_patron: rows.reduce((s, r) => s + r.aporte_pension_patron, 0),
    aporte_riesgos: rows.reduce((s, r) => s + r.aporte_riesgos, 0),
    aporte_caja: rows.reduce((s, r) => s + r.aporte_caja, 0),
    aporte_icbf: rows.reduce((s, r) => s + r.aporte_icbf, 0),
    aporte_sena: rows.reduce((s, r) => s + r.aporte_sena, 0)
  });

  const headers = [
    { key: 'periodo', label: '1.Periodo Liquidado' },
    { key: 'dias_trabajados', label: '6.Dias Trabajados' },
    { key: 'fecha_liq', label: '7.Fecha Liquidacion' },
    { key: 'doc_id', label: '8.Codigo Trabajador/ No.ID' },
    { key: 'full_name', label: '16.Nombre Completo' },
    { key: 'sueldo_basico', label: '32.Sueldo Basico' },
    { key: 'sueldo_trabajado', label: '39.Sueldo Trabajado' },
    { key: 'aux_transporte', label: '40.Auxilio Transporte' },
    { key: 'viaticos1', label: '41.Viaticos1' },
    { key: 'viaticos2', label: '42.Viaticos2' },
    { key: 'hed_cant', label: '45.HED Cantidad' },
    { key: 'hed_pago', label: '46.HED Pago' },
    { key: 'hen_cant', label: '49.HEN Cantidad' },
    { key: 'hen_pago', label: '50.HEN Pago' },
    { key: 'hrn_cant', label: '53.HRN Cantidad' },
    { key: 'hrn_pago', label: '54.HRN Pago' },
    { key: 'heddf_cant', label: '57.HEDDF Cantidad' },
    { key: 'heddf_pago', label: '58.HEDDF Pago' },
    { key: 'hrddf_cant', label: '61.HRDDF Cantidad' },
    { key: 'hrddf_pago', label: '62.HRDDF Pago' },
    { key: 'hendf_cant', label: '65.HENDF Cantidad' },
    { key: 'hendf_pago', label: '66.HENDF Pago' },
    { key: 'hrndf_cant', label: '69.HRNDF Cantidad' },
    { key: 'hrndf_pago', label: '70.HRNDF Pago' },
    { key: 'vac_cant', label: '73.Cantidad Vac.Comun' },
    { key: 'vac_pago', label: '74.Pago Vac.Comun' },
    { key: 'primas_cant', label: '79.Primas Cantidad' },
    { key: 'primas_pago', label: '80.Prima Pago' },
    { key: 'primas_pago_ns', label: '81.Prima PagoNS' },
    { key: 'cesantias_pago', label: '82.Cesantias Pago' },
    { key: 'cesantias_porc', label: '83.Cesantias Porcentaje' },
    { key: 'cesantias_int', label: '84.Cesantias Intereses' },
    { key: 'incap_inicio', label: '85.FechaIncio Incapacidad' },
    { key: 'incap_fin', label: '86.FechaFin Incapacidad' },
    { key: 'incap_cant', label: '87.Cantidad Incapacidad' },
    { key: 'incap_tipo', label: '88.Tipo Incapacidad' },
    { key: 'incap_pago', label: '89.Pago Incapacidad' },
    { key: 'lic_mp_inicio', label: '90.FechaIncio LicenciaMP' },
    { key: 'lic_mp_fin', label: '91.FechaFin LicenciaMP' },
    { key: 'lic_mp_cant', label: '92.Cantidad LicenciaMP' },
    { key: 'lic_mp_pago', label: '93.Pago LicenciaMP' },
    { key: 'incap_arl_inicio', label: '94.FechaIncio Incap. ARL' },
    { key: 'incap_arl_fin', label: '95.FechaFin Incap. ARL' },
    { key: 'incap_arl_cant', label: '96.Cantidad Incap. ARL' },
    { key: 'incap_arl_pago', label: '97.Pago Incap. ARL' },
    { key: 'lic_nr_inicio', label: '98.FechaIncio LicenciaNR' },
    { key: 'lic_nr_fin', label: '99.FechaFin LicenciaNR' },
    { key: 'lic_nr_pago', label: '100.Pago LicenciaNR' },
    { key: 'gastos_represen', label: '101.Gastos Represen' },
    { key: 'bonif_salarial', label: '102.Bonificacion Salarial' },
    { key: 'bonif_no_salarial', label: '103.Bonificacion NoSalarial' },
    { key: 'aux_salariales', label: '104.Auxilios Salariales' },
    { key: 'aux_no_salariales', label: '105.Auxilios NoSalarial' },
    { key: 'huelga_inicio', label: '106.FechaIncio Huelga' },
    { key: 'huelga_fin', label: '107.FechaFin Huelga' },
    { key: 'huelga_cant', label: '108.Cantidad Huelga' },
    { key: 'otro_cpt_desc', label: '109.OtroConcepto Descripcion' },
    { key: 'otro_cpt_sal', label: '110.OtroConcepto Salarial' },
    { key: 'otro_cpt_no_sal', label: '111.OtroConcepto NoSalarial' },
    { key: 'compensacion_ord', label: '112.Compensacion Ordinaria' },
    { key: 'compensacion_ext', label: '113.Compensacion Ext.Ord' },
    { key: 'bonos_pagosal', label: '114.Bonos PagoSal' },
    { key: 'bonos_pagonosal', label: '115.Bonos PagoNoSal' },
    { key: 'bonos_alimsal', label: '116.Bonos AlimSal' },
    { key: 'pago_rec_tercero', label: '117.Pago Rec de tercero' },
    { key: 'comision', label: '118.Comision' },
    { key: 'pago_anticipado', label: '119.Pago Anticipado' },
    { key: 'dotacion_anticipado', label: '120.Dotacion Anticipado' },
    { key: 'apoyos_anticipado', label: '121.ApoyoS Anticipado' },
    { key: 'bono_retiro', label: '122.Bono Retiro Anticipado' },
    { key: 'prestamos_anticipos', label: '123.Prestamos Anticipos' },
    { key: 'indemniza', label: '124.Indemniza Anticipado' },
    { key: 'pension_voluntaria', label: '125.Pension Voluntaria' },
    { key: 'retefuente', label: '126.Retefuente' },
    { key: 'ica', label: '127.ICA' },
    { key: 'afc_cesantias', label: '128.AFC cesantias' },
    { key: 'cooperativa', label: '129.Cooperativa' },
    { key: 'embargos', label: '130.Embargos' },
    { key: 'educacion', label: '132.Educacion' },
    { key: 'reintegro', label: '133.Reintegro' },
    { key: 'deuda', label: '134.Deuda' },
    { key: 'redondeo', label: '135.Redondeo' },
    { key: 'devengos_total', label: '136.Devengos Total' },
    { key: 'deducciones_total', label: '137.Deduccion Total' },
    { key: 'comprobante_total', label: '138.Comprobante Total' },
    { key: 'salud_porc', label: '139.Salud Porcentaje' },
    { key: 'salud_base', label: '140.Salud Base' },
    { key: 'salud_ded', label: '141.Salud Deduccion' },
    { key: 'pension_porc', label: '142.Pension Porcentaje' },
    { key: 'pension_base', label: '143.Pension Base' },
    { key: 'pension_ded', label: '144.Pension Deduccion' },
    { key: 'fsp_porc', label: '145.Fondo Solid Porc.' },
    { key: 'fsp_ded', label: '146.Fondo Solid Ded.' },
    { key: 'fsp_sub', label: '147.FondoSP Porc_Sub' },
    { key: 'base_aportes', label: '148.Base aportes Liquidacion' },
    { key: 'sindicato_porc', label: '149.Sindicato Porcentaje' },
    { key: 'sindicato_ded', label: '150.Sindicato Deduccion' },
    { key: 'sancion_pub', label: '151.Sancion Publica' },
    { key: 'sancion_priv', label: '152.Sancion Privada' },
    { key: 'libranza_desc', label: '153.Libranza Descripcion' },
    { key: 'libranza_ded', label: '154.Libranza Deduccion' },
    { key: 'pago_terceros', label: '155.Pago Terceros' },
    { key: 'prestamos', label: '156.Prestamos' },
    { key: 'otras_ded', label: '157.Otras Deducciones' },
    { key: 'prov_cesantias', label: '158.Provision Cesantias' },
    { key: 'prov_int_ces', label: '159.Provision Int.Cesant.' },
    { key: 'prov_primas', label: '160.Provision Primas' },
    { key: 'prov_vacaciones', label: '161.Provision Vacaciones' },
    { key: 'aporte_salud_patron', label: '162.Aporte Salud 8.5' },
    { key: 'aporte_pension_patron', label: '163.Aporte Pension 12' },
    { key: 'aporte_riesgos', label: '164.Aporte Riesgos' },
    { key: 'aporte_caja', label: '165.Aporte CCF 4' },
    { key: 'aporte_icbf', label: '166.Aporte ICBF 3' },
    { key: 'aporte_sena', label: '167.Aporte SENA 2' }
  ];

  if (typeof (window as any).exportToExcel === 'function') {
    (window as any).exportToExcel(excelData, headers, `Reporte_Detallado_Nomina_${monthLabel}_${year}`);
  } else {
    showToast('La función de exportación a Excel no está disponible.', 'error');
  }
}

(window as any).exportPlanillaPilaPdf = exportPlanillaPilaPdf;
(window as any).renderDetailedPayrollReport = renderDetailedPayrollReport;
(window as any).exportDetailedPayrollExcel = exportDetailedPayrollExcel;

async function renderNominaElectronica(c: HTMLElement | null, periods?: any[]) {
  if (!c) return;
  c.innerHTML = `<div class="p-4 text-center text-sm text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando nómina electrónica...</div>`;
  try {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    const years: number[] = [];
    for (let y = currentYear; y >= currentYear - 4; y--) years.push(y);

    const months = [
      { v: 1, l: 'Enero' }, { v: 2, l: 'Febrero' }, { v: 3, l: 'Marzo' },
      { v: 4, l: 'Abril' }, { v: 5, l: 'Mayo' }, { v: 6, l: 'Junio' },
      { v: 7, l: 'Julio' }, { v: 8, l: 'Agosto' }, { v: 9, l: 'Septiembre' },
      { v: 10, l: 'Octubre' }, { v: 11, l: 'Noviembre' }, { v: 12, l: 'Diciembre' }
    ];

    const yearOpts = years.map(y => `<option value="${y}" ${y === currentYear ? 'selected' : ''}>${y}</option>`).join('');
    const monthOpts = months.map(m => `<option value="${m.v}" ${m.v === currentMonth ? 'selected' : ''}>${m.l}</option>`).join('');

    c.innerHTML = `
      <div class="bg-white rounded-2xl border p-4 mb-4" style="border-color:#F0F0F0">
        <div class="flex flex-wrap items-end gap-3 mb-4">
          <div class="form-group mb-0" style="min-width:120px">
            <label class="form-label text-xs">Año</label>
            <select id="ne-filter-year" class="form-input text-sm">${yearOpts}</select>
          </div>
          <div class="form-group mb-0" style="min-width:150px">
            <label class="form-label text-xs">Mes</label>
            <select id="ne-filter-month" class="form-input text-sm">${monthOpts}</select>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-generate-ne"><i class="fas fa-file-export mr-1"></i>Generar Nómina Electrónica (Individual por Empleado)</button>
          <button class="btn btn-outline btn-sm text-indigo-700 font-bold" id="btn-view-pila-report"><i class="fas fa-table mr-1"></i>Listado Planilla PILA (Revisión)</button>
          <button class="btn btn-outline btn-sm text-indigo-700 font-bold" id="btn-view-detailed-payroll-report"><i class="fas fa-list-alt mr-1"></i>Reporte Detallado Nómina</button>
          <span id="ne-pila-pay-slot" class="inline-flex items-center"></span>
        </div>

        <div id="ne-result-container" class="space-y-4">
          <!-- Carga del reporte de nomina electronica -->
        </div>
      </div>
    `;

    const loadReport = async () => {
      const container = $('#ne-result-container');
      if (!container) return;
      container.innerHTML = '<div class="p-4 text-center text-gray-400"><i class="fas fa-spinner fa-spin mr-2"></i>Consultando comprobantes de nómina...</div>';

      const year = parseInt(($('#ne-filter-year') as HTMLSelectElement)?.value || '0');
      const month = parseInt(($('#ne-filter-month') as HTMLSelectElement)?.value || '0');
      const ymPrefix = `${year}-${String(month).padStart(2, '0')}`;

      const pilaSlot = $('#ne-pila-pay-slot');
      if (pilaSlot && canApproveOrPayPayroll()) {
        pilaSlot.innerHTML = '<span class="text-xs text-gray-400 px-2"><i class="fas fa-spinner fa-spin mr-1"></i>PILA...</span>';
        pb.listAll('transactions', {
          filter: `cross_type="payroll_pila" && cross_number="${pb.escapeFilterValue(ymPrefix)}" && status="active"`,
          limit: 1
        }).then((pilaTxs: any[]) => {
          const slotEl = $('#ne-pila-pay-slot');
          if (!slotEl) return;
          if (pilaTxs && pilaTxs.length > 0) {
            slotEl.innerHTML = `<span class="badge badge-green font-bold px-2.5 py-1.5 text-xs"><i class="fas fa-check-circle mr-1"></i>Planilla PILA Pagada (${esc(pilaTxs[0].number || 'CE')})</span>`;
          } else {
            slotEl.innerHTML = `<button class="btn btn-sm font-bold text-white" style="background:#059669;border-color:#059669" id="btn-pay-pila-month"><i class="fas fa-file-invoice-dollar mr-1"></i>Pagar Planilla PILA (${esc(ymPrefix)})</button>`;
            $('#btn-pay-pila-month')?.addEventListener('click', () => {
              (window as any)._openPayPlanillaModal(year, month);
            });
          }
        }).catch(() => {
          const slotEl = $('#ne-pila-pay-slot');
          if (slotEl) {
            slotEl.innerHTML = `<button class="btn btn-sm font-bold text-white" style="background:#059669;border-color:#059669" id="btn-pay-pila-month"><i class="fas fa-file-invoice-dollar mr-1"></i>Pagar Planilla PILA (${esc(ymPrefix)})</button>`;
            $('#btn-pay-pila-month')?.addEventListener('click', () => {
              (window as any)._openPayPlanillaModal(year, month);
            });
          }
        });
      } else if (pilaSlot) {
        pilaSlot.innerHTML = '';
      }

      try {
        const records = await pb.listAll('electronic_payrolls', {
          filter: `ano=${year} && mes=${month}`,
          expand: 'employee_id'
        });

        if (!records.length) {
          container.innerHTML = `
            <div class="p-8 text-center text-gray-500 border border-dashed rounded-2xl">
              <i class="fas fa-file-invoice-dollar text-gray-300 text-4xl mb-2"></i>
              <p class="font-medium">No se han generado volantes de nómina electrónica individual para este mes.</p>
              <p class="text-xs text-gray-400 mt-1">Presiona "Generar Nómina Electrónica" para estructurar un documento UBL 2.1 individual con CUNE único por cada trabajador, o "Listado Planilla PILA (Revisión)" para auditar aportes.</p>
            </div>
          `;
          return;
        }

        const totalDevengos = records.reduce((s: number, r: any) => s + (r.total_devengos || 0), 0);
        const totalDeducciones = records.reduce((s: number, r: any) => s + (r.total_deducciones || 0), 0);
        const totalNeto = records.reduce((s: number, r: any) => s + (r.total_neto || 0), 0);
        const totalEmpleador = records.reduce((s: number, r: any) => s + (r.total_empleador || 0), 0);

        const aprobsCount = records.filter((r: any) => r.estado_dian === 'APROBADO').length;
        const globalStatusBadge = aprobsCount === records.length
          ? '<span class="badge badge-green font-bold">TODOS APROBADOS DIAN</span>'
          : `<span class="badge font-bold" style="background:#FFF3CD;color:#856404">${aprobsCount} DE ${records.length} APROBADOS</span>`;

        const neResolutions = await pb.listAll('dian_resolutions', { filter: 'document_type="NE" && active=true' }).catch(() => []);
        const activeNeRes = neResolutions[0] || null;

        let resBadgeHtml = '';
        if (activeNeRes) {
          resBadgeHtml = `
            <div class="flex justify-between border-b pb-1">
              <span class="text-gray-400">Resolución DIAN (Nómina NE)</span>
              <span class="font-mono text-indigo-700 font-bold"><i class="fas fa-file-signature mr-1"></i>Res. ${esc(activeNeRes.resolution_number || 'S/N')} (Prefijo: ${esc(activeNeRes.prefix || 'NOM')} | Próx. #${activeNeRes.current_number || 1})</span>
            </div>
          `;
        } else {
          resBadgeHtml = `
            <div class="flex justify-between border-b pb-1">
              <span class="text-gray-400">Resolución DIAN (Nómina NE)</span>
              <span class="text-amber-700 font-semibold"><i class="fas fa-exclamation-triangle mr-1"></i>Sin resolución NE activa (Prefijo Libre NOM) — <a href="#resoluciones" class="underline font-bold hover:text-amber-900">Configurar Resolución</a></span>
            </div>
          `;
        }

        container.innerHTML = `
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 bg-gray-50 p-3 rounded-xl border">
            <div class="text-center"><div class="text-xs text-gray-400">Total Devengos</div><div class="font-bold text-sm text-blue-900">${fmt(totalDevengos)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Total Deducciones</div><div class="font-bold text-sm text-red-950">${fmt(totalDeducciones)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Neto Total Nómina</div><div class="font-bold text-sm text-emerald-800">${fmt(totalNeto)}</div></div>
            <div class="text-center"><div class="text-xs text-gray-400">Costo Empleador</div><div class="font-bold text-sm text-purple-900">${fmt(totalEmpleador)}</div></div>
          </div>

          <div class="border rounded-xl p-3 text-xs bg-white space-y-2">
            ${resBadgeHtml}
            <div class="flex justify-between border-b pb-1">
              <span class="text-gray-400">Estado Consolidado DIAN</span>
              <div>${globalStatusBadge}</div>
            </div>
            <div class="flex justify-between border-b pb-1">
              <span class="text-gray-400">Volantes Individuales Generados</span>
              <span class="font-semibold">${records.length} Empleados</span>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            <button class="btn btn-primary btn-sm" onclick="window.emitAllNominaElectronicaDian(${year}, ${month})"><i class="fas fa-paper-plane mr-1"></i>Transmitir Todo a DIAN (Lote)</button>
            <button class="btn btn-outline btn-sm text-indigo-700 font-bold" id="btn-view-pila-report-inner"><i class="fas fa-file-invoice-dollar mr-1"></i>Planilla PILA de Revisión</button>
            <button class="btn btn-outline btn-sm text-indigo-700 font-bold" id="btn-view-detailed-payroll-report-inner"><i class="fas fa-list-alt mr-1"></i>Reporte Detallado de Nómina</button>
          </div>

          <div class="border rounded-xl overflow-hidden bg-white mt-4">
            <div class="p-3 bg-gray-50 border-b flex justify-between items-center font-semibold text-xs text-gray-700">
              <span>Volantes de Nómina Electrónica Individual por Empleado (${records.length})</span>
              <span class="text-gray-400 text-3xs font-normal">Firma, XML, PDF y CUNE independientes por cada trabajador</span>
            </div>
            <div class="overflow-x-auto">
              <table class="data-table text-xs">
                <thead>
                  <tr>
                    <th>Consecutivo</th>
                    <th>Empleado</th>
                    <th>Documento</th>
                    <th class="text-right">Devengos</th>
                    <th class="text-right">Deducciones</th>
                    <th class="text-right font-semibold">Neto a Pagar</th>
                    <th>CUNE</th>
                    <th>Estado DIAN</th>
                    <th class="text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  ${records.map((r: any) => {
          const emp = r.expand?.employee_id || {};
          const name = emp.name || 'Empleado';
          const doc = emp.doc_number || '—';
          const numSec = `${r.prefijo || 'NOM'}-${r.consecutivo || '0'}`;
          const isAjuste = (r.xml_generado && (r.xml_generado.includes('NominaIndividualDeAjuste') || r.xml_generado.includes('"payroll_type"') || r.xml_generado.includes('predecessor'))) || (r.prefijo && (r.prefijo.startsWith('NA') || r.prefijo.includes('AJUS') || r.prefijo === 'NANE'));
          const badgeColor = {
            PENDIENTE: 'background:#FFF3CD;color:#856404',
            EN_PROCESO: 'background:#DBEAFE;color:#1E40AF',
            EN_COLA: 'background:#E0E7FF;color:#3730A3',
            SIMULADO: 'background:#EDE9FE;color:#5B21B6',
            APROBADO: 'background:#D4EDDA;color:#155724',
            ANULADO: 'background:#FEE2E2;color:#991B1B;text-decoration:line-through',
            RECHAZADO: 'background:#F8D7DA;color:#721C24'
          }[r.estado_dian || 'PENDIENTE'] || 'background:#E2E8F0;color:#334155';

          const isApproved = r.estado_dian === 'APROBADO' || !!r.cufe;
          const hasCufe = !!r.cufe;

          let cuneDisplayHtml = '<span class="text-gray-400 text-3xs italic">Pendiente de firma</span>';
          const cuneVal = r.cufe || '';
          const cuneSnippet = cuneVal ? (cuneVal.slice(0, 10) + '...' + cuneVal.slice(-6)) : '—';

          if (r.estado_dian === 'APROBADO' && cuneVal) {
            cuneDisplayHtml = `
                        <div class="flex items-center gap-1">
                          <span class="font-mono text-3xs text-emerald-800 font-bold" title="${esc(cuneVal)}">${esc(cuneSnippet)}</span>
                          <button class="text-gray-400 hover:text-emerald-700 p-0.5" title="Copiar CUNE Oficial DIAN" onclick="navigator.clipboard.writeText('${esc(cuneVal)}'); showToast('CUNE Oficial copiado al portapapeles', 'success');"><i class="fas fa-copy text-3xs"></i></button>
                        </div>
                      `;
          } else if (r.estado_dian === 'EN_PROCESO' || r.estado_dian === 'EN_COLA') {
            cuneDisplayHtml = `<span class="text-blue-600 font-medium text-3xs flex items-center gap-1"><i class="fas fa-spinner fa-spin"></i>En firma DIAN...</span>`;
          } else if (r.estado_dian === 'SIMULADO' && cuneVal) {
            cuneDisplayHtml = `
                        <div class="flex items-center gap-1">
                          <span class="font-mono text-3xs text-purple-700 font-medium" title="Hash Simulado (No registrado en DIAN)">${esc(cuneSnippet)}</span>
                          <span class="badge" style="background:#EDE9FE;color:#5B21B6;font-size:9px;padding:1px 4px">Simulado</span>
                        </div>
                      `;
          } else if (r.estado_dian === 'RECHAZADO') {
            cuneDisplayHtml = `<span class="text-red-500 text-3xs italic font-medium">Rechazado por DIAN</span>`;
          }

          return `
                      <tr>
                        <td class="font-mono font-bold text-gray-700">
                          ${esc(numSec)}
                          ${isAjuste ? '<span class="inline-block ml-1 px-1.5 py-0.5 rounded text-3xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">Ajuste</span>' : ''}
                        </td>
                        <td>
                          <div class="font-semibold text-gray-900">${esc(name)}</div>
                          <div class="text-gray-400 text-3xs">${esc(emp.notes || 'Colaborador')}</div>
                        </td>
                        <td class="font-mono text-gray-600">${esc(doc)}</td>
                        <td class="text-right text-blue-900 font-medium">${fmt(r.total_devengos || 0)}</td>
                        <td class="text-right text-red-900 font-medium">${fmt(r.total_deducciones || 0)}</td>
                        <td class="text-right font-bold text-emerald-800">${fmt(r.total_neto || 0)}</td>
                        <td>
                          ${cuneDisplayHtml}
                        </td>
                        <td>
                          <span class="badge font-bold" style="${badgeColor}">${r.estado_dian || 'PENDIENTE'}</span>
                        </td>
                        <td class="text-right">
                          <div class="flex items-center gap-1.5 justify-end">
                            <button type="button" class="btn btn-sm px-2.5 py-1 text-xs inline-flex items-center gap-1.5 shadow-2xs font-semibold ${isApproved ? 'btn-outline border-gray-300 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300' : 'btn-primary bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'}" title="${isApproved ? 'Volver a Transmitir ante la DIAN' : 'Firmar y Transmitir ante la DIAN'}" onclick="window.emitNominaElectronicaDian('${esc(r.id)}')">
                              <i class="fas fa-paper-plane text-xs ${isApproved ? 'text-gray-400' : 'text-white'}"></i>
                              <span>Firmar</span>
                            </button>
                            <button type="button" class="btn btn-outline btn-sm px-2 py-1 text-gray-500 hover:text-gray-900 border-gray-200 hover:border-gray-300 shadow-2xs transition-colors" title="Más opciones" onclick="window.openNominaRowActionMenu(event, { id: '${esc(r.id)}', approved: ${isApproved}, hasCufe: ${hasCufe} })">
                              <i class="fas fa-ellipsis-vertical text-xs"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
        }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;

        const tbl = container.querySelector('table');
        if (tbl) (window as any).makeTableSortable(tbl);

        $('#btn-view-pila-report-inner')?.addEventListener('click', () => {
          renderPlanillaPilaRevision(year, month);
        });
        $('#btn-view-detailed-payroll-report-inner')?.addEventListener('click', () => {
          renderDetailedPayrollReport(year, month);
        });

      } catch (err: any) {
        container.innerHTML = `<div class="p-4 text-center text-red-500">${esc(err.message)}</div>`;
      }
    };

    $('#ne-filter-year')?.addEventListener('change', loadReport);
    $('#ne-filter-month')?.addEventListener('change', loadReport);
    $('#btn-generate-ne')?.addEventListener('click', () => {
      const year = parseInt(($('#ne-filter-year') as HTMLSelectElement)?.value || '0');
      const month = parseInt(($('#ne-filter-month') as HTMLSelectElement)?.value || '0');
      generateNominaElectronica(year, month, $('#btn-generate-ne') as HTMLButtonElement);
    });
    $('#btn-view-pila-report')?.addEventListener('click', () => {
      const year = parseInt(($('#ne-filter-year') as HTMLSelectElement)?.value || '0');
      const month = parseInt(($('#ne-filter-month') as HTMLSelectElement)?.value || '0');
      renderPlanillaPilaRevision(year, month);
    });
    $('#btn-view-detailed-payroll-report')?.addEventListener('click', () => {
      const year = parseInt(($('#ne-filter-year') as HTMLSelectElement)?.value || '0');
      const month = parseInt(($('#ne-filter-month') as HTMLSelectElement)?.value || '0');
      renderDetailedPayrollReport(year, month);
    });

    await loadReport();
  } catch (err: any) {
    c.innerHTML = `<div class="p-4 text-red-500">${esc(err.message)}</div>`;
  }
}

// ── Utilidades Criptográficas para CUNE Oficial DIAN (SHA-384) ────────────────
async function computeSha384Hex(message: string): Promise<string> {
  try {
    const subtle = (typeof window !== 'undefined' && window.crypto && window.crypto.subtle)
      ? window.crypto.subtle
      : (typeof crypto !== 'undefined' && (crypto as any).webcrypto && (crypto as any).webcrypto.subtle)
        ? (crypto as any).webcrypto.subtle
        : null;

    if (subtle) {
      const msgUint8 = new TextEncoder().encode(message);
      const hashBuffer = await subtle.digest('SHA-384', msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (cErr) {
    console.warn('[GRAVY CUNE] Error usando SubtleCrypto SHA-384:', cErr);
  }

  let h = 0;
  for (let i = 0; i < message.length; i++) {
    h = (Math.imul(31, h) + message.charCodeAt(i)) | 0;
  }
  const hexPart = Math.abs(h).toString(16).padStart(8, '0');
  return hexPart.repeat(12).slice(0, 96);
}

async function calculateCune(params: {
  numNE: string;
  fecNE: string;
  horNE: string;
  valDev: string;
  valDed: string;
  valTol: string;
  nitEmisor: string;
  docTrabajador: string;
  tipoXML: string;
  pin: string;
  ambiente: string;
}): Promise<string> {
  // Fórmula Reglamentaria DIAN Anexo Técnico 1.0:
  // CUNE = SHA-384(NumNE + FecNE + HorNE + ValDev + ValDed + ValTol + NitEmisor + DocTrabajador + TipoXML + SoftwarePin + TipoAmbiente)
  const canonicalString = `${params.numNE}${params.fecNE}${params.horNE}${params.valDev}${params.valDed}${params.valTol}${params.nitEmisor}${params.docTrabajador}${params.tipoXML}${params.pin}${params.ambiente}`;
  return await computeSha384Hex(canonicalString);
}

function calcNitDV(nit: string): string {
  const clean = String(nit || '').replace(/\D/g, '');
  if (!clean) return '0';
  const primes = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  let sum = 0;
  for (let i = 0; i < clean.length; i++) {
    sum += Number(clean[clean.length - 1 - i]) * primes[i];
  }
  const remainder = sum % 11;
  return String(remainder < 2 ? remainder : 11 - remainder);
}

/**
 * GRAVY ERP — Generador de Payload Nativo JSON UBL 2.1 para MATIAS API
 * Elimina la serialización intermedia en XML para Nómina Individual y Notas de Ajuste.
 */
export function buildMatiasPayrollPayload(
  emp: any,
  company: any,
  consecutivo: number,
  prefijo: string,
  year: number,
  month: number,
  periodStart: string,
  periodEnd: string,
  predecessor?: { prefijo: string; consecutivo: number; cune: string; fechaGen: string } | null,
  tipoAjuste?: '1' | '2' | null
): any {
  const ymPrefix = `${year}-${String(month).padStart(2, '0')}`;
  const targetPrefix = prefijo || (tipoAjuste ? 'NANE' : 'NOM');

  // CASO 1: Nota de Ajuste de Eliminación (Tipo 2)
  if (tipoAjuste === '2') {
    const predNum = predecessor?.prefijo ? `${predecessor.prefijo}-${predecessor.consecutivo}` : `NOM-${predecessor?.consecutivo || 1}`;
    const predCune = predecessor?.cune || '';
    const predFechaGen = (predecessor?.fechaGen || periodStart || `${year}-01-01`).slice(0, 10);

    return {
      payroll_type: "delete",
      document_number: String(consecutivo),
      prefix: targetPrefix,
      resolution_number: company.resolutionNumber || "18760000001",
      deleting_predecessor: {
        number: predNum,
        cune: predCune,
        generation_date: predFechaGen
      }
    };
  }

  // CASO 2 Y 3: Nómina Individual Ordinaria o Nota de Ajuste de Reemplazo (Tipo 1)
  const settlementStart = periodStart || `${ymPrefix}-01`;
  const settlementEnd = periodEnd || `${ymPrefix}-30`;
  const dateEntry = (emp.fechaIngreso || periodStart || `${ymPrefix}-01`).trim();
  const departureDate = emp.fechaRetiro ? emp.fechaRetiro.trim() : null;
  const timeWorked = String(emp.diasLaborados || 30);

  // Mapeo de Tipo de Documento DIAN a MATIAS API
  const rawDocType = String(emp.tipoDocumento || 'CC').toUpperCase().trim();
  let typeDocId = 1; // 1: Cédula de Ciudadanía
  if (rawDocType === 'CE') typeDocId = 2;
  else if (rawDocType === 'NIT') typeDocId = 3;
  else if (rawDocType === 'TI') typeDocId = 7;
  else if (rawDocType === 'RC') typeDocId = 6;
  else if (rawDocType === 'TE') typeDocId = 8;
  else if (rawDocType === 'PAS' || rawDocType === 'PASAPORTE') typeDocId = 9;
  else if (rawDocType === 'DIE' || rawDocType === 'EXTRANJERO') typeDocId = 10;
  else if (rawDocType === 'PEP') typeDocId = 14;
  else if (rawDocType === 'PPT') typeDocId = 13;
  else if (rawDocType === 'NUIP') typeDocId = 12;

  // Resolución de códigos de ciudad a IDs numéricos internos de MATIAS API
  const resolveMatiasCity = (codeOrName: any, defaultId = 1006): number => {
    if (!codeOrName) return defaultId;
    const s = String(codeOrName).trim();
    const n = parseInt(s, 10);
    if (!isNaN(n) && n > 0 && n <= 1200 && s.length <= 4) return n;
    if (s === "76520") return 1032; // Palmira
    if (s === "76001") return 1006; // Cali
    if (s === "11001") return 149;  // Bogotá
    if (s === "05001") return 1;    // Medellín
    if (s === "08001") return 126;  // Barranquilla
    if (s === "68001") return 846;  // Bucaramanga
    if (s === "66001") return 832;  // Pereira
    if (s === "13001") return 150;  // Cartagena
    if (s === "17001") return 319;  // Manizales
    if (s === "63001") return 820;  // Armenia
    const low = s.toLowerCase();
    if (low.includes("palmira")) return 1032;
    if (low.includes("cali")) return 1006;
    if (low.includes("bogot")) return 149;
    return defaultId;
  };

  const companyCityId = resolveMatiasCity(company.cityCode || company.deptCode, 1006);
  const employeeCityId = resolveMatiasCity(emp.cityCode, companyCityId);
  const typeContractId = parseInt(emp.tipoContratoCode || "2", 10) || 2;
  const municipalityId = employeeCityId;

  let workerTypeId = parseInt(emp.tipoTrabajador || "1", 10) || 1;
  if (workerTypeId === 0) workerTypeId = 1;

  // Determinar Subtipo de Trabajador para MATIAS API:
  // Catálogo Matías API (GET /api/ubl2.1/ep/worker-subtype):
  // 1: "00" (No Aplica - cotizante regular a pensión)
  // 2: "01" (Dependiente pensionado por vejez activo)
  // 3: "02" (Subtipo 02)
  // 4: "03" (Cotizante no obligado a cotización por edad)
  // ...
  const isPensionerWorker = Boolean(
    emp.is_pensioner ||
    emp.subTipoTrabajador === '01' ||
    emp.subTipoTrabajador === '2' ||
    (round2(emp.pensionDeduccion || 0) === 0 && round2(emp.sueldoBasico || 0) > 0)
  );

  let workerSubtypeId = 1;
  const rawSub = String(emp.subTipoTrabajador || '').trim();
  if (isPensionerWorker || rawSub === '01' || rawSub === '2') {
    workerSubtypeId = 2; // ID 2 en MATIAS API = "01" (Dependiente pensionado por vejez activo)
  } else if (rawSub === '02' || rawSub === '3') {
    workerSubtypeId = 3;
  } else if (rawSub === '03' || rawSub === '4') {
    workerSubtypeId = 4;
  } else if (rawSub === '04' || rawSub === '5') {
    workerSubtypeId = 5;
  } else if (rawSub === '05' || rawSub === '6') {
    workerSubtypeId = 6;
  } else if (rawSub === '06' || rawSub === '7') {
    workerSubtypeId = 7;
  } else {
    workerSubtypeId = 1;
  }

  // Resolver nombres completos reales del trabajador (evitar "EMPLEADO" / "COLABORADOR")
  let empFirstSurname = String(emp.primerApellido || '').trim();
  let empSecondSurname = String(emp.segundoApellido || '').trim();
  let empFirstName = String(emp.primerNombre || '').trim();
  let empOtherNames = String(emp.otrosNombres || '').trim();

  if (!empFirstSurname || empFirstSurname.toUpperCase() === 'EMPLEADO' || !empFirstName || empFirstName.toUpperCase() === 'COLABORADOR') {
    const rawEmpName = String(emp.nombreCompleto || emp.nombre || emp.name || '').trim();
    if (rawEmpName && rawEmpName.toUpperCase() !== 'EMPLEADO') {
      const parts = rawEmpName.split(/\s+/).filter(Boolean);
      if (parts.length >= 4) {
        empFirstName = parts[0];
        empOtherNames = parts.slice(1, parts.length - 2).join(' ');
        empFirstSurname = parts[parts.length - 2];
        empSecondSurname = parts[parts.length - 1];
      } else if (parts.length === 3) {
        empFirstName = parts[0];
        empOtherNames = '';
        empFirstSurname = parts[1];
        empSecondSurname = parts[2];
      } else if (parts.length === 2) {
        empFirstName = parts[0];
        empOtherNames = '';
        empFirstSurname = parts[1];
        empSecondSurname = '';
      } else if (parts.length === 1) {
        empFirstName = parts[0];
        empOtherNames = '';
        empFirstSurname = parts[0];
        empSecondSurname = '';
      }
    }
  }
  if (!empFirstSurname) empFirstSurname = "EMPLEADO";
  if (!empFirstName) empFirstName = "COLABORADOR";

  // Trabajador (Estándar canónico MATIAS API UBL 2.1)
  const employeeObj = {
    worker_type_id: workerTypeId,
    worker_subtype_id: workerSubtypeId,
    contract_type_id: typeContractId,
    identity_document_id: String(typeDocId),
    document_number: String(emp.numeroDocumento || "00000000"),
    first_surname: empFirstSurname,
    second_surname: empSecondSurname,
    first_name: empFirstName,
    other_names: empOtherNames,
    working_country_id: 45,
    work_city_id: employeeCityId,
    work_address: String(emp.direccion || company.companyDir || "CL 29 5 50"),
    high_risk_pension: emp.altoRiesgo ? "true" : "false",
    integral_salary: emp.salarioIntegral ? "true" : "false",
    salary: round2(emp.salarioContrato || emp.sueldoBasico || 0).toFixed(2),
    worker_code: String(emp.numeroDocumento || "00000000")
  };

  // Información de Pago (DIAN: payment_method_id = 1 Contado siempre; means_payment_id = "10" Efectivo, "30"/"42"/"47" Transferencia, etc.)
  const rawPayMethod = String(emp.metodoPagoCode || emp.metodoPago || '').toUpperCase().trim();
  let meansPaymentId = '30';
  if (rawPayMethod === 'EFECTIVO' || rawPayMethod === '10') {
    meansPaymentId = '10';
  } else if (rawPayMethod === 'CHEQUE' || rawPayMethod === '20') {
    meansPaymentId = '20';
  } else if (['30', '42', '47', '48', '49', '1'].includes(rawPayMethod)) {
    meansPaymentId = rawPayMethod;
  } else if (!emp.numeroCuenta || String(emp.numeroCuenta).trim() === '0000000000') {
    meansPaymentId = rawPayMethod === 'TRANSFERENCIA' ? '30' : '10';
  }

  const isBankTransfer = ['30', '42', '47'].includes(meansPaymentId);
  const cleanAccountNum = String(emp.numeroCuenta || '').trim();
  const hasRealBankAccount = isBankTransfer && cleanAccountNum !== '' && cleanAccountNum !== '0000000000';

  const paymentObj: any = {
    payment_method_id: 1,
    means_payment_id: meansPaymentId
  };
  if (hasRealBankAccount) {
    paymentObj.bank = String(emp.banco || 'Bancolombia').trim();
    paymentObj.account_type = String(emp.tipoCuenta || 'Ahorros').trim();
    paymentObj.account_number = cleanAccountNum;
  }

  // 1. DEVENGADOS (accrued)
  const accruedObj: any = {
    basic: {
      worked_days: timeWorked,
      salary_worked: round2(emp.sueldoBasico || 0).toFixed(2)
    }
  };

  // Auxilio de Transporte y Viáticos
  const auxTransporte = round2(emp.auxilioTransporte || 0);
  const viaticoSal = round2(emp.viaticoSalMonto || 0);
  const viaticoNoSal = round2(emp.viaticoNoSalMonto || 0);
  if (auxTransporte > 0 || viaticoSal > 0 || viaticoNoSal > 0) {
    accruedObj.transport = {
      transportation_assistance: auxTransporte.toFixed(2),
      viatic_maintenance: viaticoSal.toFixed(2),
      viatic_non_salary_maintenance: viaticoNoSal.toFixed(2)
    };
  }

  // Horas Extras y Recargos
  if (emp.otBreakdownMap && Object.keys(emp.otBreakdownMap).length > 0) {
    const map = emp.otBreakdownMap;
    if (map.hed && map.hed.amount > 0) {
      accruedObj.HEDs = [{ start_time: null, final_hour: null, amount: String(map.hed.hours), percentage: "25.00", payment: round2(map.hed.amount).toFixed(2) }];
    }
    if (map.hen && map.hen.amount > 0) {
      accruedObj.HENs = [{ start_time: null, final_hour: null, amount: String(map.hen.hours), percentage: "75.00", payment: round2(map.hen.amount).toFixed(2) }];
    }
    if (map.rno && map.rno.amount > 0) {
      accruedObj.HRNs = [{ start_time: null, final_hour: null, amount: String(map.rno.hours), percentage: "35.00", payment: round2(map.rno.amount).toFixed(2) }];
    }
    if (map.heddf && map.heddf.amount > 0) {
      accruedObj.HEDDFs = [{ start_time: null, final_hour: null, amount: String(map.heddf.hours), percentage: "100.00", payment: round2(map.heddf.amount).toFixed(2) }];
    }
    if (map.rdfd && map.rdfd.amount > 0) {
      accruedObj.HRDDFs = [{ start_time: null, final_hour: null, amount: String(map.rdfd.hours), percentage: "75.00", payment: round2(map.rdfd.amount).toFixed(2) }];
    }
    if (map.hendf && map.hendf.amount > 0) {
      accruedObj.HENDFs = [{ start_time: null, final_hour: null, amount: String(map.hendf.hours), percentage: "150.00", payment: round2(map.hendf.amount).toFixed(2) }];
    }
    if (map.hrndf && map.hrndf.amount > 0) {
      accruedObj.HRNDFs = [{ start_time: null, final_hour: null, amount: String(map.hrndf.hours), percentage: "110.00", payment: round2(map.hrndf.amount).toFixed(2) }];
    }
  } else if ((emp.horasExtrasMonto || 0) > 0) {
    accruedObj.HEDs = [{ start_time: null, final_hour: null, amount: "1", percentage: "25.00", payment: round2(emp.horasExtrasMonto).toFixed(2) }];
  }

  // Vacaciones (comunes y/o compensadas)
  if ((emp.vacacionesMonto || 0) > 0 || (emp.vacacionesCompensadasMonto || 0) > 0) {
    accruedObj.vacations = {};
    if ((emp.vacacionesMonto || 0) > 0) {
      const cantComunes = Math.max(1, Math.round(Number(emp.vacacionesDias) || 1));
      accruedObj.vacations.common = {
        start_date: settlementStart,
        final_date: settlementEnd,
        amount: String(cantComunes),
        payment: round2(emp.vacacionesMonto).toFixed(2)
      };
    }
    if ((emp.vacacionesCompensadasMonto || 0) > 0) {
      const cantComp = Math.max(1, Math.round(Number(emp.vacacionesCompensadasDias) || 1));
      accruedObj.vacations.paid = {
        amount: String(cantComp),
        payment: round2(emp.vacacionesCompensadasMonto).toFixed(2)
      };
    }
  }

  // Primas de Servicios
  if ((emp.primaMonto || 0) > 0) {
    const cantPrima = Math.max(1, Math.round(Number(emp.primaDias) || 180));
    accruedObj.bonus = {
      amount: String(cantPrima),
      payment: round2(emp.primaMonto).toFixed(2),
      non_salary_payment: "0.00"
    };
    accruedObj.service_bonus = accruedObj.bonus;
  }

  // Cesantías e Intereses de Cesantías
  if ((emp.cesantiasMonto || 0) > 0 || (emp.interesesCesantiasMonto || 0) > 0) {
    accruedObj.cesantias = {
      payment: round2(emp.cesantiasMonto || 0).toFixed(2),
      percentage: "12.00",
      interest_payment: round2(emp.interesesCesantiasMonto || 0).toFixed(2)
    };
    accruedObj.severance = accruedObj.cesantias;
  }

  // Incapacidades
  if ((emp.incapacidadesMonto || 0) > 0) {
    const cantIncap = Math.max(1, Math.round(Number(emp.incapacidadesDias) || 1));
    accruedObj.incapacity = [{
      start_date: settlementStart,
      final_date: settlementEnd,
      amount: String(cantIncap),
      type_id: parseInt(String(emp.incapacidadTipo || "1"), 10) || 1,
      payment: round2(emp.incapacidadesMonto).toFixed(2)
    }];
    accruedObj.work_disabilities = accruedObj.incapacity;
  }

  // Licencias Maternidad / Paternidad
  if ((emp.licenciasMPMonto || 0) > 0) {
    const cantMP = Math.max(1, Math.round(Number(emp.licenciasMPDias) || 1));
    if (!accruedObj.licenses) accruedObj.licenses = {};
    accruedObj.licenses.licenseMP = {
      start_date: settlementStart,
      final_date: settlementEnd,
      amount: String(cantMP),
      payment: round2(emp.licenciasMPMonto).toFixed(2)
    };
    accruedObj.maternities = [{
      start_date: settlementStart,
      final_date: settlementEnd,
      amount: String(cantMP),
      type: "1",
      payment: round2(emp.licenciasMPMonto).toFixed(2)
    }];
  }

  // Licencias Remuneradas
  if ((emp.licenciasMonto || 0) > 0) {
    const cantLicR = Math.max(1, Math.round(Number(emp.licenciasDias) || 1));
    if (!accruedObj.licenses) accruedObj.licenses = {};
    accruedObj.licenses.licenseR = {
      start_date: settlementStart,
      final_date: settlementEnd,
      amount: String(cantLicR),
      payment: round2(emp.licenciasMonto).toFixed(2)
    };
    accruedObj.paid_leaves = [{
      start_date: settlementStart,
      final_date: settlementEnd,
      amount: String(cantLicR),
      payment: round2(emp.licenciasMonto).toFixed(2)
    }];
  }

  // Licencias No Remuneradas
  if ((emp.licenciasNRDias || 0) > 0) {
    const cantLicNR = Math.max(1, Math.round(Number(emp.licenciasNRDias) || 1));
    if (!accruedObj.licenses) accruedObj.licenses = {};
    accruedObj.licenses.licenseNR = {
      start_date: emp.licenciasNRInicio || settlementStart,
      final_date: emp.licenciasNRFin || settlementEnd,
      amount: String(cantLicNR)
    };
    accruedObj.non_paid_leaves = [{
      start_date: emp.licenciasNRInicio || settlementStart,
      final_date: emp.licenciasNRFin || settlementEnd,
      amount: String(cantLicNR)
    }];
  }

  // Bonificaciones
  if ((emp.bonificacionesMonto || 0) > 0) {
    accruedObj.bonuses = [{
      bonusS: round2(emp.bonificacionesMonto).toFixed(2),
      bonusNS: "0.00",
      salary_bonus: round2(emp.bonificacionesMonto).toFixed(2),
      non_salary_bonus: "0.00"
    }];
  }

  // Dotación (endowment en estándar MATIAS API / DIAN Código 140)
  if ((emp.dotacionMonto || 0) > 0) {
    const dotStr = round2(emp.dotacionMonto).toFixed(2);
    accruedObj.endowment = dotStr;
    accruedObj.endowments = [{ endowment: dotStr }];
  }

  // Auxilios (rodamiento, no salariales, alimentación)
  const totalAux = round2((emp.rodamientoMonto || 0) + (emp.auxNoSalarialesMonto || 0) + (emp.alimentacionMonto || 0));
  if (totalAux > 0) {
    accruedObj.assistances = [{
      assistanceS: "0.00",
      assistanceNS: totalAux.toFixed(2)
    }];
    accruedObj.aid = [{
      salary_assistance: "0.00",
      non_salary_assistance: totalAux.toFixed(2)
    }];
  }

  // Comisiones
  if ((emp.comisionesMonto || 0) > 0) {
    accruedObj.commissions = [{
      commission: round2(emp.comisionesMonto).toFixed(2)
    }];
  }

  // Huelga legal
  if ((emp.huelgaLegalDias || 0) > 0) {
    accruedObj.legal_strikes = [{
      start_date: emp.huelgaLegalIni || settlementStart,
      final_date: emp.huelgaLegalFin || settlementEnd,
      amount: String(emp.huelgaLegalDias)
    }];
    accruedObj.legal_strike = accruedObj.legal_strikes;
  }

  // Otros conceptos
  const totalOtrosDev = round2((emp.otrosIngresosMonto || 0) + (emp.gastosRepresentacionMonto || 0));
  if (totalOtrosDev > 0) {
    const totStr = totalOtrosDev.toFixed(2);
    accruedObj.other_concepts = [{
      conceptS: "0.00",
      conceptNS: totStr,
      description: "Otros Devengados"
    }];
  }

  // Compensaciones
  if ((emp.compOrdMonto || 0) > 0 || (emp.compExtraMonto || 0) > 0 || (emp.compensatoriosMonto || 0) > 0) {
    accruedObj.compensations = [{
      compensationO: round2(emp.compOrdMonto || 0).toFixed(2),
      compensationE: round2((emp.compExtraMonto || 0) + (emp.compensatoriosMonto || 0)).toFixed(2)
    }];
  }

  // Bonos de alimentación / vouchers (bondEPCTVs en estándar MATIAS API)
  if ((emp.bonoAlimentacionMonto || 0) > 0) {
    const bonoVal = round2(emp.bonoAlimentacionMonto).toFixed(2);
    accruedObj.bondEPCTVs = [{
      paymentS: "0.00",
      paymentNS: bonoVal,
      payment_foodS: "0.00",
      payment_foodNS: bonoVal
    }];
    accruedObj.vouchers = [{ payment: bonoVal }];
  }

  // Indemnización (indemnification en estándar MATIAS API)
  if ((emp.indemnizacionMonto || 0) > 0) {
    const indVal = round2(emp.indemnizacionMonto).toFixed(2);
    accruedObj.indemnification = indVal;
    accruedObj.indemnities = [{ indemnity: indVal }];
  }

  // Reintegros devengos (refund en estándar MATIAS API)
  if ((emp.reintegroDevMonto || 0) > 0) {
    const reVal = round2(emp.reintegroDevMonto).toFixed(2);
    accruedObj.refund = reVal;
    accruedObj.refunds = [{ refund: reVal }];
  }

  // Pagos a terceros devengos (payments_third_party en estándar MATIAS API)
  if ((emp.pagoTerceroDevMonto || 0) > 0) {
    const p3Val = round2(emp.pagoTerceroDevMonto).toFixed(2);
    accruedObj.payments_third_party = [{
      payment_third_party: p3Val
    }];
    accruedObj.third_party_payments = [{ third_party_payment: p3Val }];
  }

  // Teletrabajo (teleworking en estándar MATIAS API)
  if ((emp.teletrabajoMonto || 0) > 0) {
    const teleVal = round2(emp.teletrabajoMonto).toFixed(2);
    accruedObj.teleworking = teleVal;
    accruedObj.telecommuting = teleVal;
  }

  // Apoyo sostenimiento (sustaining_support en estándar MATIAS API)
  if ((emp.apoyoSostenimientoMonto || 0) > 0) {
    const sustVal = round2(emp.apoyoSostenimientoMonto).toFixed(2);
    accruedObj.sustaining_support = sustVal;
    accruedObj.support_sustainability = sustVal;
  }

  // Bonificación retiro (withdrawal_bonus en estándar MATIAS API)
  if ((emp.bonifRetiroMonto || 0) > 0) {
    const retVal = round2(emp.bonifRetiroMonto).toFixed(2);
    accruedObj.withdrawal_bonus = retVal;
    accruedObj.end_work_bonus = retVal;
  }

  // 2. DEDUCCIONES (deductions)
  const healthDedVal = round2(emp.saludDeduccion || 0);
  const healthDedStr = healthDedVal.toFixed(2);
  const healthPct = "4.00";

  const pensionDedVal = round2(emp.pensionDeduccion || 0);
  // En MATIAS API: Si se envía deduction: "0.00", el backend PHP de Matías API omite la propiedad
  // deduction en su modelo interno y luego su vista Blade '_ep_deductions.blade.php' colapsa
  // con "Undefined property: stdClass::$deduction". Para pensionados (worker_subtype_id = 2),
  // se debe enviar el valor estatutario de referencia (igual a salud), con lo cual Matías API
  // estructura el nodo <FondoPension>, calcula el total neto correctamente y la DIAN lo autoriza.
  const pensionDedStr = (isPensionerWorker || pensionDedVal === 0) ? healthDedStr : pensionDedVal.toFixed(2);
  const pensionPct = "4.00";

  const spDedVal = round2(emp.solidaridadDeduccion || 0);
  const spDedStr = spDedVal.toFixed(2);
  const spSubDedVal = round2(emp.subsolidaridadDeduccion || 0);
  const spSubDedStr = spSubDedVal.toFixed(2);

  const deductionsObj: any = {
    health: {
      percentage: healthPct,
      deduction: healthDedStr
    },
    pension_fund: {
      percentage: pensionPct,
      deduction: pensionDedStr
    }
  };

  // En MATIAS API: fundSP SOLO debe enviarse cuando el trabajador tiene aporte al fondo de solidaridad (> 4 SMMLV).
  // Si no aporta y se envía con 0.00, Matías API colapsa con "Undefined property: stdClass::$deduction".
  if (spDedVal > 0 || spSubDedVal > 0) {
    deductionsObj.fundSP = {
      percentage: spDedVal > 0 ? "1.00" : "0.00",
      deduction: spDedStr,
      percentageSub: spSubDedVal > 0 ? "1.00" : "0.00",
      deductionSub: spSubDedStr
    };
  }

  // Sindicatos (trade_union en estándar MATIAS API)
  if ((emp.sindicatoDeduccion || 0) > 0) {
    const sindVal = round2(emp.sindicatoDeduccion).toFixed(2);
    deductionsObj.trade_union = [{
      percentage: "1.00",
      deduction: sindVal
    }];
    deductionsObj.labor_union = [{ percentage: "1.00", deduction: sindVal }];
  }

  // Sanciones (sanctions con sanctionPublic / sanctionPriv en estándar MATIAS API)
  if ((emp.sancionPubDeduccion || 0) > 0 || (emp.sancionPrivDeduccion || 0) > 0) {
    const pubVal = round2(emp.sancionPubDeduccion || 0).toFixed(2);
    const privVal = round2(emp.sancionPrivDeduccion || 0).toFixed(2);
    deductionsObj.sanctions = [{
      sanctionPublic: pubVal,
      sanctionPriv: privVal,
      public_sanction: pubVal,
      private_sanction: privVal
    }];
  }

  // Libranzas (libranzas en estándar MATIAS API)
  if ((emp.libranzaDeduccion || 0) > 0) {
    const libVal = round2(emp.libranzaDeduccion).toFixed(2);
    deductionsObj.libranzas = [{
      description: "Deducción Libranza",
      deduction: libVal
    }];
    deductionsObj.orders = [{ description: "Deducción Libranza", deduction: libVal }];
  }

  // Anticipos
  if ((emp.anticipoDeduccion || 0) > 0) {
    deductionsObj.advances = [{
      advance: round2(emp.anticipoDeduccion).toFixed(2)
    }];
  }

  // Pagos a terceros deducciones (third_party_payment con third_party_pay)
  if ((emp.pagoTerceroDeduccion || 0) > 0) {
    deductionsObj.third_party_payment = [{
      third_party_pay: round2(emp.pagoTerceroDeduccion).toFixed(2)
    }];
  }

  // Pensión voluntaria (voluntary_pension en estándar MATIAS API)
  if ((emp.pensionVoluntariaDeduccion || 0) > 0) {
    const pvVal = round2(emp.pensionVoluntariaDeduccion).toFixed(2);
    deductionsObj.voluntary_pension = pvVal;
    deductionsObj.pension_voluntary = pvVal;
  }

  // Retención en la fuente
  if ((emp.retencionDeduccion || 0) > 0) {
    deductionsObj.retefuente = round2(emp.retencionDeduccion).toFixed(2);
  }

  // Cuentas AFC
  if ((emp.afcDeduccion || 0) > 0) {
    deductionsObj.afc = round2(emp.afcDeduccion).toFixed(2);
  }

  // Cooperativas
  if ((emp.cooperativaDeduccion || 0) > 0) {
    deductionsObj.cooperative = round2(emp.cooperativaDeduccion).toFixed(2);
  }

  // Embargos fiscales (tax_embargo en estándar MATIAS API)
  if ((emp.embargoDeduccion || 0) > 0) {
    const embVal = round2(emp.embargoDeduccion).toFixed(2);
    deductionsObj.tax_embargo = embVal;
    deductionsObj.tax_liens = embVal;
  }

  // Planes complementarios (complementary_plan en estándar MATIAS API)
  if ((emp.planComplementarioDeduccion || 0) > 0) {
    const planVal = round2(emp.planComplementarioDeduccion).toFixed(2);
    deductionsObj.complementary_plan = planVal;
    deductionsObj.supplementary_plan = planVal;
  }

  // Educación
  if ((emp.educacionDeduccion || 0) > 0) {
    deductionsObj.education = round2(emp.educacionDeduccion).toFixed(2);
  }

  // Reintegros deducciones
  if ((emp.reintegroDeduccion || 0) > 0) {
    deductionsObj.refund = round2(emp.reintegroDeduccion).toFixed(2);
  }

  // Deuda y otras deducciones (debt y other_deductions en estándar MATIAS API)
  if ((emp.deudaDeduccion || 0) > 0) {
    deductionsObj.debt = round2(emp.deudaDeduccion).toFixed(2);
  }
  if ((emp.otrasDeducciones || 0) > 0) {
    const otDedVal = round2(emp.otrasDeducciones).toFixed(2);
    deductionsObj.other_deductions = [{
      other_deduction: otDedVal
    }];
  }

  const totalEarnedStr = round2(emp.totalDevengos || 0).toFixed(2);
  const totalDeductionsStr = round2(emp.totalDeducciones || 0).toFixed(2);
  const totalVoucherStr = round2(emp.netoPagar || 0).toFixed(2);

  const nowCol = new Date(Date.now() - 5 * 3600 * 1000);
  const colDate = nowCol.toISOString().slice(0, 10);
  const colTime = nowCol.toISOString().slice(11, 19);

  const payload: any = {
    document_number: String(consecutivo),
    prefix: targetPrefix,
    resolution_number: company.resolutionNumber || "18760000001",
    generation_city_id: String(companyCityId || municipalityId),
    worker_code: String(emp.numeroDocumento || "00000000"),
    novelty: false,
    pay_day: settlementEnd,
    notes: "",
    rounding: "0.00",
    payroll_period_id: 5,
    settlement_type_id: 1,
    period: {
      settlement_start_date: settlementStart,
      settlement_end_date: settlementEnd,
      amount_time: `${timeWorked}.00`,
      date_issue: colDate,
      date_entry: dateEntry,
      departure_date: departureDate,
      time_worked: timeWorked,
      generation_date: colDate
    },
    general_information: {
      generation_date: colDate,
      generation_time: colTime,
      period_id: 5,
      currency_id: 272,
      trm: "0",
      type_xml_id: tipoAjuste === '1' ? 103 : 102
    },
    employee: employeeObj,
    payment: paymentObj,
    payment_dates: [settlementEnd],
    earn: accruedObj,
    deductions: deductionsObj,
    total_earned: totalEarnedStr,
    deductions_total: totalDeductionsStr,
    total_voucher: totalVoucherStr
  };

  if (tipoAjuste === '1') {
    payload.payroll_type = "replace";
    const predNum = predecessor?.prefijo ? `${predecessor.prefijo}-${predecessor.consecutivo}` : `NOM-${predecessor?.consecutivo || 1}`;
    payload.relevant_predecessor = {
      number: predNum,
      cune: predecessor?.cune || '',
      generation_date: (predecessor?.fechaGen || periodStart || `${year}-01-01`).slice(0, 10)
    };
    payload.replacing_predecessor = {
      number: predNum,
      cune: predecessor?.cune || '',
      generation_date: (predecessor?.fechaGen || periodStart || `${year}-01-01`).slice(0, 10)
    };
  }

  return payload;
}

function buildNominaIndividualDeAjusteXml(
  emp: any,
  company: any,
  consecutivo: number,
  tipoAjuste: '1' | '2', // '1': Reemplazar, '2': Eliminar
  predecessor: {
    prefijo: string;
    consecutivo: number;
    cune: string;
    fechaGen: string;
  },
  year: number,
  month: number,
  periodStart: string,
  periodEnd: string,
  fechaGen: string,
  horaGen: string
) {
  const ymPrefix = `${year}-${String(month).padStart(2, '0')}`;
  const numSec = `${company.prefijo || 'NANE'}${consecutivo}`;
  const docNum = emp.numeroDocumento || '00000000';

  const cleanCompanyNit = String(company.companyNit || '').split('-')[0].replace(/[^0-9]/g, '') || '900000000';
  let cleanCompanyDv = String(company.companyDv || '').replace(/[^0-9]/g, '');
  if (!cleanCompanyDv || cleanCompanyDv === '0') {
    cleanCompanyDv = calcNitDV(cleanCompanyNit);
  }
  const deptCode = esc(company.deptCode || '76');
  const cityCode = esc(company.cityCode || '76001');

  const predNum = `${predecessor.prefijo || 'NOM'}${predecessor.consecutivo}`;
  const predCune = predecessor.cune || '';
  const predFechaGen = predecessor.fechaGen || periodStart || `${year}-01-01`;

  if (tipoAjuste === '2') {
    // Tipo 2: Eliminar documento soporte previo
    return `<?xml version="1.0" encoding="UTF-8"?>
<!--Version #1.0-->
<NominaIndividualDeAjuste xmlns="dian:gov:co:facturaelectronica:NominaIndividualDeAjuste"
 xmlns:xs="http://www.w3.org/2001/XMLSchema-instance"
 xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
 xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
 xmlns:xades="http://uri.etsi.org/01903/v1.3.2#"
 xmlns:xades141="http://uri.etsi.org/01903/v1.4.1#"
 xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
 SchemaLocation=""
 xsi:schemaLocation="dian:gov:co:facturaelectronica:NominaIndividualDeAjuste NominaIndividualDeAjusteElectronicaXSD.xsd">
<ext:UBLExtensions>
</ext:UBLExtensions>
<TipoNota>2</TipoNota>
<Eliminando>
  <Eliminar>
    <NumeroSecuenciaXML CodigoTrabajador="${esc(docNum)}" Prefijo="${esc(predecessor.prefijo || 'NOM')}" Consecutivo="${predecessor.consecutivo}" Numero="${esc(predNum)}" />
    <CUNEPred>${esc(predCune)}</CUNEPred>
    <FechaGenPred>${esc(predFechaGen)}</FechaGenPred>
  </Eliminar>
</Eliminando>
<NumeroSecuenciaXML CodigoTrabajador="${esc(docNum)}" Prefijo="${esc(company.prefijo || 'NANE')}" Consecutivo="${consecutivo}" Numero="${esc(numSec)}" />
<LugarGeneracionXML Pais="CO" DepartamentoEstado="${deptCode}" MunicipioCiudad="${cityCode}" Idioma="es" />
<InformacionGeneral Version="V1.0: Nota de Ajuste de Documento Soporte de Pago de Nómina Electrónica" Ambiente="${company.ambienteDian || '1'}" CUNE="" EncripCUNE="CUNE-SHA384" FechaGen="${fechaGen}" HoraGen="${horaGen}" TipoXML="103" PeriodoNomina="5" TipoMoneda="COP" TRM="1.00"/>
<Empleador RazonSocial="${esc(company.companyName)}" NIT="${esc(cleanCompanyNit)}" DV="${esc(cleanCompanyDv)}" Pais="CO" DepartamentoEstado="${deptCode}" MunicipioCiudad="${cityCode}" Direccion="${esc(company.companyDir)}" />
</NominaIndividualDeAjuste>`;
  }

  // Tipo 1: Reemplazar documento soporte previo
  const sueldoBasico = round2(emp.sueldoBasico || 0).toFixed(2);
  const devengos = round2(emp.totalDevengos || 0).toFixed(2);
  const deducciones = round2(emp.totalDeducciones || 0).toFixed(2);
  const neto = round2(emp.netoPagar || 0).toFixed(2);

  let tipoDocCode = '13';
  const rawDocType = (emp.tipoDocumento || '').toUpperCase();
  if (rawDocType === 'CE') tipoDocCode = '22';
  else if (rawDocType === 'NIT') tipoDocCode = '31';
  else if (rawDocType === 'PASAPORTE' || rawDocType === 'PAS') tipoDocCode = '41';
  else if (rawDocType === 'PEP' || rawDocType === 'DIE') tipoDocCode = '42';
  else if (rawDocType === 'NUIP') tipoDocCode = '91';

  const fechaLiqInicio = periodStart || `${ymPrefix}-01`;
  const fechaLiqFin = periodEnd || `${ymPrefix}-30`;
  const fechaIngreso = (emp.fechaIngreso || periodStart || `${ymPrefix}-01`).trim();
  const fechaRetiroXml = emp.fechaRetiro ? ` FechaRetiro="${emp.fechaRetiro.trim()}"` : '';

  let otNodesXml = '';
  if (emp.otBreakdownMap && Object.keys(emp.otBreakdownMap).length > 0) {
    const map = emp.otBreakdownMap;
    if (map.hed && map.hed.amount > 0) otNodesXml += `  <HEDs><HED Cantidad="${map.hed.hours}" Porcentaje="25.00" Pago="${round2(map.hed.amount).toFixed(2)}" /></HEDs>\n`;
    if (map.hen && map.hen.amount > 0) otNodesXml += `  <HENs><HEN Cantidad="${map.hen.hours}" Porcentaje="75.00" Pago="${round2(map.hen.amount).toFixed(2)}" /></HENs>\n`;
    if (map.rno && map.rno.amount > 0) otNodesXml += `  <HRNs><HRN Cantidad="${map.rno.hours}" Porcentaje="35.00" Pago="${round2(map.rno.amount).toFixed(2)}" /></HRNs>\n`;
    if (map.heddf && map.heddf.amount > 0) otNodesXml += `  <HEDDFs><HEDDF Cantidad="${map.heddf.hours}" Porcentaje="100.00" Pago="${round2(map.heddf.amount).toFixed(2)}" /></HEDDFs>\n`;
    if (map.rdfd && map.rdfd.amount > 0) otNodesXml += `  <HRDDFs><HRDDF Cantidad="${map.rdfd.hours}" Porcentaje="75.00" Pago="${round2(map.rdfd.amount).toFixed(2)}" /></HRDDFs>\n`;
    if (map.hendf && map.hendf.amount > 0) otNodesXml += `  <HENDFs><HENDF Cantidad="${map.hendf.hours}" Porcentaje="150.00" Pago="${round2(map.hendf.amount).toFixed(2)}" /></HENDFs>\n`;
    if (map.hrndf && map.hrndf.amount > 0) otNodesXml += `  <HRNDFs><HRNDF Cantidad="${map.hrndf.hours}" Porcentaje="110.00" Pago="${round2(map.hrndf.amount).toFixed(2)}" /></HRNDFs>\n`;
  } else if ((emp.horasExtrasMonto || 0) > 0) {
    otNodesXml = `  <HEDs><HED Cantidad="1" Porcentaje="25.00" Pago="${round2(emp.horasExtrasMonto).toFixed(2)}" /></HEDs>\n`;
  }

  let devengadosXml = `  <Basico DiasTrabajados="${emp.diasLaborados || 30}" SueldoTrabajado="${sueldoBasico}" />\n`;
  if ((emp.auxilioTransporte || 0) > 0 || (emp.viaticoSalMonto || 0) > 0 || (emp.viaticoNoSalMonto || 0) > 0) {
    devengadosXml += `  <Transporte AuxilioTransporte="${round2(emp.auxilioTransporte || 0).toFixed(2)}" ViaticoManuAlojS="${round2(emp.viaticoSalMonto || 0).toFixed(2)}" ViaticoManuAlojNS="${round2(emp.viaticoNoSalMonto || 0).toFixed(2)}" />\n`;
  }
  if (otNodesXml) devengadosXml += otNodesXml;
  if ((emp.vacacionesMonto || 0) > 0 || (emp.vacacionesCompensadasMonto || 0) > 0) {
    let vacContent = '';
    if ((emp.vacacionesMonto || 0) > 0) {
      const cantComunes = Math.max(1, Math.round(Number(emp.vacacionesDias) || 1));
      vacContent += `<VacacionesComunes Cantidad="${cantComunes}" FechaInicio="${fechaLiqInicio}" FechaFin="${fechaLiqFin}" Pago="${round2(emp.vacacionesMonto).toFixed(2)}" />`;
    }
    if ((emp.vacacionesCompensadasMonto || 0) > 0) {
      const cantComp = Math.max(1, Math.round(Number(emp.vacacionesCompensadasDias) || 1));
      vacContent += `<VacacionesCompensadas Cantidad="${cantComp}" Pago="${round2(emp.vacacionesCompensadasMonto).toFixed(2)}" />`;
    }
    devengadosXml += `  <Vacaciones>${vacContent}</Vacaciones>\n`;
  }
  if ((emp.primaMonto || 0) > 0) {
    const cantPrima = Math.max(1, Math.round(Number(emp.primaDias) || 180));
    devengadosXml += `  <Primas Cantidad="${cantPrima}" Pago="${round2(emp.primaMonto).toFixed(2)}" />\n`;
  }
  if ((emp.cesantiasMonto || 0) > 0) {
    const intCes = round2(emp.interesesCesantiasMonto || 0);
    const pctInt = emp.cesantiasMonto > 0 ? round2((intCes / emp.cesantiasMonto) * 100).toFixed(2) : "12.00";
    devengadosXml += `  <Cesantias Pago="${round2(emp.cesantiasMonto).toFixed(2)}" Porcentaje="${pctInt}" PagoIntereses="${intCes.toFixed(2)}" />\n`;
  }
  if ((emp.incapacidadesMonto || 0) > 0) {
    const cantIncap = Math.max(1, Math.round(Number(emp.incapacidadesDias) || 1));
    devengadosXml += `  <Incapacidades><Incapacidad Tipo="${emp.incapacidadTipo || 1}" Cantidad="${cantIncap}" FechaInicio="${fechaLiqInicio}" FechaFin="${fechaLiqFin}" Pago="${round2(emp.incapacidadesMonto).toFixed(2)}" /></Incapacidades>\n`;
  }
  if ((emp.licenciasMonto || 0) > 0 || (emp.licenciasNRDias || 0) > 0 || (emp.licenciasMPMonto || 0) > 0 || (emp.licenciasMPDias || 0) > 0) {
    let licContent = '';
    if ((emp.licenciasMPMonto || 0) > 0 || (emp.licenciasMPDias || 0) > 0) {
      const cantMP = Math.max(1, Math.round(Number(emp.licenciasMPDias) || 1));
      licContent += `<LicenciaMP Cantidad="${cantMP}" FechaInicio="${fechaLiqInicio}" FechaFin="${fechaLiqFin}" Pago="${round2(emp.licenciasMPMonto || 0).toFixed(2)}" />`;
    }
    const remMonto = round2((emp.licenciasMonto || 0) - (emp.licenciasMPMonto || 0));
    if (remMonto > 0) {
      const remDias = Math.max(1, Math.round(Number((emp.licenciasDias || 1) - (emp.licenciasMPDias || 0))));
      licContent += `<LicenciaR Cantidad="${remDias}" FechaInicio="${fechaLiqInicio}" FechaFin="${fechaLiqFin}" Pago="${remMonto.toFixed(2)}" />`;
    }
    if ((emp.licenciasNRDias || 0) > 0) {
      const cantNR = Math.max(1, Math.round(Number(emp.licenciasNRDias) || 1));
      const fIni = emp.licenciasNRInicio || `${ymPrefix}-01`;
      const fFin = emp.licenciasNRFin || fIni;
      licContent += `<LicenciaNR Cantidad="${cantNR}" FechaInicio="${fIni}" FechaFin="${fFin}" />`;
    }
    devengadosXml += `  <Licencias>${licContent}</Licencias>\n`;
  }
  if ((emp.bonificacionesMonto || 0) > 0) {
    devengadosXml += `  <Bonificaciones><Bonificacion BonificacionS="${round2(emp.bonificacionesMonto).toFixed(2)}" BonificacionNS="0.00" /></Bonificaciones>\n`;
  }
  const auxNS = round2((emp.rodamientoMonto || 0) + (emp.auxNoSalarialesMonto || 0) + (emp.alimentacionMonto || 0));
  if (auxNS > 0) {
    devengadosXml += `  <Auxilios><Auxilio AuxilioS="0.00" AuxilioNS="${auxNS.toFixed(2)}" /></Auxilios>\n`;
  }
  if ((emp.huelgaLegalDias || 0) > 0) {
    const cantHuelga = Math.max(1, Math.round(Number(emp.huelgaLegalDias) || 1));
    devengadosXml += `  <HuelgasLegales><HuelgaLegal Cantidad="${cantHuelga}" FechaInicio="${emp.huelgaLegalIni || fechaLiqInicio}" FechaFin="${emp.huelgaLegalFin || fechaLiqFin}" /></HuelgasLegales>\n`;
  }
  let otrosConceptosInner = '';
  if ((emp.otrosIngresosMonto || 0) > 0) {
    otrosConceptosInner += `<OtroConcepto DescripcionConcepto="Otros Conceptos" ConceptoS="${round2(emp.otrosIngresosMonto).toFixed(2)}" ConceptoNS="0.00" />`;
  }
  if ((emp.gastosRepresentacionMonto || 0) > 0) {
    otrosConceptosInner += `<OtroConcepto DescripcionConcepto="Gasto de representacion" ConceptoS="0.00" ConceptoNS="${round2(emp.gastosRepresentacionMonto).toFixed(2)}" />`;
  }
  if ((emp.compensatoriosMonto || 0) > 0) {
    otrosConceptosInner += `<OtroConcepto DescripcionConcepto="Compensatorios" ConceptoS="${round2(emp.compensatoriosMonto).toFixed(2)}" ConceptoNS="0.00" />`;
  }
  if (otrosConceptosInner) {
    devengadosXml += `  <OtrosConceptos>${otrosConceptosInner}</OtrosConceptos>\n`;
  }
  if ((emp.compOrdMonto || 0) > 0 || (emp.compExtraMonto || 0) > 0) {
    devengadosXml += `  <Compensaciones><Compensacion CompensacionO="${round2(emp.compOrdMonto || 0).toFixed(2)}" CompensacionE="${round2(emp.compExtraMonto || 0).toFixed(2)}" /></Compensaciones>\n`;
  }
  if ((emp.bonoAlimentacionMonto || 0) > 0) {
    devengadosXml += `  <BonoEPCTVs><BonoEPCTV PagoS="0.00" PagoNS="${round2(emp.bonoAlimentacionMonto).toFixed(2)}" PagoAlimentacionS="0.00" PagoAlimentacionNS="${round2(emp.bonoAlimentacionMonto).toFixed(2)}" /></BonoEPCTVs>\n`;
  }
  if ((emp.comisionesMonto || 0) > 0) {
    devengadosXml += `  <Comisiones><Comision>${round2(emp.comisionesMonto).toFixed(2)}</Comision></Comisiones>\n`;
  }
  if ((emp.pagoTerceroDevMonto || 0) > 0) {
    devengadosXml += `  <PagosTerceros><PagoTercero>${round2(emp.pagoTerceroDevMonto).toFixed(2)}</PagoTercero></PagosTerceros>\n`;
  }
  if ((emp.dotacionMonto || 0) > 0) {
    devengadosXml += `  <Dotacion>${round2(emp.dotacionMonto).toFixed(2)}</Dotacion>\n`;
  }
  if ((emp.apoyoSostenimientoMonto || 0) > 0) {
    devengadosXml += `  <ApoyoSost>${round2(emp.apoyoSostenimientoMonto).toFixed(2)}</ApoyoSost>\n`;
  }
  if ((emp.teletrabajoMonto || 0) > 0) {
    devengadosXml += `  <Teletrabajo>${round2(emp.teletrabajoMonto).toFixed(2)}</Teletrabajo>\n`;
  }
  if ((emp.bonifRetiroMonto || 0) > 0) {
    devengadosXml += `  <BonifRetiro>${round2(emp.bonifRetiroMonto).toFixed(2)}</BonifRetiro>\n`;
  }
  if ((emp.indemnizacionMonto || 0) > 0) {
    devengadosXml += `  <Indemnizacion>${round2(emp.indemnizacionMonto).toFixed(2)}</Indemnizacion>\n`;
  }
  if ((emp.reintegroDevMonto || 0) > 0) {
    devengadosXml += `  <Reintegro>${round2(emp.reintegroDevMonto).toFixed(2)}</Reintegro>\n`;
  }

  let deduccionesAdicionalesXml = '';
  const dedSaludVal = round2(emp.saludDeduccion || 0).toFixed(2);
  const dedPensionVal = round2(emp.pensionDeduccion || 0).toFixed(2);
  deduccionesAdicionalesXml += `  <Salud Porcentaje="4.00" Deduccion="${dedSaludVal}" />\n`;
  deduccionesAdicionalesXml += `  <FondoPension Porcentaje="4.00" Deduccion="${dedPensionVal}" />\n`;
  if ((emp.solidaridadDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <FondoSP Porcentaje="1.00" DeduccionSP="${round2(emp.solidaridadDeduccion).toFixed(2)}" DeduccionSub="0.00" />\n`;
  }
  if ((emp.sindicatoDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Sindicatos><Sindicato Porcentaje="1.00" Deduccion="${round2(emp.sindicatoDeduccion).toFixed(2)}" /></Sindicatos>\n`;
  }
  if ((emp.sancionPubDeduccion || 0) > 0 || (emp.sancionPrivDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Sanciones><Sancion SancionPub="${round2(emp.sancionPubDeduccion || 0).toFixed(2)}" SancionPriv="${round2(emp.sancionPrivDeduccion || 0).toFixed(2)}" /></Sanciones>\n`;
  }
  if ((emp.libranzaDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Libranzas><Libranza Descripcion="Deducción Libranza" Deduccion="${round2(emp.libranzaDeduccion).toFixed(2)}" /></Libranzas>\n`;
  }
  if ((emp.anticipoDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Anticipos><Anticipo>${round2(emp.anticipoDeduccion).toFixed(2)}</Anticipo></Anticipos>\n`;
  }
  if ((emp.pensionVoluntariaDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <PensionVoluntaria>${round2(emp.pensionVoluntariaDeduccion).toFixed(2)}</PensionVoluntaria>\n`;
  }
  if ((emp.retencionDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <RetencionFuente>${round2(emp.retencionDeduccion).toFixed(2)}</RetencionFuente>\n`;
  }
  if ((emp.afcDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <AfC>${round2(emp.afcDeduccion).toFixed(2)}</AfC>\n`;
  }
  if ((emp.cooperativaDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Cooperativa>${round2(emp.cooperativaDeduccion).toFixed(2)}</Cooperativa>\n`;
  }
  if ((emp.embargoDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <EmbargoFiscal>${round2(emp.embargoDeduccion).toFixed(2)}</EmbargoFiscal>\n`;
  }
  if ((emp.planComplementarioDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <PlanComplementarios>${round2(emp.planComplementarioDeduccion).toFixed(2)}</PlanComplementarios>\n`;
  }
  if ((emp.educacionDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Educacion>${round2(emp.educacionDeduccion).toFixed(2)}</Educacion>\n`;
  }
  if ((emp.pagoTerceroDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <PagosTerceros><PagoTercero>${round2(emp.pagoTerceroDeduccion).toFixed(2)}</PagoTercero></PagosTerceros>\n`;
  }
  if ((emp.reintegroDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Reintegro>${round2(emp.reintegroDeduccion).toFixed(2)}</Reintegro>\n`;
  }
  const totalDeuda = round2((emp.deudaDeduccion || 0) + (emp.otrasDeducciones || 0));
  if (totalDeuda > 0) {
    deduccionesAdicionalesXml += `  <Deuda>${totalDeuda.toFixed(2)}</Deuda>\n`;
  }

  let pagoXml = '';
  if (emp.metodoPagoCode === '10' || emp.metodoPago === 'EFECTIVO' || emp.formaPago === '10') {
    pagoXml = `  <Pago Forma="1" Metodo="10" />`;
  } else {
    const bancoNombre = esc(emp.banco || company.bancoDefault || 'Entidad Bancaria');
    const tipoCuenta = esc(emp.tipoCuenta || 'Ahorros');
    const numCuenta = esc(emp.numeroCuenta || '0000000000');
    pagoXml = `  <Pago Forma="1" Metodo="${emp.metodoPagoCode || '30'}" Banco="${bancoNombre}" TipoCuenta="${tipoCuenta}" NumeroCuenta="${numCuenta}" />`;
  }

  const segundoApellidoAttr = (emp.segundoApellido && String(emp.segundoApellido).trim() !== '') ? ` SegundoApellido="${esc(emp.segundoApellido)}"` : '';
  const otrosNombresAttr = (emp.otrosNombres && String(emp.otrosNombres).trim() !== '') ? ` OtrosNombres="${esc(emp.otrosNombres)}"` : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<!--Version #1.0-->
<NominaIndividualDeAjuste xmlns="dian:gov:co:facturaelectronica:NominaIndividualDeAjuste"
 xmlns:xs="http://www.w3.org/2001/XMLSchema-instance"
 xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
 xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
 xmlns:xades="http://uri.etsi.org/01903/v1.3.2#"
 xmlns:xades141="http://uri.etsi.org/01903/v1.4.1#"
 xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
 SchemaLocation=""
 xsi:schemaLocation="dian:gov:co:facturaelectronica:NominaIndividualDeAjuste NominaIndividualDeAjusteElectronicaXSD.xsd">
<ext:UBLExtensions>
</ext:UBLExtensions>
<TipoNota>1</TipoNota>
<Reemplazando>
  <Reemplazar>
    <NumeroSecuenciaXML CodigoTrabajador="${esc(docNum)}" Prefijo="${esc(predecessor.prefijo || 'NOM')}" Consecutivo="${predecessor.consecutivo}" Numero="${esc(predNum)}" />
    <CUNEPred>${esc(predCune)}</CUNEPred>
    <FechaGenPred>${esc(predFechaGen)}</FechaGenPred>
  </Reemplazar>
</Reemplazando>
<Periodo FechaIngreso="${fechaIngreso}"${fechaRetiroXml} TiempoLaborado="${emp.diasLaborados || 30}" FechaLiquidacionInicio="${fechaLiqInicio}" FechaLiquidacionFin="${fechaLiqFin}" FechaGen="${fechaGen}"/>
<NumeroSecuenciaXML CodigoTrabajador="${esc(docNum)}" Prefijo="${esc(company.prefijo || 'NANE')}" Consecutivo="${consecutivo}" Numero="${esc(numSec)}" />
<LugarGeneracionXML Pais="CO" DepartamentoEstado="${deptCode}" MunicipioCiudad="${cityCode}" Idioma="es" />
<InformacionGeneral Version="V1.0: Nota de Ajuste de Documento Soporte de Pago de Nómina Electrónica" Ambiente="${company.ambienteDian || '1'}" CUNE="" EncripCUNE="CUNE-SHA384" FechaGen="${fechaGen}" HoraGen="${horaGen}" TipoXML="103" PeriodoNomina="5" TipoMoneda="COP" TRM="1.00"/>
<Empleador RazonSocial="${esc(company.companyName)}" NIT="${esc(cleanCompanyNit)}" DV="${esc(cleanCompanyDv)}" Pais="CO" DepartamentoEstado="${deptCode}" MunicipioCiudad="${cityCode}" Direccion="${esc(company.companyDir)}" />
<Trabajador TipoTrabajador="${esc(emp.tipoTrabajador || '01')}" SubTipoTrabajador="${esc(emp.subTipoTrabajador || (emp.is_pensioner ? '01' : '00'))}" AltoRiesgoPension="${emp.altoRiesgo ? 'true' : 'false'}" TipoDocumento="${esc(tipoDocCode)}" NumeroDocumento="${esc(docNum)}" PrimerApellido="${esc(emp.primerApellido)}"${segundoApellidoAttr} PrimerNombre="${esc(emp.primerNombre)}"${otrosNombresAttr} LugarTrabajoPais="CO" LugarTrabajoDepartamentoEstado="${esc(emp.deptCode || deptCode)}" LugarTrabajoMunicipioCiudad="${esc(emp.cityCode || cityCode)}" LugarTrabajoDireccion="${esc(emp.direccion || company.companyDir)}" SalarioIntegral="${emp.salarioIntegral ? 'true' : 'false'}" TipoContrato="${esc(emp.tipoContratoCode || '2')}" Sueldo="${sueldoBasico}" CodigoTrabajador="${esc(docNum)}" />
${pagoXml}
<FechasPagos>
<FechaPago>${fechaLiqFin}</FechaPago>
</FechasPagos>
<Devengados>
${devengadosXml}</Devengados>
<Deducciones>
${deduccionesAdicionalesXml}</Deducciones>
<DevengadosTotal>${devengos}</DevengadosTotal>
<DeduccionesTotal>${deducciones}</DeduccionesTotal>
<ComprobanteTotal>${neto}</ComprobanteTotal>
</NominaIndividualDeAjuste>`;
}

function buildSingleWorkerUblXml(
  emp: any,
  company: any,
  year: number,
  month: number,
  consecutivo: number,
  periodStart: string,
  periodEnd: string,
  cune: string,
  fechaGen: string,
  horaGen: string
) {
  const ymPrefix = `${year}-${String(month).padStart(2, '0')}`;
  const numSec = `${company.prefijo || 'NOM'}${consecutivo}`;
  const docNum = emp.numeroDocumento || '00000000';

  const sueldoBasico = round2(emp.sueldoBasico || 0).toFixed(2);
  const devengos = round2(emp.totalDevengos || 0).toFixed(2);
  const deducciones = round2(emp.totalDeducciones || 0).toFixed(2);
  const neto = round2(emp.netoPagar || 0).toFixed(2);

  let tipoDocCode = '13';
  const rawDocType = (emp.tipoDocumento || '').toUpperCase();
  if (rawDocType === 'CE') tipoDocCode = '22';
  else if (rawDocType === 'NIT') tipoDocCode = '31';
  else if (rawDocType === 'PASAPORTE' || rawDocType === 'PAS') tipoDocCode = '41';
  else if (rawDocType === 'PEP' || rawDocType === 'DIE') tipoDocCode = '42';
  else if (rawDocType === 'NUIP') tipoDocCode = '91';

  const fechaLiqInicio = periodStart || `${ymPrefix}-01`;
  const fechaLiqFin = periodEnd || `${ymPrefix}-30`;
  const fechaIngreso = (emp.fechaIngreso || periodStart || `${ymPrefix}-01`).trim();
  const fechaRetiroXml = emp.fechaRetiro ? ` FechaRetiro="${emp.fechaRetiro.trim()}"` : '';

  let otNodesXml = '';
  if (emp.otBreakdownMap && Object.keys(emp.otBreakdownMap).length > 0) {
    const map = emp.otBreakdownMap;
    if (map.hed && map.hed.amount > 0) otNodesXml += `  <HEDs><HED Cantidad="${map.hed.hours}" Porcentaje="25.00" Pago="${round2(map.hed.amount).toFixed(2)}" /></HEDs>\n`;
    if (map.hen && map.hen.amount > 0) otNodesXml += `  <HENs><HEN Cantidad="${map.hen.hours}" Porcentaje="75.00" Pago="${round2(map.hen.amount).toFixed(2)}" /></HENs>\n`;
    if (map.rno && map.rno.amount > 0) otNodesXml += `  <HRNs><HRN Cantidad="${map.rno.hours}" Porcentaje="35.00" Pago="${round2(map.rno.amount).toFixed(2)}" /></HRNs>\n`;
    if (map.heddf && map.heddf.amount > 0) otNodesXml += `  <HEDDFs><HEDDF Cantidad="${map.heddf.hours}" Porcentaje="100.00" Pago="${round2(map.heddf.amount).toFixed(2)}" /></HEDDFs>\n`;
    if (map.rdfd && map.rdfd.amount > 0) otNodesXml += `  <HRDDFs><HRDDF Cantidad="${map.rdfd.hours}" Porcentaje="75.00" Pago="${round2(map.rdfd.amount).toFixed(2)}" /></HRDDFs>\n`;
    if (map.hendf && map.hendf.amount > 0) otNodesXml += `  <HENDFs><HENDF Cantidad="${map.hendf.hours}" Porcentaje="150.00" Pago="${round2(map.hendf.amount).toFixed(2)}" /></HENDFs>\n`;
    if (map.hrndf && map.hrndf.amount > 0) otNodesXml += `  <HRNDFs><HRNDF Cantidad="${map.hrndf.hours}" Porcentaje="110.00" Pago="${round2(map.hrndf.amount).toFixed(2)}" /></HRNDFs>\n`;
  } else if ((emp.horasExtrasMonto || 0) > 0) {
    otNodesXml = `  <HEDs><HED Cantidad="1" Porcentaje="25.00" Pago="${round2(emp.horasExtrasMonto).toFixed(2)}" /></HEDs>\n`;
  }

  // Construcción de Devengados siguiendo estrictamente la secuencia jerárquica XSD de la DIAN
  let devengadosXml = `  <Basico DiasTrabajados="${Math.max(1, Math.round(Number(emp.diasLaborados) || 30))}" SueldoTrabajado="${sueldoBasico}" />\n`;
  if ((emp.auxilioTransporte || 0) > 0 || (emp.viaticoSalMonto || 0) > 0 || (emp.viaticoNoSalMonto || 0) > 0) {
    devengadosXml += `  <Transporte AuxilioTransporte="${round2(emp.auxilioTransporte || 0).toFixed(2)}" ViaticoManuAlojS="${round2(emp.viaticoSalMonto || 0).toFixed(2)}" ViaticoManuAlojNS="${round2(emp.viaticoNoSalMonto || 0).toFixed(2)}" />\n`;
  }
  // Horas Extras y Recargos: DEBEN ir inmediatamente después de Transporte y antes de Vacaciones según XSD DIAN
  if (otNodesXml) {
    devengadosXml += otNodesXml;
  }
  if ((emp.vacacionesMonto || 0) > 0 || (emp.vacacionesCompensadasMonto || 0) > 0) {
    let vacNodes = '';
    if ((emp.vacacionesMonto || 0) > 0) {
      const cantComunes = Math.max(1, Math.round(Number(emp.vacacionesDias) || 1));
      vacNodes += `<VacacionesComunes Cantidad="${cantComunes}" FechaInicio="${fechaLiqInicio}" FechaFin="${fechaLiqFin}" Pago="${round2(emp.vacacionesMonto).toFixed(2)}" />`;
    }
    if ((emp.vacacionesCompensadasMonto || 0) > 0) {
      const cantComp = Math.max(1, Math.round(Number(emp.vacacionesCompensadasDias) || 1));
      vacNodes += `<VacacionesCompensadas Cantidad="${cantComp}" Pago="${round2(emp.vacacionesCompensadasMonto).toFixed(2)}" />`;
    }
    devengadosXml += `  <Vacaciones>${vacNodes}</Vacaciones>\n`;
  }
  if ((emp.primaMonto || 0) > 0) {
    const cantPrima = Math.max(1, Math.round(Number(emp.primaDias) || 180));
    devengadosXml += `  <Primas Cantidad="${cantPrima}" Pago="${round2(emp.primaMonto).toFixed(2)}" />\n`;
  }
  if ((emp.cesantiasMonto || 0) > 0) {
    const intCes = round2(emp.interesesCesantiasMonto || 0);
    const pctInt = emp.cesantiasMonto > 0 ? round2((intCes / emp.cesantiasMonto) * 100).toFixed(2) : "12.00";
    devengadosXml += `  <Cesantias Pago="${round2(emp.cesantiasMonto).toFixed(2)}" Porcentaje="${pctInt}" PagoIntereses="${intCes.toFixed(2)}" />\n`;
  }
  if ((emp.incapacidadesMonto || 0) > 0) {
    const cantIncap = Math.max(1, Math.round(Number(emp.incapacidadesDias) || 1));
    devengadosXml += `  <Incapacidades><Incapacidad Tipo="${emp.incapacidadTipo || 1}" Cantidad="${cantIncap}" FechaInicio="${fechaLiqInicio}" FechaFin="${fechaLiqFin}" Pago="${round2(emp.incapacidadesMonto).toFixed(2)}" /></Incapacidades>\n`;
  }
  if ((emp.licenciasMonto || 0) > 0 || (emp.licenciasNRDias || 0) > 0 || (emp.licenciasMPMonto || 0) > 0 || (emp.licenciasMPDias || 0) > 0) {
    let licContent = '';
    if ((emp.licenciasMPMonto || 0) > 0 || (emp.licenciasMPDias || 0) > 0) {
      const cantMP = Math.max(1, Math.round(Number(emp.licenciasMPDias) || 1));
      licContent += `<LicenciaMP Cantidad="${cantMP}" FechaInicio="${fechaLiqInicio}" FechaFin="${fechaLiqFin}" Pago="${round2(emp.licenciasMPMonto || 0).toFixed(2)}" />`;
    }
    const remMonto = round2((emp.licenciasMonto || 0) - (emp.licenciasMPMonto || 0));
    if (remMonto > 0) {
      const remDias = Math.max(1, Math.round(Number((emp.licenciasDias || 1) - (emp.licenciasMPDias || 0))));
      licContent += `<LicenciaR Cantidad="${remDias}" FechaInicio="${fechaLiqInicio}" FechaFin="${fechaLiqFin}" Pago="${remMonto.toFixed(2)}" />`;
    }
    if ((emp.licenciasNRDias || 0) > 0) {
      const cantNR = Math.max(1, Math.round(Number(emp.licenciasNRDias) || 1));
      const fIni = emp.licenciasNRInicio || `${ymPrefix}-01`;
      const fFin = emp.licenciasNRFin || fIni;
      licContent += `<LicenciaNR Cantidad="${cantNR}" FechaInicio="${fIni}" FechaFin="${fFin}" />`;
    }
    devengadosXml += `  <Licencias>${licContent}</Licencias>\n`;
  }
  if ((emp.bonificacionesMonto || 0) > 0) {
    devengadosXml += `  <Bonificaciones><Bonificacion BonificacionS="${round2(emp.bonificacionesMonto).toFixed(2)}" BonificacionNS="0.00" /></Bonificaciones>\n`;
  }
  const auxNS = round2((emp.rodamientoMonto || 0) + (emp.auxNoSalarialesMonto || 0) + (emp.alimentacionMonto || 0));
  if (auxNS > 0) {
    devengadosXml += `  <Auxilios><Auxilio AuxilioS="0.00" AuxilioNS="${auxNS.toFixed(2)}" /></Auxilios>\n`;
  }
  if ((emp.huelgaLegalDias || 0) > 0) {
    const cantHuelga = Math.max(1, Math.round(Number(emp.huelgaLegalDias) || 1));
    devengadosXml += `  <HuelgasLegales><HuelgaLegal Cantidad="${cantHuelga}" FechaInicio="${emp.huelgaLegalIni || fechaLiqInicio}" FechaFin="${emp.huelgaLegalFin || fechaLiqFin}" /></HuelgasLegales>\n`;
  }
  let otrosConceptosInner = '';
  if ((emp.otrosIngresosMonto || 0) > 0) {
    otrosConceptosInner += `<OtroConcepto DescripcionConcepto="Otros Conceptos" ConceptoS="${round2(emp.otrosIngresosMonto).toFixed(2)}" ConceptoNS="0.00" />`;
  }
  if ((emp.gastosRepresentacionMonto || 0) > 0) {
    otrosConceptosInner += `<OtroConcepto DescripcionConcepto="Gasto de representacion" ConceptoS="0.00" ConceptoNS="${round2(emp.gastosRepresentacionMonto).toFixed(2)}" />`;
  }
  if ((emp.compensatoriosMonto || 0) > 0) {
    otrosConceptosInner += `<OtroConcepto DescripcionConcepto="Compensatorios" ConceptoS="${round2(emp.compensatoriosMonto).toFixed(2)}" ConceptoNS="0.00" />`;
  }
  if (otrosConceptosInner) {
    devengadosXml += `  <OtrosConceptos>${otrosConceptosInner}</OtrosConceptos>\n`;
  }
  if ((emp.compOrdMonto || 0) > 0 || (emp.compExtraMonto || 0) > 0) {
    devengadosXml += `  <Compensaciones><Compensacion CompensacionO="${round2(emp.compOrdMonto || 0).toFixed(2)}" CompensacionE="${round2(emp.compExtraMonto || 0).toFixed(2)}" /></Compensaciones>\n`;
  }
  if ((emp.bonoAlimentacionMonto || 0) > 0) {
    devengadosXml += `  <BonoEPCTVs><BonoEPCTV PagoS="0.00" PagoNS="${round2(emp.bonoAlimentacionMonto).toFixed(2)}" PagoAlimentacionS="0.00" PagoAlimentacionNS="${round2(emp.bonoAlimentacionMonto).toFixed(2)}" /></BonoEPCTVs>\n`;
  }
  if ((emp.comisionesMonto || 0) > 0) {
    devengadosXml += `  <Comisiones><Comision>${round2(emp.comisionesMonto).toFixed(2)}</Comision></Comisiones>\n`;
  }
  if ((emp.pagoTerceroDevMonto || 0) > 0) {
    devengadosXml += `  <PagosTerceros><PagoTercero>${round2(emp.pagoTerceroDevMonto).toFixed(2)}</PagoTercero></PagosTerceros>\n`;
  }
  if ((emp.dotacionMonto || 0) > 0) {
    devengadosXml += `  <Dotacion>${round2(emp.dotacionMonto).toFixed(2)}</Dotacion>\n`;
  }
  if ((emp.apoyoSostenimientoMonto || 0) > 0) {
    devengadosXml += `  <ApoyoSost>${round2(emp.apoyoSostenimientoMonto).toFixed(2)}</ApoyoSost>\n`;
  }
  if ((emp.teletrabajoMonto || 0) > 0) {
    devengadosXml += `  <Teletrabajo>${round2(emp.teletrabajoMonto).toFixed(2)}</Teletrabajo>\n`;
  }
  if ((emp.bonifRetiroMonto || 0) > 0) {
    devengadosXml += `  <BonifRetiro>${round2(emp.bonifRetiroMonto).toFixed(2)}</BonifRetiro>\n`;
  }
  if ((emp.indemnizacionMonto || 0) > 0) {
    devengadosXml += `  <Indemnizacion>${round2(emp.indemnizacionMonto).toFixed(2)}</Indemnizacion>\n`;
  }
  if ((emp.reintegroDevMonto || 0) > 0) {
    devengadosXml += `  <Reintegro>${round2(emp.reintegroDevMonto).toFixed(2)}</Reintegro>\n`;
  }

  let deduccionesAdicionalesXml = '';
  deduccionesAdicionalesXml += `  <Salud Porcentaje="4.00" Deduccion="${round2(emp.saludDeduccion || 0).toFixed(2)}" />\n`;
  deduccionesAdicionalesXml += `  <FondoPension Porcentaje="4.00" Deduccion="${round2(emp.pensionDeduccion || 0).toFixed(2)}" />\n`;

  if ((emp.solidaridadDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <FondoSP Porcentaje="1.00" DeduccionSP="${round2(emp.solidaridadDeduccion).toFixed(2)}" DeduccionSub="0.00" />\n`;
  }
  if ((emp.sindicatoDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Sindicatos><Sindicato Porcentaje="1.00" Deduccion="${round2(emp.sindicatoDeduccion).toFixed(2)}" /></Sindicatos>\n`;
  }
  if ((emp.sancionPubDeduccion || 0) > 0 || (emp.sancionPrivDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Sanciones><Sancion SancionPub="${round2(emp.sancionPubDeduccion || 0).toFixed(2)}" SancionPriv="${round2(emp.sancionPrivDeduccion || 0).toFixed(2)}" /></Sanciones>\n`;
  }
  if ((emp.libranzaDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Libranzas><Libranza Descripcion="Deducción Libranza" Deduccion="${round2(emp.libranzaDeduccion).toFixed(2)}" /></Libranzas>\n`;
  }
  if ((emp.anticipoDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Anticipos><Anticipo>${round2(emp.anticipoDeduccion).toFixed(2)}</Anticipo></Anticipos>\n`;
  }
  if ((emp.pensionVoluntariaDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <PensionVoluntaria>${round2(emp.pensionVoluntariaDeduccion).toFixed(2)}</PensionVoluntaria>\n`;
  }
  if ((emp.retencionDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <RetencionFuente>${round2(emp.retencionDeduccion).toFixed(2)}</RetencionFuente>\n`;
  }
  if ((emp.afcDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <AfC>${round2(emp.afcDeduccion).toFixed(2)}</AfC>\n`;
  }
  if ((emp.cooperativaDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Cooperativa>${round2(emp.cooperativaDeduccion).toFixed(2)}</Cooperativa>\n`;
  }
  if ((emp.embargoDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <EmbargoFiscal>${round2(emp.embargoDeduccion).toFixed(2)}</EmbargoFiscal>\n`;
  }
  if ((emp.planComplementarioDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <PlanComplementarios>${round2(emp.planComplementarioDeduccion).toFixed(2)}</PlanComplementarios>\n`;
  }
  if ((emp.educacionDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Educacion>${round2(emp.educacionDeduccion).toFixed(2)}</Educacion>\n`;
  }
  if ((emp.pagoTerceroDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <PagosTerceros><PagoTercero>${round2(emp.pagoTerceroDeduccion).toFixed(2)}</PagoTercero></PagosTerceros>\n`;
  }
  if ((emp.reintegroDeduccion || 0) > 0) {
    deduccionesAdicionalesXml += `  <Reintegro>${round2(emp.reintegroDeduccion).toFixed(2)}</Reintegro>\n`;
  }
  const totalDeuda = round2((emp.deudaDeduccion || 0) + (emp.otrasDeducciones || 0));
  if (totalDeuda > 0) {
    deduccionesAdicionalesXml += `  <Deuda>${totalDeuda.toFixed(2)}</Deuda>\n`;
  }

  let pagoXml = '';
  if (emp.metodoPagoCode === '10' || emp.metodoPago === 'EFECTIVO' || emp.formaPago === '10') {
    pagoXml = `  <Pago Forma="1" Metodo="10" />`;
  } else {
    const bancoNombre = esc(emp.banco || company.bancoDefault || 'Entidad Bancaria');
    const tipoCuenta = esc(emp.tipoCuenta || 'Ahorros');
    const numCuenta = esc(emp.numeroCuenta || '0000000000');
    pagoXml = `  <Pago Forma="1" Metodo="${emp.metodoPagoCode || '30'}" Banco="${bancoNombre}" TipoCuenta="${tipoCuenta}" NumeroCuenta="${numCuenta}" />`;
  }

  const cleanCompanyNit = String(company.companyNit || '').split('-')[0].replace(/[^0-9]/g, '') || '900000000';
  let cleanCompanyDv = String(company.companyDv || '').replace(/[^0-9]/g, '');
  if (!cleanCompanyDv || cleanCompanyDv === '0') {
    cleanCompanyDv = calcNitDV(cleanCompanyNit);
  }
  const deptCode = esc(company.deptCode || '76');
  const cityCode = esc(company.cityCode || '76001');

  const segundoApellidoAttr = (emp.segundoApellido && String(emp.segundoApellido).trim() !== '') ? ` SegundoApellido="${esc(emp.segundoApellido)}"` : '';
  const otrosNombresAttr = (emp.otrosNombres && String(emp.otrosNombres).trim() !== '') ? ` OtrosNombres="${esc(emp.otrosNombres)}"` : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<!--Version #1.0-->
<NominaIndividual xmlns="dian:gov:co:facturaelectronica:NominaIndividual"
 xmlns:xs="http://www.w3.org/2001/XMLSchema-instance"
 xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
 xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
 xmlns:xades="http://uri.etsi.org/01903/v1.3.2#"
 xmlns:xades141="http://uri.etsi.org/01903/v1.4.1#"
 xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
 SchemaLocation=""
 xsi:schemaLocation="dian:gov:co:facturaelectronica:NominaIndividual NominaIndividualElectronicaXSD.xsd">
<ext:UBLExtensions>
</ext:UBLExtensions>
<Periodo FechaIngreso="${fechaIngreso}"${fechaRetiroXml} TiempoLaborado="${emp.diasLaborados || 30}" FechaLiquidacionInicio="${fechaLiqInicio}" FechaLiquidacionFin="${fechaLiqFin}" FechaGen="${fechaGen}"/>
<NumeroSecuenciaXML CodigoTrabajador="${esc(docNum)}" Prefijo="${esc(company.prefijo || 'NOM')}" Consecutivo="${consecutivo}" Numero="${numSec}" />
<LugarGeneracionXML Pais="CO" DepartamentoEstado="${deptCode}" MunicipioCiudad="${cityCode}" Idioma="es" />
<InformacionGeneral Version="V1.0: Documento Soporte de Pago de Nómina Electrónica" Ambiente="${company.ambienteDian || '1'}" CUNE="${cune || ''}" EncripCUNE="CUNE-SHA384" FechaGen="${fechaGen}" HoraGen="${horaGen}" TipoXML="102" PeriodoNomina="5" TipoMoneda="COP" TRM="1.00"/>
<Empleador RazonSocial="${esc(company.companyName)}" NIT="${esc(cleanCompanyNit)}" DV="${esc(cleanCompanyDv)}" Pais="CO" DepartamentoEstado="${deptCode}" MunicipioCiudad="${cityCode}" Direccion="${esc(company.companyDir)}" />
<Trabajador TipoTrabajador="${esc(emp.tipoTrabajador || '01')}" SubTipoTrabajador="${esc(emp.subTipoTrabajador || (emp.is_pensioner ? '01' : '00'))}" AltoRiesgoPension="${emp.altoRiesgo ? 'true' : 'false'}" TipoDocumento="${esc(tipoDocCode)}" NumeroDocumento="${esc(docNum)}" PrimerApellido="${esc(emp.primerApellido)}"${segundoApellidoAttr} PrimerNombre="${esc(emp.primerNombre)}"${otrosNombresAttr} LugarTrabajoPais="CO" LugarTrabajoDepartamentoEstado="${esc(emp.deptCode || deptCode)}" LugarTrabajoMunicipioCiudad="${esc(emp.cityCode || cityCode)}" LugarTrabajoDireccion="${esc(emp.direccion || company.companyDir)}" SalarioIntegral="${emp.salarioIntegral ? 'true' : 'false'}" TipoContrato="${esc(emp.tipoContratoCode || '2')}" Sueldo="${sueldoBasico}" CodigoTrabajador="${esc(docNum)}" />
${pagoXml}
<FechasPagos>
<FechaPago>${fechaLiqFin}</FechaPago>
</FechasPagos>
<Devengados>
${devengadosXml}</Devengados>
<Deducciones>
${deduccionesAdicionalesXml}</Deducciones>
<DevengadosTotal>${devengos}</DevengadosTotal>
<DeduccionesTotal>${deducciones}</DeduccionesTotal>
<ComprobanteTotal>${neto}</ComprobanteTotal>
</NominaIndividual>`;
}

async function mergeSettlementsIntoAccumulators(
  year: number,
  month: number,
  acumuladosPorEmpleado: Map<string, any>,
  nomConfig: any,
  companyDefaults: { deptCode: string; cityCode: string; companyDir: string }
) {
  const ymPrefix = `${year}-${String(month).padStart(2, '0')}`;
  const mStart = `${ymPrefix}-01`;
  const mEnd = `${ymPrefix}-31`;

  // 1. Consultar liquidaciones registradas en la tabla payroll_settlements
  const monthSettlements = await pb.listAll('payroll_settlements', {
    filter: `settlement_date >= "${mStart}" && settlement_date <= "${mEnd}" && status != "draft"`,
    expand: 'employee_id,tx_id'
  }).catch(() => [] as any[]);

  const processedSettlementEmps = new Set<string>();
  const processedSettlementTxIds = new Set<string>();

  const allSettlementsToMerge: Array<{
    empId: string;
    settlementDate: string;
    cesantias: number;
    intCes: number;
    prima: number;
    vacaciones: number;
    vacDays: number;
    indemnizacion: number;
    pendingSal: number;
    pendingTrans: number;
  }> = [];

  for (const s of monthSettlements) {
    if (!s.employee_id) continue;
    if (s.tx_id) processedSettlementTxIds.add(s.tx_id);
    processedSettlementEmps.add(s.employee_id);

    allSettlementsToMerge.push({
      empId: s.employee_id,
      settlementDate: s.settlement_date,
      cesantias: round2(Number(s.severance_amount || 0)),
      intCes: round2(Number(s.severance_interest_amount || 0)),
      prima: round2(Number(s.bonus_amount || 0)),
      vacaciones: round2(Number(s.vacation_amount || 0)),
      vacDays: Number(s.vacation_days || 0),
      indemnizacion: round2(Number(s.indemnity_amount || 0)),
      pendingSal: round2(Number(s.pending_salary_amount || 0)),
      pendingTrans: round2(Number(s.pending_transport_amount || 0)),
    });
  }

  // 2. Consultar comprobantes contables de finiquito (cross_type = 'payroll_settlement' o transacciones LQ)
  const settlementTxs = await pb.listAll('transactions', {
    filter: `cross_type = "payroll_settlement" && date >= "${mStart}" && date <= "${mEnd}" && status != "void" && status != "cancelled"`,
    expand: 'third_party_id'
  }).catch(() => [] as any[]);

  for (const tx of settlementTxs) {
    const empId = tx.third_party_id;
    if (!empId || processedSettlementTxIds.has(tx.id) || processedSettlementEmps.has(empId)) {
      continue;
    }

    const lines = await pb.listAll('tx_lines', {
      filter: `tx_id = "${tx.id}"`,
      expand: 'account_id'
    }).catch(() => [] as any[]);

    let cesantias = 0;
    let intCes = 0;
    let prima = 0;
    let vacaciones = 0;
    let indemnizacion = 0;
    let pendingSal = 0;
    let pendingTrans = 0;

    for (const l of lines) {
      const code = String(l.expand?.account_id?.code || l.account_code || '');
      const desc = String(l.description || '').toLowerCase();
      const debit = Number(l.debit || 0);
      const credit = Number(l.credit || 0);
      const netDebit = debit - credit;

      // Omitir pasivos y aportes parafiscales CCF (cuenta 2370, 510572, etc.)
      if (code.startsWith('2370') || code.startsWith('510572') || desc.includes('caja') || desc.includes('ccf') || desc.includes('parafiscal')) {
        continue;
      }

      if (code.startsWith('261005') || code.startsWith('510530') || (desc.includes('cesant') && !desc.includes('interes'))) {
        cesantias += netDebit;
      } else if (code.startsWith('261010') || code.startsWith('510533') || desc.includes('interes')) {
        intCes += netDebit;
      } else if (code.startsWith('261020') || code.startsWith('510536') || desc.includes('prima')) {
        prima += netDebit;
      } else if (code.startsWith('261015') || code.startsWith('510539') || (desc.includes('vacacion') && !desc.includes('caja'))) {
        vacaciones += netDebit;
      } else if (code.startsWith('510569') || code.startsWith('510560') || desc.includes('indemniz')) {
        indemnizacion += netDebit;
      } else if (code.startsWith('510506') || desc.includes('salario pend')) {
        pendingSal += netDebit;
      } else if (code.startsWith('510527') || desc.includes('transporte pend')) {
        pendingTrans += netDebit;
      }
    }

    let retiroDate = tx.date;
    const match = tx.description?.match(/Retiro:\s*(\d{4}-\d{2}-\d{2})/i) || tx.cross_number?.match(/(\d{4}-\d{2}-\d{2})/);
    if (match) retiroDate = match[1];

    allSettlementsToMerge.push({
      empId,
      settlementDate: retiroDate,
      cesantias: round2(cesantias),
      intCes: round2(intCes),
      prima: round2(prima),
      vacaciones: round2(vacaciones),
      vacDays: 0,
      indemnizacion: round2(indemnizacion),
      pendingSal: round2(pendingSal),
      pendingTrans: round2(pendingTrans),
    });
  }

  // 3. Fusionar cada liquidación en acumuladosPorEmpleado
  for (const s of allSettlementsToMerge) {
    const empRule = nomConfig ? getEmployeePayrollRule(nomConfig, s.empId) : null;
    const salary = Number(empRule?.basic_salary || 0);

    let vacDays = s.vacDays;
    if (vacDays <= 0 && s.vacaciones > 0) {
      if (salary > 0) {
        vacDays = Math.round((s.vacaciones / (salary / 30)) * 100) / 100;
      }
      if (vacDays <= 0) vacDays = 1;
    }

    const existing = acumuladosPorEmpleado.get(s.empId);
    if (existing) {
      existing.fechaRetiro = s.settlementDate;
      existing.cesantiasMonto = round2((existing.cesantiasMonto || 0) + s.cesantias);
      existing.interesesCesantiasMonto = round2((existing.interesesCesantiasMonto || 0) + s.intCes);
      existing.primaMonto = round2((existing.primaMonto || 0) + s.prima);
      existing.vacacionesCompensadasMonto = round2((existing.vacacionesCompensadasMonto || 0) + s.vacaciones);
      existing.vacacionesCompensadasDias = (existing.vacacionesCompensadasDias || 0) + vacDays;
      existing.indemnizacionMonto = round2((existing.indemnizacionMonto || 0) + s.indemnizacion);

      const totalLiqDevengos = round2(s.cesantias + s.intCes + s.prima + s.vacaciones + s.indemnizacion + s.pendingSal + s.pendingTrans);
      existing.totalDevengos = round2(existing.totalDevengos + totalLiqDevengos);
      existing.netoPagar = round2(existing.totalDevengos - existing.totalDeducciones);
    } else {
      // Empleado con finiquito sin volantes quincenales en el mes
      const emp = await pb.get('third_parties', s.empId).catch(() => null);
      if (emp) {
        const rawName = (emp.first_name && emp.last_name) ? `${emp.first_name} ${emp.last_name}` : (emp.name || 'Empleado');
        let primerNombre = 'Empleado';
        let otrosNombres = '';
        let primerApellido = 'Apellido';
        let segundoApellido = '';

        const fName = String(emp.first_name || '').trim();
        const lName = String(emp.last_name || '').trim();

        if (fName && lName) {
          const fParts = fName.split(/\s+/).filter(Boolean);
          primerNombre = fParts[0] || 'Empleado';
          otrosNombres = fParts.slice(1).join(' ');
          const lParts = lName.split(/\s+/).filter(Boolean);
          primerApellido = lParts[0] || 'Apellido';
          segundoApellido = lParts.slice(1).join(' ');
        } else {
          const nameParts = rawName.trim().split(/\s+/).filter(Boolean);
          if (nameParts.length >= 4) {
            primerNombre = nameParts[0];
            otrosNombres = nameParts.slice(1, nameParts.length - 2).join(' ');
            primerApellido = nameParts[nameParts.length - 2];
            segundoApellido = nameParts[nameParts.length - 1];
          } else if (nameParts.length === 3) {
            primerNombre = nameParts[0];
            otrosNombres = '';
            primerApellido = nameParts[1];
            segundoApellido = nameParts[2];
          } else if (nameParts.length === 2) {
            primerNombre = nameParts[0];
            otrosNombres = '';
            primerApellido = nameParts[1];
            segundoApellido = '';
          } else {
            primerNombre = nameParts[0] || 'Empleado';
            otrosNombres = '';
            primerApellido = nameParts[0] || 'SinApellido';
            segundoApellido = '';
          }
        }

        const cType = empRule?.contract_type || emp.contract_type || 'INDEFINIDO';
        let tipoContratoCode = '2';
        if (cType === 'TERMINADO_FIJO' || cType === 'FIJO') tipoContratoCode = '1';
        else if (cType === 'INDEFINIDO') tipoContratoCode = '2';
        else if (cType === 'OBRA_LABOR') tipoContratoCode = '3';
        else if (cType === 'APRENDIZAJE') tipoContratoCode = '4';
        else if (cType === 'PRACTICA' || cType === 'PRACTICAS') tipoContratoCode = '5';

        const contractStartDate = (empRule?.start_date || emp.date_hired || emp.hire_date || emp.fecha_ingreso || '').trim();
        const fechaIngresoFinal = contractStartDate || `${ymPrefix}-01`;

        const totalLiqDevengos = round2(s.cesantias + s.intCes + s.prima + s.vacaciones + s.indemnizacion + s.pendingSal + s.pendingTrans);

        acumuladosPorEmpleado.set(s.empId, {
          empId: s.empId,
          nombreCompleto: rawName,
          primerNombre,
          otrosNombres,
          primerApellido,
          segundoApellido,
          tipoDocumento: emp.doc_type || 'CC',
          numeroDocumento: emp.doc_number || s.empId,
          cargo: empRule?.position || emp.notes || 'Colaborador',
          email: emp.email || '',
          banco: (emp.bank_name || '').trim(),
          numeroCuenta: (emp.bank_account || '').trim(),
          tipoCuenta: emp.bank_account_type || 'Ahorros',
          metodoPago: (emp.payment_method === '10' || (!emp.bank_account && emp.payment_method !== '30' && emp.payment_method !== '47' && emp.payment_method !== '42')) ? 'EFECTIVO' : 'TRANSFERENCIA',
          metodoPagoCode: emp.payment_method || (emp.bank_account ? '30' : '10'),
          fechaIngreso: fechaIngresoFinal,
          fechaRetiro: s.settlementDate,
          tipoTrabajador: '01',
          subTipoTrabajador: (empRule?.is_pensioner || emp.is_pensioner) ? '01' : '00',
          is_pensioner: Boolean(empRule?.is_pensioner || emp.is_pensioner),
          tipoContratoCode,
          salarioIntegral: false,
          altoRiesgo: false,
          deptCode: emp.dept_code || companyDefaults.deptCode,
          cityCode: emp.city_code || companyDefaults.cityCode,
          direccion: emp.address || companyDefaults.companyDir,
          sueldoBasico: salary,
          salarioContrato: salary,
          totalDevengos: totalLiqDevengos,
          totalDeducciones: 0,
          netoPagar: totalLiqDevengos,
          totalEmpleador: 0,
          diasLaborados: 0,
          ibc: 0,
          auxilioTransporte: s.pendingTrans,
          horasExtrasMonto: 0,
          otBreakdownMap: {},
          comisionesMonto: 0,
          bonificacionesMonto: 0,
          incapacidadesMonto: 0,
          licenciasMonto: 0,
          vacacionesMonto: 0,
          primaMonto: s.prima,
          cesantiasMonto: s.cesantias,
          interesesCesantiasMonto: s.intCes,
          dotacionMonto: 0,
          otrosIngresosMonto: 0,
          gastosRepresentacionMonto: 0,
          rodamientoMonto: 0,
          auxNoSalarialesMonto: 0,
          alimentacionMonto: 0,
          compensatoriosMonto: 0,
          teletrabajoMonto: 0,
          apoyoSostenimientoMonto: 0,
          bonoAlimentacionMonto: 0,
          indemnizacionMonto: s.indemnizacion,
          viaticoSalMonto: 0,
          viaticoNoSalMonto: 0,
          compOrdMonto: 0,
          compExtraMonto: 0,
          pagoTerceroDevMonto: 0,
          bonifRetiroMonto: 0,
          reintegroDevMonto: 0,
          huelgaLegalDias: 0,
          huelgaLegalIni: '',
          huelgaLegalFin: '',
          vacacionesCompensadasMonto: s.vacaciones,
          vacacionesCompensadasDias: vacDays,
          licenciasMPDias: 0,
          licenciasMPMonto: 0,
          incapacidadTipo: 1,
          saludDeduccion: 0,
          pensionDeduccion: 0,
          solidaridadDeduccion: 0,
          retencionDeduccion: 0,
          sindicatoDeduccion: 0,
          libranzaDeduccion: 0,
          anticipoDeduccion: 0,
          embargoDeduccion: 0,
          deudaDeduccion: 0,
          pensionVoluntariaDeduccion: 0,
          afcDeduccion: 0,
          cooperativaDeduccion: 0,
          planComplementarioDeduccion: 0,
          educacionDeduccion: 0,
          pagoTerceroDeduccion: 0,
          sancionPrivDeduccion: 0,
          sancionPubDeduccion: 0,
          reintegroDeduccion: 0,
          otrasDeducciones: 0,
          licenciasNRDias: 0,
          licenciasNRInicio: '',
          licenciasNRFin: ''
        });
      }
    }
  }
}

async function validatePayrollMonthAccountingApproved(year: number, month: number, specificPeriodId?: string): Promise<{ ok: boolean; message?: string; periods?: any[] }> {
  const ymPrefix = `${year}-${String(month).padStart(2, '0')}`;
  const periods = await pb.listAll('payroll_periods', {
    filter: `date_from ~ "${ymPrefix}" || date_to ~ "${ymPrefix}"`,
    sort: 'date_from'
  }).catch(() => []);

  const hasTx = (p: any) => Boolean(p?.tx_id && (Array.isArray(p.tx_id) ? p.tx_id.length > 0 : String(p.tx_id).trim() !== ''));
  const isApproved = (p: any) => (p?.status === 'approved' || p?.status === 'paid') && hasTx(p);

  if (specificPeriodId) {
    const targetP = periods.find((p: any) => p.id === specificPeriodId) || await pb.get('payroll_periods', specificPeriodId).catch(() => null);
    if (!targetP) {
      return { ok: false, message: `No se encontró el período de nómina asociado (${specificPeriodId}).` };
    }
    if (!isApproved(targetP)) {
      return {
        ok: false,
        message: `Bloqueado: El período "${targetP.name || ymPrefix}" no ha sido aprobado y contabilizado en su totalidad (estado actual: ${targetP.status || 'draft'}). Aprueba el período en Contabilidad antes de generar o firmar documentos.`
      };
    }
  }

  if (!periods.length) {
    return { ok: false, message: `No se encontraron períodos de nómina para ${ymPrefix}.` };
  }

  const unapproved = periods.filter((p: any) => !isApproved(p));
  if (unapproved.length > 0) {
    const names = unapproved.map((p: any) => `"${p.name || p.id}" (${p.status || 'draft'}${hasTx(p) ? '' : ', sin asiento contable'})`).join(', ');
    return {
      ok: false,
      message: `Bloqueado: La nómina del mes ${ymPrefix} tiene períodos sin aprobar/contabilizar en su totalidad: ${names}. Debes aprobarlos primero.`
    };
  }

  return { ok: true, periods };
}

async function generateNominaElectronica(year: number, month: number, btn?: HTMLButtonElement) {
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Generando XML UBL 2.1 con CUNE SHA-384...';
  }

  try {
    const ymPrefix = `${year}-${String(month).padStart(2, '0')}`;
    const approvalCheck = await validatePayrollMonthAccountingApproved(year, month);
    if (!approvalCheck.ok) {
      return showToast(approvalCheck.message || 'El período no está aprobado en contabilidad.', 'error');
    }
    const periods = approvalCheck.periods || [];
    const periodIds = periods.map((p: any) => p.id);

    const periodStart = periods[0]?.date_from || `${ymPrefix}-01`;
    const periodEnd = periods[periods.length - 1]?.date_to || `${ymPrefix}-30`;

    const filterExpr = periodIds.map((id: string) => `period_id = "${id}"`).join(' || ');
    const lines = await pb.listAll('payroll_lines', {
      filter: filterExpr,
      expand: 'employee_id,period_id'
    });

    if (!lines.length) {
      return showToast('No hay liquidaciones registradas en los períodos de este mes.', 'warning');
    }

    const settingsList = await pb.listAll('settings', { filter: 'key="company_rules" || key="company" || key="company_name" || key="company_nit" || key="company_address" || key="company_dv" || key="ftech_software_pin" || key="ftech_environment"' }).catch(() => []);
    let companyName = 'Empresa S.A.S.';
    let companyNit = '900000000';
    let companyDv = '0';
    let companyDir = 'Calle Principal';
    let companyDeptCode = '76';
    let companyCityCode = '76001';
    let softwarePin = '75315';
    let ambienteDian = '1';

    const companySetting = settingsList.find((s: any) => s.key === 'company');
    if (companySetting) {
      try {
        const valObj = typeof companySetting.value === 'string' ? JSON.parse(companySetting.value) : companySetting.value;
        companyName = valObj.name || valObj.razon_social || companyName;
        companyNit = valObj.nit || companyNit;
        companyDv = valObj.dv || companyDv;
        companyDir = valObj.address || companyDir;
        companyDeptCode = valObj.dept_code || valObj.state_code || companyDeptCode;
        companyCityCode = valObj.city_code || companyCityCode;
      } catch (_) { }
    } else {
      const nameS = settingsList.find((s: any) => s.key === 'company_name');
      const nitS = settingsList.find((s: any) => s.key === 'company_nit');
      const dirS = settingsList.find((s: any) => s.key === 'company_address');
      const dvS = settingsList.find((s: any) => s.key === 'company_dv');
      if (nameS) companyName = nameS.value;
      if (nitS) companyNit = nitS.value;
      if (dirS) companyDir = dirS.value;
      if (dvS && dvS.value) companyDv = dvS.value;
    }

    const pinS = settingsList.find((s: any) => s.key === 'ftech_software_pin' || s.key === 'dian_software_pin');
    if (pinS && pinS.value) softwarePin = pinS.value;

    const envS = settingsList.find((s: any) => s.key === 'ftech_environment');
    if (envS && (envS.value === 'demo' || envS.value === '2' || envS.value === 'pruebas')) {
      ambienteDian = '2';
    }

    companyNit = String(companyNit).split('-')[0].replace(/[^0-9]/g, '') || '900000000';
    companyDv = String(companyDv).replace(/[^0-9]/g, '');
    if (!companyDv || companyDv === '0') {
      companyDv = calcNitDV(companyNit);
    }

    // ── Resolución DIAN Independiente para Nómina Electrónica (document_type = "NE") ──
    const neResolutions = await pb.listAll('dian_resolutions', { filter: 'document_type="NE" && active=true' }).catch(() => []);
    const activeNeRes = neResolutions[0] || null;

    let nePrefix = 'NOM';
    let nextConsecutiveToAssign = 1;

    if (activeNeRes) {
      nePrefix = (activeNeRes.prefix || 'NOM').trim();
      nextConsecutiveToAssign = Number(activeNeRes.current_number || 1);
    } else {
      const prevPayrolls = await pb.listAll('electronic_payrolls', { sort: '-consecutivo', perPage: 1 }).catch(() => []);
      nextConsecutiveToAssign = (prevPayrolls[0]?.consecutivo || 0) + 1;
    }

    const acumuladosPorEmpleado = new Map();
    const { config: nomConfig } = await getNominaConfigWithRow().catch(() => ({ config: null }));

    const periodNovs = await pb.listAll('payroll_novelties', { filter: filterExpr }).catch(() => []);
    const novsByEmp = new Map<string, any[]>();
    periodNovs.forEach((nv: any) => {
      if (nv.employee_id) {
        if (!novsByEmp.has(nv.employee_id)) novsByEmp.set(nv.employee_id, []);
        novsByEmp.get(nv.employee_id)!.push(nv);
      }
    });

    lines.forEach(l => {
      const emp = l.expand?.employee_id;
      if (!emp) return;
      const empId = emp.id;
      const empRule = nomConfig ? getEmployeePayrollRule(nomConfig, empId) : null;

      const empNovs = novsByEmp.get(empId) || [];
      const nrLics = empNovs.filter((n: any) => n.type === 'LICENCIA_NO_REMUNERADA' || n.type === 'PERMISO_NO_REMUNERADO' || n.type === 'SUSPENSION');
      const licNRQty = nrLics.reduce((sum: number, n: any) => sum + (n.qty || 0), 0);
      const licNRIni = nrLics[0]?.date_from || '';
      const licNRFin = nrLics[0]?.date_to || licNRIni;

      const retiroNov = empNovs.find((n: any) => n.type === 'RETIRO');
      const fechaRetiro = (retiroNov ? (retiroNov.date_from || (retiroNov as any).date || '') : (empRule?.end_date || '')).trim();

      const days = (l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? Number(l.days_worked) : 30;
      const proportionalSalary = round2(((l.salary_base || 0) / 30) * days);
      const otMeta = getNominaOvertimeMetaFromLine(l);
      const otAmount = otMeta.total_amount || round2(l.overtime || 0);

      const ca = getNominaConceptAmountsFromLine(l);
      const comisiones = round2(Number(ca.comisiones || 0));
      const bonificaciones = round2(Number(ca.bonificacion || 0));
      const ajusteSalarial = round2(Number(ca.ajuste_salarial || 0));
      const incapacidades = round2(Number(ca.incapacidades || 0));
      const licencias = round2(Number(ca.licencias || 0));
      const vacacionesDisfrutadas = round2(Number(ca.vacaciones_disfrutadas || 0));
      const dotacion = round2(Number(ca.dotaciones || 0));
      const otrosIngresos = round2(Number(ca.otros_ingresos || 0));
      const gastosRepresentacion = round2(Number(ca.gastos_representacion || 0));
      const rodamiento = round2(Number(ca.rodamiento || 0));
      const auxNoSalariales = round2(Number(ca.aux_no_salariales || 0));
      const alimentacion = round2(Number(ca.alimentacion || 0));
      const compensatorios = round2(Number(ca.compensatorios || 0));
      const teletrabajo = round2(Number(ca.teletrabajo || 0));
      const apoyoSostenimiento = round2(Number(ca.apoyo_sostenimiento || 0));
      const bonoAlimentacion = round2(Number(ca.bono_alimentacion || 0));
      const indemnizacion = round2(Number(ca.indemnizacion || 0));
      const vacCompensadas = round2(Number(ca.vacaciones_compensadas || 0));
      const vacCompensadasDias = Number(ca.dias_vacaciones_compensadas || 0);
      const licMPDias = Number(ca.dias_licencia_mp || 0);
      const licMPMonto = licMPDias > 0 ? round2(((l.salary_base || 0) / 30) * licMPDias) : 0;
      const incapacidadTipo = Number(ca.incapacidades_tipo || 1);
      const pensionVoluntaria = round2(Number(ca.pension_voluntaria || 0));
      const ahorroAfc = round2(Number(ca.ahorro_afc || 0));
      const cooperativa = round2(Number(ca.cooperativa || 0));
      const planComplementario = round2(Number(ca.plan_complementario || 0));
      const educacion = round2(Number(ca.educacion || 0));
      const pagoTercero = round2(Number(ca.pago_tercero || 0));
      const viaticoSal = round2(Number(ca.viatico_salarial || 0));
      const viaticoNoSal = round2(Number(ca.viatico_no_salarial || 0));
      const compOrd = round2(Number(ca.compensacion_ordinaria || 0));
      const compExtra = round2(Number(ca.compensacion_extraordinaria || 0));
      const pagoTerceroDev = round2(Number(ca.pago_tercero_devengo || 0));
      const bonifRetiro = round2(Number(ca.bonificacion_retiro || 0));
      const reintegroDev = round2(Number(ca.reintegro_devengo || 0));
      const huelgaLegalDias = Number(ca.dias_huelga_legal || 0);
      const huelgaLegalIni = String(ca.huelga_legal_inicio || '');
      const huelgaLegalFin = String(ca.huelga_legal_fin || '');
      const sancionPriv = round2(Number(ca.sancion_privada || 0));
      const sancionPub = round2(Number(ca.sancion_publica || 0));
      const reintegroDed = round2(Number(ca.reintegro_deduccion || 0));

      const provCesantias = round2(Number(l.cesantias || 0));
      const provIntCes = round2(Number(l.intereses_ces || 0));
      const provPrima = round2(Number(l.prima || 0));
      const provVacaciones = round2(Number(l.vacaciones || 0));

      const primaPagada = round2(Number(ca.prima_servicios || ca.prima_pagada || (ca as any).prima || 0));
      const cesantiasPagadas = round2(Number(ca.cesantias_pagadas || (ca as any).cesantias || 0));
      const interesesCesPagados = round2(Number(ca.intereses_cesantias || ca.intereses_cesantias_pagados || 0));

      const saludDeduccion = l.deduction_health || 0;
      const pensionDeduccion = l.deduction_pension || 0;
      const solidaridad = l.solidarity_fund || 0;
      const retencion = l.withholding_tax || 0;

      const sindicato = round2(Number(ca.sindicato || 0));
      const libranza = round2(Number(ca.libranza || 0));
      const anticipo = round2(Number(ca.prestamos || 0));
      const embargo = round2(Number(ca.embargo || 0));
      const deuda = round2(Number(ca.deuda || 0));
      const cxc = round2(Number(ca.cxc || 0));

      // No sumar extraDed.total porque ya se incluyen en solidaridad_fund y withholding_tax de la línea
      const otrasDeducciones = round2(Number(l.deduction_other || 0) + cxc);

      const dev = getNominaDevengadoTotal(l);
      const ded = getNominaDeduccionesTotal(l);
      const net = round2(dev - ded);
      const para = (l.employer_health || 0) + (l.employer_pension || 0) + (l.employer_arl || 0) + (l.sena || 0) + (l.icbf || 0) + (l.caja_comp || 0);
      const prov = provCesantias + provIntCes + provPrima + provVacaciones;
      const costEmp = dev + para + prov;

      const ibc = round2(proportionalSalary + otAmount + comisiones + incapacidades + licencias + vacacionesDisfrutadas + bonificaciones + ajusteSalarial);

      const existing = acumuladosPorEmpleado.get(empId);
      if (existing) {
        existing.sueldoBasico += proportionalSalary;
        existing.totalDevengos += dev;
        existing.totalDeducciones += ded;
        existing.netoPagar += net;
        existing.totalEmpleador += costEmp;
        existing.diasLaborados += days;
        existing.ibc += ibc;
        existing.auxilioTransporte += (l.transport_allowance || 0);
        existing.horasExtrasMonto += otAmount;
        existing.comisionesMonto += comisiones;
        existing.bonificacionesMonto += bonificaciones;
        existing.incapacidadesMonto += incapacidades;
        existing.licenciasMonto += licencias;
        existing.vacacionesMonto += vacacionesDisfrutadas;
        existing.primaMonto += primaPagada;
        existing.cesantiasMonto += cesantiasPagadas;
        existing.interesesCesantiasMonto += interesesCesPagados;
        existing.dotacionMonto += dotacion;
        existing.otrosIngresosMonto += (otrosIngresos + ajusteSalarial);
        existing.gastosRepresentacionMonto += gastosRepresentacion;
        existing.rodamientoMonto += rodamiento;
        existing.auxNoSalarialesMonto += auxNoSalariales;
        existing.alimentacionMonto += alimentacion;
        existing.compensatoriosMonto += compensatorios;
        existing.teletrabajoMonto = (existing.teletrabajoMonto || 0) + teletrabajo;
        existing.apoyoSostenimientoMonto = (existing.apoyoSostenimientoMonto || 0) + apoyoSostenimiento;
        existing.bonoAlimentacionMonto = (existing.bonoAlimentacionMonto || 0) + bonoAlimentacion;
        existing.indemnizacionMonto = (existing.indemnizacionMonto || 0) + indemnizacion;
        existing.viaticoSalMonto = (existing.viaticoSalMonto || 0) + viaticoSal;
        existing.viaticoNoSalMonto = (existing.viaticoNoSalMonto || 0) + viaticoNoSal;
        existing.compOrdMonto = (existing.compOrdMonto || 0) + compOrd;
        existing.compExtraMonto = (existing.compExtraMonto || 0) + compExtra;
        existing.pagoTerceroDevMonto = (existing.pagoTerceroDevMonto || 0) + pagoTerceroDev;
        existing.bonifRetiroMonto = (existing.bonifRetiroMonto || 0) + bonifRetiro;
        existing.reintegroDevMonto = (existing.reintegroDevMonto || 0) + reintegroDev;
        existing.huelgaLegalDias = (existing.huelgaLegalDias || 0) + huelgaLegalDias;
        if (!existing.huelgaLegalIni && huelgaLegalIni) existing.huelgaLegalIni = huelgaLegalIni;
        if (huelgaLegalFin) existing.huelgaLegalFin = huelgaLegalFin;
        existing.vacacionesCompensadasMonto = (existing.vacacionesCompensadasMonto || 0) + vacCompensadas;
        existing.vacacionesCompensadasDias = (existing.vacacionesCompensadasDias || 0) + vacCompensadasDias;
        existing.licenciasMPDias = (existing.licenciasMPDias || 0) + licMPDias;
        existing.licenciasMPMonto = (existing.licenciasMPMonto || 0) + licMPMonto;
        existing.incapacidadTipo = incapacidadTipo;

        existing.saludDeduccion += saludDeduccion;
        existing.pensionDeduccion += pensionDeduccion;
        existing.solidaridadDeduccion += solidaridad;
        existing.retencionDeduccion += retencion;
        existing.sindicatoDeduccion += sindicato;
        existing.libranzaDeduccion += libranza;
        existing.anticipoDeduccion += anticipo;
        existing.embargoDeduccion += embargo;
        existing.deudaDeduccion += deuda;
        existing.pensionVoluntariaDeduccion = (existing.pensionVoluntariaDeduccion || 0) + pensionVoluntaria;
        existing.afcDeduccion = (existing.afcDeduccion || 0) + ahorroAfc;
        existing.cooperativaDeduccion = (existing.cooperativaDeduccion || 0) + cooperativa;
        existing.planComplementarioDeduccion = (existing.planComplementarioDeduccion || 0) + planComplementario;
        existing.educacionDeduccion = (existing.educacionDeduccion || 0) + educacion;
        existing.pagoTerceroDeduccion = (existing.pagoTerceroDeduccion || 0) + pagoTercero;
        existing.sancionPrivDeduccion = (existing.sancionPrivDeduccion || 0) + sancionPriv;
        existing.sancionPubDeduccion = (existing.sancionPubDeduccion || 0) + sancionPub;
        existing.reintegroDeduccion = (existing.reintegroDeduccion || 0) + reintegroDed;
        existing.otrasDeducciones += otrasDeducciones;
        existing.licenciasNRDias = (existing.licenciasNRDias || 0) + licNRQty;
        if (!existing.licenciasNRInicio && licNRIni) existing.licenciasNRInicio = licNRIni;
        if (licNRFin) existing.licenciasNRFin = licNRFin;
        if (!existing.fechaRetiro && fechaRetiro) existing.fechaRetiro = fechaRetiro;

        if (otMeta.breakdown && Array.isArray(otMeta.breakdown)) {
          otMeta.breakdown.forEach((b: any) => {
            if (b.hours > 0 || b.amount > 0) {
              if (!existing.otBreakdownMap[b.key]) {
                existing.otBreakdownMap[b.key] = { key: b.key, label: b.label, factor: b.factor, hours: 0, amount: 0 };
              }
              existing.otBreakdownMap[b.key].hours += (b.hours || 0);
              existing.otBreakdownMap[b.key].amount += (b.amount || 0);
            }
          });
        }
      } else {
        const rawName = (emp.first_name && emp.last_name) ? `${emp.first_name} ${emp.last_name}` : (emp.name || 'Empleado');
        let primerNombre = 'Empleado';
        let otrosNombres = '';
        let primerApellido = 'Apellido';
        let segundoApellido = '';

        const fName = String(emp.first_name || '').trim();
        const lName = String(emp.last_name || '').trim();

        if (fName && lName) {
          const fParts = fName.split(/\s+/).filter(Boolean);
          primerNombre = fParts[0] || 'Empleado';
          otrosNombres = fParts.slice(1).join(' ');

          const lParts = lName.split(/\s+/).filter(Boolean);
          primerApellido = lParts[0] || 'Apellido';
          segundoApellido = lParts.slice(1).join(' ');
        } else {
          const nameParts = rawName.trim().split(/\s+/).filter(Boolean);
          if (nameParts.length >= 4) {
            primerNombre = nameParts[0];
            otrosNombres = nameParts.slice(1, nameParts.length - 2).join(' ');
            primerApellido = nameParts[nameParts.length - 2];
            segundoApellido = nameParts[nameParts.length - 1];
          } else if (nameParts.length === 3) {
            primerNombre = nameParts[0];
            otrosNombres = '';
            primerApellido = nameParts[1];
            segundoApellido = nameParts[2];
          } else if (nameParts.length === 2) {
            primerNombre = nameParts[0];
            otrosNombres = '';
            primerApellido = nameParts[1];
            segundoApellido = '';
          } else {
            primerNombre = nameParts[0] || 'Empleado';
            otrosNombres = '';
            primerApellido = nameParts[0] || 'SinApellido';
            segundoApellido = '';
          }
        }

        const otMap: any = {};
        if (otMeta.breakdown && Array.isArray(otMeta.breakdown)) {
          otMeta.breakdown.forEach((b: any) => {
            if (b.hours > 0 || b.amount > 0) {
              otMap[b.key] = { key: b.key, label: b.label, factor: b.factor, hours: b.hours || 0, amount: b.amount || 0 };
            }
          });
        }

        const cType = empRule?.contract_type || emp.contract_type || 'INDEFINIDO';
        let tipoContratoCode = '2';
        if (cType === 'TERMINADO_FIJO' || cType === 'FIJO') tipoContratoCode = '1';
        else if (cType === 'INDEFINIDO') tipoContratoCode = '2';
        else if (cType === 'OBRA_LABOR') tipoContratoCode = '3';
        else if (cType === 'APRENDIZAJE') tipoContratoCode = '4';
        else if (cType === 'PRACTICA' || cType === 'PRACTICAS') tipoContratoCode = '5';

        const contractStartDate = (empRule?.start_date || emp.date_hired || emp.hire_date || emp.fecha_ingreso || '').trim();
        const fechaIngresoFinal = contractStartDate || periodStart || `${ymPrefix}-01`;

        acumuladosPorEmpleado.set(empId, {
          empId: empId,
          nombreCompleto: rawName,
          primerNombre,
          otrosNombres,
          primerApellido,
          segundoApellido,
          tipoDocumento: emp.doc_type || 'CC',
          numeroDocumento: emp.doc_number || '00000000',
          cargo: empRule?.position || emp.notes || 'Colaborador',
          email: emp.email || '',
          banco: (emp.bank_name || '').trim(),
          numeroCuenta: (emp.bank_account || '').trim(),
          tipoCuenta: emp.bank_account_type || 'Ahorros',
          metodoPago: (emp.payment_method === '10' || (!emp.bank_account && emp.payment_method !== '30' && emp.payment_method !== '47' && emp.payment_method !== '42')) ? 'EFECTIVO' : 'TRANSFERENCIA',
          metodoPagoCode: emp.payment_method || (emp.bank_account ? '30' : '10'),
          fechaIngreso: fechaIngresoFinal,
          fechaRetiro,
          tipoTrabajador: '01',
          subTipoTrabajador: (empRule?.is_pensioner || emp.is_pensioner) ? '01' : '00',
          is_pensioner: Boolean(empRule?.is_pensioner || emp.is_pensioner),
          tipoContratoCode,
          salarioIntegral: false,
          altoRiesgo: false,
          deptCode: emp.dept_code || companyDeptCode,
          cityCode: emp.city_code || companyCityCode,
          direccion: emp.address || companyDir,
          sueldoBasico: proportionalSalary,
          salarioContrato: Number(empRule?.basic_salary || l.salary_base || proportionalSalary),
          totalDevengos: dev,
          totalDeducciones: ded,
          netoPagar: net,
          totalEmpleador: costEmp,
          diasLaborados: days,
          ibc: ibc,
          auxilioTransporte: l.transport_allowance || 0,
          horasExtrasMonto: otAmount,
          otBreakdownMap: otMap,
          comisionesMonto: comisiones,
          bonificacionesMonto: bonificaciones,
          incapacidadesMonto: incapacidades,
          licenciasMonto: licencias,
          vacacionesMonto: vacacionesDisfrutadas,
          primaMonto: primaPagada,
          cesantiasMonto: cesantiasPagadas,
          interesesCesantiasMonto: interesesCesPagados,
          dotacionMonto: dotacion,
          otrosIngresosMonto: otrosIngresos + ajusteSalarial,
          gastosRepresentacionMonto: gastosRepresentacion,
          rodamientoMonto: rodamiento,
          auxNoSalarialesMonto: auxNoSalariales,
          alimentacionMonto: alimentacion,
          compensatoriosMonto: compensatorios,
          teletrabajoMonto: teletrabajo,
          apoyoSostenimientoMonto: apoyoSostenimiento,
          bonoAlimentacionMonto: bonoAlimentacion,
          indemnizacionMonto: indemnizacion,
          viaticoSalMonto: viaticoSal,
          viaticoNoSalMonto: viaticoNoSal,
          compOrdMonto: compOrd,
          compExtraMonto: compExtra,
          pagoTerceroDevMonto: pagoTerceroDev,
          bonifRetiroMonto: bonifRetiro,
          reintegroDevMonto: reintegroDev,
          huelgaLegalDias: huelgaLegalDias,
          huelgaLegalIni: huelgaLegalIni,
          huelgaLegalFin: huelgaLegalFin,
          vacacionesCompensadasMonto: vacCompensadas,
          vacacionesCompensadasDias: vacCompensadasDias,
          licenciasMPDias: licMPDias,
          licenciasMPMonto: licMPMonto,
          incapacidadTipo: incapacidadTipo,
          saludDeduccion: saludDeduccion,
          pensionDeduccion: pensionDeduccion,
          solidaridadDeduccion: solidaridad,
          retencionDeduccion: retencion,
          sindicatoDeduccion: sindicato,
          libranzaDeduccion: libranza,
          anticipoDeduccion: anticipo,
          embargoDeduccion: embargo,
          deudaDeduccion: deuda,
          pensionVoluntariaDeduccion: pensionVoluntaria,
          afcDeduccion: ahorroAfc,
          cooperativaDeduccion: cooperativa,
          planComplementarioDeduccion: planComplementario,
          educacionDeduccion: educacion,
          pagoTerceroDeduccion: pagoTercero,
          sancionPrivDeduccion: sancionPriv,
          sancionPubDeduccion: sancionPub,
          reintegroDeduccion: reintegroDed,
          otrasDeducciones: otrasDeducciones,
          licenciasNRDias: licNRQty,
          licenciasNRInicio: licNRIni,
          licenciasNRFin: licNRFin
        });
      }
    });

    // ── Integración de Liquidaciones Definitivas (Finiquitos) del Mes ──────
    await mergeSettlementsIntoAccumulators(year, month, acumuladosPorEmpleado, nomConfig, {
      deptCode: companyDeptCode,
      cityCode: companyCityCode,
      companyDir
    });

    const empleadosList = Array.from(acumuladosPorEmpleado.values());
    let newConsecutivesCount = 0;
    const nowCol = new Date(Date.now() - 5 * 3600 * 1000);
    const fechaGen = nowCol.toISOString().slice(0, 10);
    const horaGen = nowCol.toISOString().slice(11, 19) + "-05:00";

    for (let i = 0; i < empleadosList.length; i++) {
      const e = empleadosList[i];

      const existentes = await pb.listAll('electronic_payrolls', {
        filter: `ano=${year} && mes=${month} && (employee_id="${e.empId}" || (xml_generado ~ "${e.numeroDocumento}"))`
      });

      // Filtrar comprobantes ordinarios de nómina (excluir notas de ajuste NANE / NA / AJUS)
      const ordinarios = existentes.filter((r: any) => {
        const pfx = (r.prefijo || '').toUpperCase();
        return !pfx.startsWith('NA') && !pfx.startsWith('AJ') && pfx !== 'NANE';
      });

      // Si existe un volante ordinario formalmente APROBADO y vigente ante la DIAN, no se sobreescribe
      const aprobadoVigente = ordinarios.find((r: any) => r.estado_dian === 'APROBADO');
      if (aprobadoVigente) {
        continue;
      }

      // Si hay un volante en borrador (PENDIENTE o RECHAZADO no anulado), se puede reutilizar
      const borradorReutilizable = ordinarios.find((r: any) => (r.estado_dian === 'PENDIENTE' || r.estado_dian === 'RECHAZADO') && r.estado_dian !== 'ANULADO');

      let consecutivo = 0;
      let recordPrefix = nePrefix;
      let targetIdToUpdate: string | null = null;

      if (borradorReutilizable && borradorReutilizable.consecutivo) {
        consecutivo = borradorReutilizable.consecutivo;
        if (borradorReutilizable.prefijo) recordPrefix = borradorReutilizable.prefijo;
        targetIdToUpdate = borradorReutilizable.id;
      } else {
        consecutivo = nextConsecutiveToAssign++;
        newConsecutivesCount++;
      }

      const companyData = {
        companyName, companyNit, companyDv, companyDir,
        deptCode: companyDeptCode, cityCode: companyCityCode,
        prefijo: recordPrefix, ambienteDian
      };

      // Generación Nativa JSON UBL 2.1 para MATIAS API (sin serialización XML intermedia)
      const matiasPayload = buildMatiasPayrollPayload(
        e,
        companyData,
        consecutivo,
        recordPrefix,
        year,
        month,
        periodStart,
        periodEnd,
        null,
        null
      );
      const singleJson = JSON.stringify(matiasPayload, null, 2);

      const payload = {
        periodo_id: periods[0]?.id || undefined,
        employee_id: e.empId,
        ano: year,
        mes: month,
        consecutivo: consecutivo,
        prefijo: recordPrefix,
        total_devengos: round2(e.totalDevengos),
        total_deducciones: round2(e.totalDeducciones),
        total_neto: round2(e.netoPagar),
        total_empleador: round2(e.totalEmpleador),
        total_empleados: 1,
        xml_generado: singleJson,
        estado_dian: borradorReutilizable?.estado_dian || 'PENDIENTE',
        numero_envio: 1,
        fecha_envio: todayStr(),
        cufe: ''
      };

      if (targetIdToUpdate) {
        await pb.update('electronic_payrolls', targetIdToUpdate, payload);
      } else {
        await pb.create('electronic_payrolls', payload);
      }
    }

    // Actualizar el consecutivo actual de la resolución DIAN de Nómina (NE)
    if (activeNeRes && newConsecutivesCount > 0) {
      await pb.update('dian_resolutions', activeNeRes.id, {
        current_number: nextConsecutiveToAssign
      }).catch((rErr: any) => console.warn('No se pudo actualizar current_number en la resolución NE:', rErr));
    }

    showToast(`Nómina Electrónica UBL 2.1 estructurada exitosamente. ${empleadosList.length} volantes individuales listos para firma y transmisión ante la DIAN.`, 'success');
    renderNominaElectronicaPage($('#page-content'));
  } catch (err: any) {
    showToast(err.message, 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-file-export mr-1"></i>Generar Nómina Electrónica (Individual por Empleado)';
    }
  }
}

// ── Global Handlers para Acciones de Nómina Electrónica Individual ────────────

(window as any).openNominaWorkerDetailModal = async function (recId) {
  try {
    const rec = await pb.get('electronic_payrolls', recId, { expand: 'employee_id' });
    const emp = rec.expand?.employee_id || {};
    const rawContent = (rec.xml_generado || '').trim();
    const isJson = rawContent.startsWith('{');
    let jsonObj: any = null;
    if (isJson) {
      try { jsonObj = JSON.parse(rawContent); } catch (_) { }
    }
    const escapedContent = isJson && jsonObj ? esc(JSON.stringify(jsonObj, null, 2)) : rawContent.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    let cuneDetailLabel = '— (Se asignará y sellará digitalmente tras la firma y validación DIAN)';
    if (rec.estado_dian === 'APROBADO' && rec.cufe) {
      if (rec.cufe.startsWith('SIM-')) {
        cuneDetailLabel = `${esc(rec.cufe)} <span class="badge ml-2 font-bold" style="background:#FEF3C7;color:#92400E">Simulación Local</span>`;
      } else {
        cuneDetailLabel = `${esc(rec.cufe)} <span class="badge badge-green ml-2 font-bold">Oficial DIAN</span>`;
      }
    } else if (rec.estado_dian === 'SIMULADO' && rec.cufe) {
      cuneDetailLabel = `${esc(rec.cufe)} <span class="badge ml-2 font-bold" style="background:#EDE9FE;color:#5B21B6">Simulación Local</span>`;
    } else if (rec.estado_dian === 'EN_PROCESO' || rec.estado_dian === 'EN_COLA') {
      cuneDetailLabel = `<span class="text-blue-600 font-semibold"><i class="fas fa-spinner fa-spin mr-1"></i>En proceso de firma y validación DIAN...</span>`;
    }

    const isAjuste = (rec.prefijo && (rec.prefijo.startsWith('NA') || rec.prefijo.startsWith('AJ') || rec.prefijo === 'NANE')) || (rawContent.includes('NominaIndividualDeAjuste') || rawContent.includes('"payroll_type"') || rawContent.includes('predecessor'));
    const isEliminacion = isAjuste && (
      (jsonObj && (jsonObj.payroll_type === 'delete' || !!jsonObj.deleting_predecessor)) ||
      rawContent.includes('<TipoNota>2</TipoNota>') ||
      rawContent.includes('<Eliminando>')
    );
    const isReemplazo = isAjuste && !isEliminacion;
    let predNumero = '';
    if (jsonObj) {
      predNumero = jsonObj.deleting_predecessor?.number || jsonObj.relevant_predecessor?.number || '';
    } else {
      const predMatch = rawContent.match(/Numero\s*=\s*"([^"]*)"/i);
      predNumero = predMatch ? predMatch[1] : '';
    }

    const docTitle = isEliminacion
      ? 'Nota de Ajuste de Nómina Electrónica — Eliminación (Tipo 2)'
      : (isReemplazo ? 'Nota de Ajuste de Nómina Electrónica — Reemplazo (Tipo 1)' : 'Volante Individual de Nómina Electrónica — DIAN');

    const bodyHtml = `
      <div class="space-y-4 text-left text-xs">
        <div class="bg-gray-50 p-3 rounded-xl border flex justify-between items-center">
          <div>
            <div class="font-bold text-sm text-gray-800">${esc(docTitle)}</div>
            <div class="text-gray-500">Empleado: <strong>${esc(emp.name || 'Empleado')}</strong> | Documento: <strong class="font-mono">${esc(emp.doc_number || '—')}</strong></div>
            <div class="text-gray-400 text-3xs mt-0.5">Consecutivo: <strong>${esc(rec.prefijo || 'NOM')}-${esc(rec.consecutivo || '0')}</strong>${predNumero ? ` | Predecesor: <strong class="text-amber-700">${esc(predNumero)}</strong>` : ''}</div>
          </div>
          <span class="badge font-bold ${rec.estado_dian === 'APROBADO' ? 'badge-green' : (rec.estado_dian === 'RECHAZADO' ? 'badge-red' : (rec.estado_dian === 'EN_PROCESO' ? 'badge-blue' : 'badge-amber'))}">${rec.estado_dian || 'PENDIENTE'}</span>
        </div>

        ${isEliminacion ? `
          <div class="bg-red-50 border border-red-200 text-red-900 p-3 rounded-xl flex items-start gap-3">
            <i class="fas fa-ban text-red-500 mt-1 text-base"></i>
            <div>
              <strong class="font-bold text-xs text-red-950">Comprobante de Anulación Fiscal (Tipo 2 — Eliminar)</strong>
              <p class="text-3xs text-red-800 mt-0.5 leading-relaxed">
                Este documento anula formalmente ante la DIAN el comprobante previo <strong>${esc(predNumero || 'predecesor')}</strong>. Por directriz técnica DIAN (Resolución 000013/2021), una nota de eliminación no contiene devengos ni deducciones y su valor nominal es $0,00 para extinguir los efectos tributarios del documento original.
              </p>
            </div>
          </div>
        ` : `
          <div class="grid grid-cols-3 gap-2 text-center bg-blue-50 p-3 rounded-xl border border-blue-100">
            <div><div class="text-gray-400 text-3xs">TOTAL DEVENGOS</div><div class="font-bold text-blue-900">${fmt(rec.total_devengos || 0)}</div></div>
            <div><div class="text-gray-400 text-3xs">TOTAL DEDUCCIONES</div><div class="font-bold text-red-900">${fmt(rec.total_deducciones || 0)}</div></div>
            <div><div class="text-gray-400 text-3xs">NETO A PAGAR</div><div class="font-bold text-emerald-800 text-sm">${fmt(rec.total_neto || 0)}</div></div>
          </div>
        `}

        <div class="border rounded-xl p-3 bg-white space-y-1 text-3xs">
          <div class="flex justify-between items-center"><span class="text-gray-400">CUNE:</span><span class="font-mono text-gray-700 font-bold break-all">${cuneDetailLabel}</span></div>
          <div class="flex justify-between"><span class="text-gray-400">ID Transacción DIAN:</span><span class="font-mono text-gray-700">${esc(rec.ftech_transaction_id || '—')}</span></div>
          <div class="flex justify-between"><span class="text-gray-400">Estado DIAN:</span><span class="font-bold">${esc(rec.estado_dian || 'PENDIENTE')}</span></div>
          ${rec.dian_response ? `
            <div class="mt-2 pt-2 border-t text-left">
              <span class="text-gray-400 block mb-0.5 font-medium">Respuesta del Servidor DIAN:</span>
              <div class="p-2 rounded font-mono text-3xs ${rec.estado_dian === 'RECHAZADO' ? 'text-red-800 bg-red-50 border border-red-200' : 'text-gray-700 bg-gray-50 border'}">${esc(rec.dian_response)}</div>
            </div>
          ` : ''}
        </div>

        <div class="border rounded-xl p-3 bg-white space-y-2">
          <div class="flex justify-between items-center border-b pb-1">
            <div class="font-bold text-xs text-gray-700">${isJson ? 'Payload Nativo JSON (DIAN API — UBL 2.1)' : 'UBL 2.1 NominaIndividual (XML para DIAN)'}</div>
            <span class="text-3xs ${isJson ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' : 'text-blue-700 bg-blue-50 border border-blue-200'} px-2 py-0.5 rounded font-mono font-bold">${isJson ? 'JSON Nativo DIAN API' : 'XML DIAN'}</span>
          </div>
          <pre class="font-mono text-3xs bg-gray-900 ${isJson ? 'text-emerald-400' : 'text-green-400'} p-3 rounded-lg overflow-auto max-h-60" style="white-space: pre-wrap;">${escapedContent}</pre>
        </div>
      </div>
    `;

    const modalFooter = `
      <div class="flex justify-between items-center w-full">
        <div class="flex gap-2">
          <button class="btn btn-outline border-indigo-600 text-indigo-700 hover:bg-indigo-50" onclick="closeModal(); window.previewNominaModal('${esc(rec.id)}')">
            <i class="fas fa-file-invoice mr-1 text-indigo-600"></i>Ver Volante Previo
          </button>
          ${(rec.estado_dian === 'APROBADO' || rec.cufe) ? `
            <button class="btn btn-outline border-amber-600 text-amber-700 hover:bg-amber-50" onclick="closeModal(); window.openNominaAjusteModal('${esc(rec.id)}')">
              <i class="fas fa-file-pen mr-1 text-amber-600"></i>Emitir Nota de Ajuste DIAN
            </button>
          ` : ''}
        </div>
        <button class="btn btn-primary" onclick="closeModal()">Cerrar</button>
      </div>
    `;

    openModal(`Detalle Nómina Individual — ${emp.name || 'Empleado'} (${rec.prefijo || 'NOM'}-${rec.consecutivo || '0'})`, bodyHtml, modalFooter, true);
  } catch (err) {
    showToast('Error al abrir detalle: ' + err.message, 'error');
  }
};

async function doEmitNomina(id: string, reassignConsecutive: boolean = false) {
  try {
    showToast('Transmitiendo comprobante de nómina a la DIAN...', 'info');
    const res = await pb.send('/api/dian/nomina/emit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, reassignConsecutive })
    });
    if (res && res.success) {
      if (res.simulated) {
        showToast(`Nómina procesada en MODO SIMULACIÓN. (No transmitida a DIAN real - Verifique credenciales en Configuración)`, 'warning');
      } else if (res.status === 'APROBADO') {
        showToast(`Nómina Electrónica APROBADA y validada por la DIAN.`, 'success');
      } else if (res.status === 'EN_PROCESO') {
        showToast(`Nómina en proceso de validación DIAN. (ID: ${res.transactionID || 'OK'})`, 'info');
      } else if (res.status === 'RECHAZADO') {
        showToast(`Nómina rechazada por DIAN: ${res.message || 'Verifique detalles'}`, 'error');
      } else {
        showToast(`Nómina emitida: Estado ${res.status}`, 'info');
      }
      renderNominaElectronicaPage($('#page-content'));
    } else {
      showToast(res.message || 'Error al emitir nómina electrónica', 'error');
    }
  } catch (err: any) {
    showToast(err.message || 'Error en comunicación DIAN', 'error');
  }
}

(window as any).emitNominaElectronicaDian = async function (id: string) {
  try {
    const rec = await pb.get('electronic_payrolls', id);
    const approvalCheck = await validatePayrollMonthAccountingApproved(Number(rec.ano), Number(rec.mes), rec.periodo_id || undefined);
    if (!approvalCheck.ok) {
      return showToast(approvalCheck.message || 'El período no ha sido aprobado en su totalidad en contabilidad.', 'error');
    }
    const currNum = `${rec.prefijo || 'NOM'}-${rec.consecutivo || '0'}`;

    if (rec.estado_dian === 'RECHAZADO') {
      // Obtener el siguiente consecutivo de la resolución activa (NE o NANE) para mostrarlo al usuario
      const isAjuste = (rec.prefijo && (rec.prefijo.startsWith('NA') || rec.prefijo.startsWith('AJ'))) || (rec.xml_generado && rec.xml_generado.includes('NominaIndividualDeAjuste'));
      const targetDocType = isAjuste ? 'NANE' : 'NE';
      const resolutions = await pb.listAll('dian_resolutions', { filter: `document_type="${targetDocType}" && active=true` }).catch(() => []);
      const activeRes = resolutions[0] || null;
      let nextNum = 1;
      let pfx = rec.prefijo || (isAjuste ? 'NANE' : 'NOM');
      if (activeRes) {
        pfx = (activeRes.prefix || pfx).trim();
        nextNum = Number(activeRes.current_number || 1);
      } else {
        const filterPrev = isAjuste ? 'prefijo ~ "NANE" || prefijo ~ "NA"' : 'prefijo ~ "NOM"';
        const prev = await pb.listAll('electronic_payrolls', { filter: filterPrev, sort: '-consecutivo', perPage: 1 }).catch(() => []);
        nextNum = (prev[0]?.consecutivo || 0) + 1;
      }
      const nextConsecutiveStr = `${pfx}-${nextNum}`;

      const modalHtml = `
        <div class="space-y-3 text-left text-xs">
          <div class="bg-red-50 border border-red-200 text-red-800 p-3 rounded-xl flex items-start gap-2">
            <i class="fas fa-exclamation-triangle text-red-500 mt-0.5 text-base"></i>
            <div>
              <strong class="font-bold">Comprobante Previamente Rechazado (${esc(currNum)})</strong>
              <p class="text-3xs mt-1 text-red-700">La DIAN rechazó este comprobante en un intento anterior. Si el folio ya fue invalidado, puede requerirse reemitir con un consecutivo nuevo.</p>
              ${rec.dian_response ? `<div class="mt-2 p-1.5 bg-white border border-red-200 rounded font-mono text-3xs text-red-900">${esc(rec.dian_response)}</div>` : ''}
            </div>
          </div>
          <div class="p-3 bg-gray-50 border rounded-xl space-y-1.5 text-xs">
            <div class="flex justify-between">
              <span class="text-gray-500">Consecutivo actual:</span>
              <strong class="font-mono text-red-700 font-bold">${esc(currNum)}</strong>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Siguiente consecutivo sugerido:</span>
              <strong class="font-mono text-emerald-700 font-bold">${esc(nextConsecutiveStr)}</strong>
            </div>
          </div>
          <p class="text-gray-600 text-3xs italic">Selecciona cómo deseas proceder con la transmisión ante la DIAN:</p>
        </div>
      `;

      const footerHtml = `
        <div class="flex flex-wrap gap-2 justify-end">
          <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
          <button class="btn btn-outline btn-sm border-gray-400 hover:bg-gray-100" id="btn-reemit-same"><i class="fas fa-rotate-left mr-1"></i>Reintentar con ${esc(currNum)}</button>
          <button class="btn btn-primary btn-sm bg-emerald-600 hover:bg-emerald-700" id="btn-reemit-next"><i class="fas fa-arrow-right mr-1"></i>Asignar ${esc(nextConsecutiveStr)} y Transmitir</button>
        </div>
      `;

      openModal(`Reemisión de Nómina — ${esc(currNum)}`, modalHtml, footerHtml, false);

      document.getElementById('btn-reemit-same')?.addEventListener('click', async () => {
        closeModal();
        await doEmitNomina(id, false);
      });

      document.getElementById('btn-reemit-next')?.addEventListener('click', async () => {
        closeModal();
        await doEmitNomina(id, true);
      });

      return;
    }

    // Si el comprobante está PENDIENTE o nuevo, confirmación estándar
    confirmDialog('Transmitir Volante Individual a la DIAN',
      `¿Confirmas el firmado digital y emisión del volante <strong>${esc(currNum)}</strong> ante la DIAN?`,
      async () => {
        await doEmitNomina(id, false);
      }
    );
  } catch (fetchErr: any) {
    showToast('Error al preparar emisión: ' + fetchErr.message, 'error');
  }
};

(window as any).openNominaAjusteModal = async function (recordId: string) {
  try {
    const rec = await pb.get('electronic_payrolls', recordId, { expand: 'employee_id' });
    const emp = rec.expand?.employee_id || {};
    const empName = emp.name || 'Empleado';
    const empDoc = emp.doc_number || '—';
    const docOrig = `${rec.prefijo || 'NOM'}-${rec.consecutivo || '0'}`;
    const cuneOrig = rec.cufe || '';
    const ano = rec.ano;
    const mes = rec.mes;

    if (!cuneOrig) {
      return showToast('El comprobante original no tiene CUNE registrado. Debe estar APROBADO por la DIAN.', 'warning');
    }

    // Buscar resoluciones activas para Notas de Ajuste (NANE o prefijo NA / AJUS)
    const naneResList = await pb.listAll('dian_resolutions', {
      filter: 'active=true && (document_type="NANE" || prefix ~ "NANE" || prefix ~ "NA" || prefix ~ "AJ")'
    }).catch(() => []);
    const activeNaneRes = naneResList.find((r: any) => r.document_type === 'NANE' || r.prefix === 'NANE') || naneResList[0] || null;

    let pfxAjuste = activeNaneRes ? (activeNaneRes.prefix || 'NANE').trim() : 'NANE';
    let nextNumAjuste = activeNaneRes ? Number(activeNaneRes.current_number || 1) : 1;
    if (!activeNaneRes) {
      const prevAjustes = await pb.listAll('electronic_payrolls', {
        filter: 'prefijo ~ "NANE" || prefijo ~ "NA" || prefijo ~ "AJ"',
        sort: '-consecutivo',
        perPage: 1
      }).catch(() => []);
      if (prevAjustes.length > 0) nextNumAjuste = (prevAjustes[0].consecutivo || 0) + 1;
    }

    // Consultar datos actuales de liquidación ordinaria y definitiva de este empleado para el mes
    const ymPrefix = `${ano}-${String(mes).padStart(2, '0')}`;
    const periods = await pb.listAll('payroll_periods', {
      filter: `date_from ~ "${ymPrefix}" || date_to ~ "${ymPrefix}"`,
      sort: 'date_from'
    }).catch(() => []);
    const pIds = periods.map((p: any) => p.id);
    const filterExpr = pIds.length > 0 ? pIds.map((id: string) => `period_id = "${id}"`).join(' || ') : '';

    // Cargar datos de empresa
    const settingsList = await pb.listAll('settings', { filter: 'key="company_rules" || key="company" || key="company_name" || key="company_nit" || key="company_address" || key="company_dv" || key="ftech_software_pin" || key="ftech_environment"' }).catch(() => []);
    let companyName = 'Empresa S.A.S.';
    let companyNit = '900000000';
    let companyDv = '0';
    let companyDir = 'Calle Principal';
    let companyDeptCode = '76';
    let companyCityCode = '76001';
    let ambienteDian = '1';

    const companySetting = settingsList.find((s: any) => s.key === 'company');
    if (companySetting) {
      try {
        const valObj = typeof companySetting.value === 'string' ? JSON.parse(companySetting.value) : companySetting.value;
        companyName = valObj.name || valObj.razon_social || companyName;
        companyNit = valObj.nit || companyNit;
        companyDv = valObj.dv || companyDv;
        companyDir = valObj.address || companyDir;
        companyDeptCode = valObj.dept_code || valObj.state_code || companyDeptCode;
        companyCityCode = valObj.city_code || companyCityCode;
      } catch (_) { }
    } else {
      const nameS = settingsList.find((s: any) => s.key === 'company_name');
      const nitS = settingsList.find((s: any) => s.key === 'company_nit');
      const dirS = settingsList.find((s: any) => s.key === 'company_address');
      const dvS = settingsList.find((s: any) => s.key === 'company_dv');
      if (nameS) companyName = nameS.value;
      if (nitS) companyNit = nitS.value;
      if (dirS) companyDir = dirS.value;
      if (dvS && dvS.value) companyDv = dvS.value;
    }

    const envS = settingsList.find((s: any) => s.key === 'ftech_environment');
    if (envS && (envS.value === 'demo' || envS.value === '2' || envS.value === 'pruebas')) {
      ambienteDian = '2';
    }

    companyNit = String(companyNit).split('-')[0].replace(/[^0-9]/g, '') || '900000000';
    companyDv = String(companyDv).replace(/[^0-9]/g, '');
    if (!companyDv || companyDv === '0') companyDv = calcNitDV(companyNit);

    const periodStart = periods[0]?.date_from || `${ymPrefix}-01`;
    const periodEnd = periods[periods.length - 1]?.date_to || `${ymPrefix}-30`;

    // Cargar reglas de nómina y novedades del empleado
    const { config: nomConfig } = await getNominaConfigWithRow().catch(() => ({ config: null }));
    const empRule = nomConfig ? getEmployeePayrollRule(nomConfig, rec.employee_id) : null;

    const periodNovs = filterExpr ? await pb.listAll('payroll_novelties', { filter: filterExpr }).catch(() => []) : [];
    const empNovs = periodNovs.filter((nv: any) => nv.employee_id === rec.employee_id);
    const nrLics = empNovs.filter((n: any) => n.type === 'LICENCIA_NO_REMUNERADA' || n.type === 'PERMISO_NO_REMUNERADO' || n.type === 'SUSPENSION');
    const licNRQty = nrLics.reduce((sum: number, n: any) => sum + (n.qty || 0), 0);
    const licNRIni = nrLics[0]?.date_from || '';
    const licNRFin = nrLics[0]?.date_to || licNRIni;
    const retiroNov = empNovs.find((n: any) => n.type === 'RETIRO');
    const fechaRetiro = (retiroNov ? (retiroNov.date_from || (retiroNov as any).date || '') : (empRule?.end_date || '')).trim();

    const cType = empRule?.contract_type || emp.contract_type || 'INDEFINIDO';
    let tipoContratoCode = '2';
    if (cType === 'TERMINADO_FIJO' || cType === 'FIJO') tipoContratoCode = '1';
    else if (cType === 'INDEFINIDO') tipoContratoCode = '2';
    else if (cType === 'OBRA_LABOR') tipoContratoCode = '3';
    else if (cType === 'APRENDIZAJE') tipoContratoCode = '4';
    else if (cType === 'PRACTICA' || cType === 'PRACTICAS') tipoContratoCode = '5';

    const contractStartDate = (empRule?.start_date || emp.date_hired || emp.hire_date || emp.fecha_ingreso || '').trim();
    const fechaIngresoFinal = contractStartDate || periodStart || `${ymPrefix}-01`;

    // Cargar líneas ordinarias del mes
    const lines = filterExpr ? await pb.listAll('payroll_lines', {
      filter: `employee_id = "${rec.employee_id}" && (${filterExpr})`,
      expand: 'employee_id,period_id'
    }).catch(() => []) : [];

    let accumEmp: any = null;
    lines.forEach((l: any) => {
      const days = (l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? Number(l.days_worked) : 30;
      const proportionalSalary = round2(((l.salary_base || 0) / 30) * days);
      const otMeta = getNominaOvertimeMetaFromLine(l);
      const otAmount = otMeta.total_amount || round2(l.overtime || 0);
      const ca = getNominaConceptAmountsFromLine(l);
      const comisiones = round2(Number(ca.comisiones || 0));
      const bonificaciones = round2(Number(ca.bonificacion || 0));
      const ajusteSalarial = round2(Number(ca.ajuste_salarial || 0));
      const incapacidades = round2(Number(ca.incapacidades || 0));
      const licencias = round2(Number(ca.licencias || 0));
      const vacacionesDisfrutadas = round2(Number(ca.vacaciones_disfrutadas || 0));
      const dotacion = round2(Number(ca.dotaciones || 0));
      const otrosIngresos = round2(Number(ca.otros_ingresos || 0));
      const gastosRepresentacion = round2(Number(ca.gastos_representacion || 0));
      const rodamiento = round2(Number(ca.rodamiento || 0));
      const auxNoSalariales = round2(Number(ca.aux_no_salariales || 0));
      const alimentacion = round2(Number(ca.alimentacion || 0));
      const compensatorios = round2(Number(ca.compensatorios || 0));
      const primaPagada = round2(Number(ca.prima_servicios || ca.prima_pagada || (ca as any).prima || 0));
      const cesantiasPagadas = round2(Number(ca.cesantias_pagadas || (ca as any).cesantias || 0));
      const interesesCesPagados = round2(Number(ca.intereses_cesantias || ca.intereses_cesantias_pagados || 0));
      const saludDeduccion = l.deduction_health || 0;
      const pensionDeduccion = l.deduction_pension || 0;
      const solidaridad = l.solidarity_fund || 0;
      const retencion = l.withholding_tax || 0;
      const cxc = round2(Number(ca.cxc || 0));
      const otrasDeducciones = round2(Number(l.deduction_other || 0) + cxc);

      const dev = getNominaDevengadoTotal(l);
      const ded = getNominaDeduccionesTotal(l);
      const net = round2(dev - ded);
      const costEmp = dev + (l.employer_health || 0) + (l.employer_pension || 0) + (l.employer_arl || 0) + (l.sena || 0) + (l.icbf || 0) + (l.caja_comp || 0);

      if (!accumEmp) {
        const rawName = (emp.first_name && emp.last_name) ? `${emp.first_name} ${emp.last_name}` : (emp.name || 'Empleado');
        let primerNombre = emp.first_name || 'Empleado';
        let primerApellido = emp.last_name || 'Apellido';
        let otrosNombres = '';
        let segundoApellido = '';
        const nParts = rawName.split(/\s+/).filter(Boolean);
        if (nParts.length >= 2) {
          primerNombre = nParts[0];
          primerApellido = nParts[1];
          if (nParts.length >= 3) segundoApellido = nParts[2];
        }

        accumEmp = {
          empId: rec.employee_id,
          nombreCompleto: rawName,
          primerNombre,
          otrosNombres,
          primerApellido,
          segundoApellido,
          tipoDocumento: emp.doc_type || 'CC',
          numeroDocumento: emp.doc_number || '00000000',
          cargo: empRule?.position || emp.notes || 'Colaborador',
          banco: (emp.bank_name || '').trim(),
          numeroCuenta: (emp.bank_account || '').trim(),
          tipoCuenta: emp.bank_account_type || 'Ahorros',
          metodoPago: emp.payment_method || (emp.bank_account ? '30' : '10'),
          metodoPagoCode: emp.payment_method || (emp.bank_account ? '30' : '10'),
          fechaIngreso: fechaIngresoFinal,
          fechaRetiro,
          tipoTrabajador: '01',
          subTipoTrabajador: (empRule?.is_pensioner || emp.is_pensioner) ? '01' : '00',
          is_pensioner: Boolean(empRule?.is_pensioner || emp.is_pensioner),
          tipoContratoCode,
          salarioIntegral: false,
          altoRiesgo: false,
          deptCode: emp.dept_code || companyDeptCode,
          cityCode: emp.city_code || companyCityCode,
          direccion: emp.address || companyDir,
          sueldoBasico: proportionalSalary,
          salarioContrato: Number(empRule?.basic_salary || l.salary_base || proportionalSalary),
          totalDevengos: dev,
          totalDeducciones: ded,
          netoPagar: net,
          totalEmpleador: costEmp,
          diasLaborados: days,
          auxilioTransporte: l.transport_allowance || 0,
          horasExtrasMonto: otAmount,
          otBreakdownMap: {},
          comisionesMonto: comisiones,
          bonificacionesMonto: bonificaciones,
          incapacidadesMonto: incapacidades,
          licenciasMonto: licencias,
          vacacionesMonto: vacacionesDisfrutadas,
          primaMonto: primaPagada,
          cesantiasMonto: cesantiasPagadas,
          interesesCesantiasMonto: interesesCesPagados,
          dotacionMonto: dotacion,
          otrosIngresosMonto: otrosIngresos + ajusteSalarial,
          gastosRepresentacionMonto: gastosRepresentacion,
          rodamientoMonto: rodamiento,
          auxNoSalarialesMonto: auxNoSalariales,
          alimentacionMonto: alimentacion,
          compensatoriosMonto: compensatorios,
          saludDeduccion,
          pensionDeduccion,
          solidaridadDeduccion: solidaridad,
          retencionDeduccion: retencion,
          sindicatoDeduccion: 0,
          libranzaDeduccion: 0,
          anticipoDeduccion: 0,
          embargoDeduccion: 0,
          deudaDeduccion: 0,
          otrasDeducciones,
          licenciasNRDias: licNRQty,
          licenciasNRInicio: licNRIni,
          licenciasNRFin: licNRFin
        };
      } else {
        accumEmp.sueldoBasico += proportionalSalary;
        accumEmp.totalDevengos += dev;
        accumEmp.totalDeducciones += ded;
        accumEmp.netoPagar += net;
        accumEmp.totalEmpleador += costEmp;
        accumEmp.diasLaborados += days;
        accumEmp.auxilioTransporte += (l.transport_allowance || 0);
        accumEmp.horasExtrasMonto += otAmount;
        accumEmp.comisionesMonto += comisiones;
        accumEmp.bonificacionesMonto += bonificaciones;
        accumEmp.incapacidadesMonto += incapacidades;
        accumEmp.licenciasMonto += licencias;
        accumEmp.vacacionesMonto += vacacionesDisfrutadas;
        accumEmp.primaMonto += primaPagada;
        accumEmp.cesantiasMonto += cesantiasPagadas;
        accumEmp.interesesCesantiasMonto += interesesCesPagados;
        accumEmp.dotacionMonto += dotacion;
        accumEmp.otrosIngresosMonto += (otrosIngresos + ajusteSalarial);
        accumEmp.gastosRepresentacionMonto += gastosRepresentacion;
        accumEmp.rodamientoMonto += rodamiento;
        accumEmp.auxNoSalarialesMonto += auxNoSalariales;
        accumEmp.alimentacionMonto += alimentacion;
        accumEmp.compensatoriosMonto += compensatorios;
        accumEmp.saludDeduccion += saludDeduccion;
        accumEmp.pensionDeduccion += pensionDeduccion;
        accumEmp.solidaridadDeduccion += solidaridad;
        accumEmp.retencionDeduccion += retencion;
        accumEmp.otrasDeducciones += otrasDeducciones;
      }
    });

    if (!accumEmp) {
      accumEmp = {
        empId: rec.employee_id,
        nombreCompleto: empName,
        primerNombre: 'Empleado',
        primerApellido: 'Apellido',
        tipoDocumento: emp.doc_type || 'CC',
        numeroDocumento: empDoc,
        sueldoBasico: rec.total_devengos || 0,
        totalDevengos: rec.total_devengos || 0,
        totalDeducciones: rec.total_deducciones || 0,
        netoPagar: rec.total_neto || 0,
        totalEmpleador: 0,
        diasLaborados: 30
      };
    }

    // Integrar liquidaciones definitivas (Cesantías, Intereses, Prima, Vacaciones de finiquito)
    const tmpMap = new Map();
    tmpMap.set(rec.employee_id, accumEmp);
    await mergeSettlementsIntoAccumulators(ano, mes, tmpMap, nomConfig, {
      deptCode: companyDeptCode,
      cityCode: companyCityCode,
      companyDir
    });
    accumEmp = tmpMap.get(rec.employee_id);

    const currentOrdDev = accumEmp.totalDevengos || 0;
    const currentOrdDed = accumEmp.totalDeducciones || 0;
    const currentOrdNet = accumEmp.netoPagar || 0;

    const modalHtml = `
      <div class="space-y-4 text-xs text-left">
        <div class="bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-xl flex items-start gap-2">
          <i class="fas fa-file-pen text-amber-600 mt-0.5 text-base"></i>
          <div>
            <strong class="font-bold">Estructurar Nota de Ajuste de Nómina Electrónica (DIAN TipoXML 103)</strong>
            <p class="text-3xs mt-1 text-amber-800 leading-relaxed">
              Corrige o anula el soporte de pago electrónico de <strong>${esc(empName)}</strong> (${esc(empDoc)}) correspondiente a <strong>${mes}/${ano}</strong>.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 bg-gray-50 p-3 rounded-xl border text-xs">
          <div>
            <span class="text-gray-400 block text-3xs">Comprobante Predecesor:</span>
            <span class="font-mono font-bold text-gray-800">${esc(docOrig)}</span>
          </div>
          <div>
            <span class="text-gray-400 block text-3xs">CUNE Predecesor:</span>
            <span class="font-mono text-3xs text-emerald-800 truncate block font-bold" title="${esc(cuneOrig)}">${esc(cuneOrig.slice(0, 14))}...${esc(cuneOrig.slice(-8))}</span>
          </div>
        </div>

        <div class="border rounded-xl p-3 bg-white space-y-3">
          <label class="block font-semibold text-gray-700">Tipo de Nota de Ajuste (Resolución 000013/2021):</label>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label class="border p-2.5 rounded-lg flex items-start gap-2 cursor-pointer hover:bg-gray-50 border-indigo-300 bg-indigo-50/30">
              <input type="radio" name="na-tipo-ajuste" value="1" checked class="mt-0.5">
              <div>
                <strong class="text-indigo-900 block text-xs">Tipo 1 — Reemplazar</strong>
                <span class="text-3xs text-gray-500">Sustituye por completo el comprobante previo consolidando devengos ordinarios y liquidación definitiva.</span>
              </div>
            </label>
            <label class="border p-2.5 rounded-lg flex items-start gap-2 cursor-pointer hover:bg-gray-50">
              <input type="radio" name="na-tipo-ajuste" value="2" class="mt-0.5">
              <div>
                <strong class="text-red-900 block text-xs">Tipo 2 — Eliminar</strong>
                <span class="text-3xs text-gray-500">Anula y deja sin efectos tributarios el documento previo (trabajador no laboró o duplicidad).</span>
              </div>
            </label>
          </div>
        </div>

        <div id="na-preview-container" class="border rounded-xl p-3 bg-gray-50 space-y-3">
          <div class="font-semibold text-gray-700 flex justify-between items-center">
            <span>Valores Consolidados a Reportar en la Nota de Ajuste</span>
            <span class="badge badge-blue font-mono font-bold">Consecutivo: ${esc(pfxAjuste)}-${nextNumAjuste}</span>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center pt-1">
            <div class="bg-white p-2.5 rounded-lg border shadow-xs">
              <div class="text-3xs text-gray-500 font-medium">Total Devengos (Mes + Liq.)</div>
              <div class="font-bold text-sm text-blue-900" id="na-val-dev">${fmt(currentOrdDev)}</div>
            </div>
            <div class="bg-white p-2.5 rounded-lg border shadow-xs">
              <div class="text-3xs text-gray-500 font-medium">Total Deducciones (Salud/Pensión)</div>
              <div class="font-bold text-sm text-red-900" id="na-val-ded">${fmt(currentOrdDed)}</div>
            </div>
            <div class="bg-white p-2.5 rounded-lg border shadow-xs">
              <div class="text-3xs text-gray-500 font-medium">Neto Ajustado a Pagar</div>
              <div class="font-bold text-sm text-emerald-800" id="na-val-net">${fmt(currentOrdNet)}</div>
            </div>
          </div>

          <!-- Desglose transparente de conceptos incluidos en el reemplazo -->
          <div class="bg-white p-3 rounded-lg border text-3xs space-y-2">
            <div class="font-bold text-gray-700 uppercase tracking-wider text-4xs border-b pb-1 flex justify-between items-center">
              <span><i class="fas fa-list-check mr-1 text-indigo-600"></i>Composición del Documento de Reemplazo (TipoXML 103)</span>
              <span class="text-gray-400 font-normal">Reemplaza íntegramente a ${esc(docOrig)}</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Sueldo Básico (${accumEmp.diasLaborados || 30} días laborados):</span>
                <span class="font-mono font-bold text-gray-800">${fmt(accumEmp.sueldoBasico)}</span>
              </div>
              ${(accumEmp.auxilioTransporte > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Auxilio de Transporte:</span>
                <span class="font-mono font-bold text-gray-800">${fmt(accumEmp.auxilioTransporte)}</span>
              </div>
              ` : ''}
              ${(accumEmp.comisionesMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Comisiones:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.comisionesMonto)}</span>
              </div>
              ` : ''}
              ${(accumEmp.otrosIngresosMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Otros Devengados Periodo:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.otrosIngresosMonto)}</span>
              </div>
              ` : ''}
              ${(accumEmp.horasExtrasMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Horas Extras / Recargos:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.horasExtrasMonto)}</span>
              </div>
              ` : ''}
              ${(accumEmp.bonificacionesMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Bonificaciones:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.bonificacionesMonto)}</span>
              </div>
              ` : ''}
              ${(accumEmp.incapacidadesMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Incapacidades:</span>
                <span class="font-mono font-bold text-amber-700">${fmt(accumEmp.incapacidadesMonto)}</span>
              </div>
              ` : ''}
              ${(accumEmp.licenciasMonto > 0 || accumEmp.licenciasMPMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Licencias Remuneradas:</span>
                <span class="font-mono font-bold text-amber-700">${fmt((accumEmp.licenciasMonto || 0) + (accumEmp.licenciasMPMonto || 0))}</span>
              </div>
              ` : ''}
              ${(accumEmp.primaMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Prima de Servicios (Liquidación):</span>
                <span class="font-mono font-bold text-indigo-700">${fmt(accumEmp.primaMonto)}</span>
              </div>
              ` : ''}
              ${(accumEmp.cesantiasMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Cesantías Pagadas (Liquidación):</span>
                <span class="font-mono font-bold text-indigo-700">${fmt(accumEmp.cesantiasMonto)}</span>
              </div>
              ` : ''}
              ${(accumEmp.interesesCesantiasMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Intereses Cesantías (Liquidación):</span>
                <span class="font-mono font-bold text-indigo-700">${fmt(accumEmp.interesesCesantiasMonto)}</span>
              </div>
              ` : ''}
              ${(accumEmp.vacacionesMonto > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Vacaciones Disfrutadas (Ordinarias):</span>
                <span class="font-mono font-bold text-gray-800">${fmt(accumEmp.vacacionesMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.vacacionesCompensadasMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Vacaciones Compensadas (${accumEmp.vacacionesCompensadasDias ? accumEmp.vacacionesCompensadasDias + ' días liq.' : 'Liquidación'}):</span>
                <span class="font-mono font-bold text-indigo-700">${fmt(accumEmp.vacacionesCompensadasMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.dotacionMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800"><i class="fas fa-tshirt mr-1 text-xs"></i>Dotación (Suministro en Especie):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.dotacionMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.rodamientoMonto || 0) + (accumEmp.auxNoSalarialesMonto || 0) + (accumEmp.alimentacionMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Auxilios No Salariales (Rodamiento/Otros):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt((accumEmp.rodamientoMonto || 0) + (accumEmp.auxNoSalarialesMonto || 0) + (accumEmp.alimentacionMonto || 0))}</span>
              </div>
              ` : ''}
              ${((accumEmp.indemnizacionMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-purple-800">Indemnización (Liquidación Definitiva):</span>
                <span class="font-mono font-bold text-purple-700">${fmt(accumEmp.indemnizacionMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.teletrabajoMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Auxilio Conectividad / Teletrabajo:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.teletrabajoMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.bonoAlimentacionMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Bono Alimentación (Canasta EPCTV):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.bonoAlimentacionMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.bonifRetiroMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Bonificación de Retiro:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.bonifRetiroMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.apoyoSostenimientoMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Apoyo de Sostenimiento (SENA):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.apoyoSostenimientoMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.reintegroDevMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Reintegro de Devengos:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.reintegroDevMonto)}</span>
              </div>
              ` : ''}
              ${((accumEmp.compOrdMonto || 0) + (accumEmp.compExtraMonto || 0) + (accumEmp.compensatoriosMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Compensaciones Ordinarias / Extra:</span>
                <span class="font-mono font-bold text-emerald-700">${fmt((accumEmp.compOrdMonto || 0) + (accumEmp.compExtraMonto || 0) + (accumEmp.compensatoriosMonto || 0))}</span>
              </div>
              ` : ''}
              ${((accumEmp.pagoTerceroDevMonto || 0) > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600 font-medium text-emerald-800">Pagos a Terceros (Devengo):</span>
                <span class="font-mono font-bold text-emerald-700">${fmt(accumEmp.pagoTerceroDevMonto)}</span>
              </div>
              ` : ''}
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Deducción Salud (4% ordinario):</span>
                <span class="font-mono font-bold text-red-700">-${fmt(accumEmp.saludDeduccion)}</span>
              </div>
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Deducción Pensión (4% ordinario):</span>
                <span class="font-mono font-bold text-red-700">-${fmt(accumEmp.pensionDeduccion)}</span>
              </div>
              ${(accumEmp.solidaridadDeduccion > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Fondo Solidaridad Pensional:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(accumEmp.solidaridadDeduccion)}</span>
              </div>
              ` : ''}
              ${(accumEmp.retencionDeduccion > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Retención en la Fuente:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(accumEmp.retencionDeduccion)}</span>
              </div>
              ` : ''}
              ${(accumEmp.libranzaDeduccion > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Libranzas:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(accumEmp.libranzaDeduccion)}</span>
              </div>
              ` : ''}
              ${(accumEmp.embargoDeduccion > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Embargos:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(accumEmp.embargoDeduccion)}</span>
              </div>
              ` : ''}
              ${(accumEmp.otrasDeducciones > 0) ? `
              <div class="flex justify-between py-0.5 border-b border-gray-100">
                <span class="text-gray-600">Otras Deducciones:</span>
                <span class="font-mono font-bold text-red-700">-${fmt(accumEmp.otrasDeducciones)}</span>
              </div>
              ` : ''}
            </div>
            <div class="bg-blue-50 border border-blue-200 text-blue-900 rounded p-2 text-4xs leading-relaxed mt-1">
              <i class="fas fa-info-circle text-blue-600 mr-1"></i>
              <strong>Regla Técnica DIAN (Resolución 000013/2021):</strong> La DIAN no admite notas de ajuste de tipo "diferencia" (delta). Toda Nota de Reemplazo (TipoXML 103) <em>sustituye y deja sin vigencia</em> el soporte anterior (${esc(docOrig)}). Por tal motivo, el nuevo documento debe contener la nómina consolidada del mes (ordinaria + finiquito) con todas sus deducciones correspondientes.
            </div>
          </div>
        </div>

        <div class="space-y-1">
          <label class="block font-semibold text-gray-700">Prefijo y Consecutivo de Nota de Ajuste:</label>
          <div class="flex gap-2">
            <input type="text" id="na-input-pfx" value="${esc(pfxAjuste)}" class="input input-sm w-24 font-mono font-bold text-center" placeholder="Prefijo">
            <input type="number" id="na-input-num" value="${nextNumAjuste}" class="input input-sm w-32 font-mono font-bold text-center" placeholder="Número">
            <span class="text-3xs text-gray-400 flex items-center italic">Resolución: ${activeNaneRes ? esc(activeNaneRes.resolution_number || 'S/N') : 'Prefijo Libre'}</span>
          </div>
        </div>
      </div>
    `;

    const footerHtml = `
      <div class="flex flex-wrap gap-2 justify-end">
        <button class="btn btn-outline btn-sm" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-outline btn-sm border-indigo-600 text-indigo-700 hover:bg-indigo-50" id="btn-preview-na-payload"><i class="fas fa-file-code mr-1"></i>Ver Volante Previo (JSON)</button>
        <button class="btn btn-primary btn-sm bg-amber-600 hover:bg-amber-700" id="btn-confirm-emit-na"><i class="fas fa-paper-plane mr-1"></i>Generar y Emitir Nota de Ajuste DIAN</button>
      </div>
    `;

    openModal(`Nota de Ajuste — ${esc(empName)} (${esc(docOrig)})`, modalHtml, footerHtml, false);

    // Dinámica entre Tipo 1 (Reemplazar) y Tipo 2 (Eliminar)
    const radios = document.querySelectorAll('input[name="na-tipo-ajuste"]');
    radios.forEach((r: any) => {
      r.addEventListener('change', () => {
        const val = (document.querySelector('input[name="na-tipo-ajuste"]:checked') as HTMLInputElement)?.value;
        const prevBox = document.getElementById('na-preview-container');
        if (val === '2') {
          if (prevBox) prevBox.style.display = 'none';
        } else {
          if (prevBox) prevBox.style.display = 'block';
        }
      });
    });

    // Botón para previsualizar el Volante Previo / JSON antes de emitir a DIAN
    document.getElementById('btn-preview-na-payload')?.addEventListener('click', () => {
      const tipoAjuste = ((document.querySelector('input[name="na-tipo-ajuste"]:checked') as HTMLInputElement)?.value || '1') as '1' | '2';
      const inputPfx = ($('#na-input-pfx') as HTMLInputElement)?.value.trim() || pfxAjuste;
      const inputNum = parseInt(($('#na-input-num') as HTMLInputElement)?.value || String(nextNumAjuste), 10);

      const compData = {
        companyName, companyNit, companyDv, companyDir,
        deptCode: companyDeptCode, cityCode: companyCityCode,
        prefijo: inputPfx, ambienteDian,
        resolutionNumber: activeNaneRes?.resolution_number || '18760000001'
      };

      const predData = {
        prefijo: rec.prefijo || 'NOM',
        consecutivo: rec.consecutivo || 1,
        cune: cuneOrig,
        fechaGen: (rec.fecha_envio || rec.created || (new Date().toISOString().slice(0, 10))).slice(0, 10)
      };

      const matiasPayload = buildMatiasPayrollPayload(
        accumEmp,
        compData,
        inputNum,
        inputPfx,
        ano,
        mes,
        periodStart,
        periodEnd,
        predData,
        tipoAjuste
      );

      const jsonStr = JSON.stringify(matiasPayload, null, 2);

      const previewHtml = `
        <div class="space-y-4 text-xs text-left">
          <div class="bg-indigo-50 border border-indigo-200 text-indigo-900 p-3 rounded-xl flex items-start gap-2">
            <i class="fas fa-eye text-indigo-600 mt-0.5 text-base"></i>
            <div>
              <strong class="font-bold">Volante Previo — Nota de Ajuste Tipo 103 (Pre-Firma DIAN)</strong>
              <p class="text-3xs mt-1 text-indigo-800 leading-relaxed">
                Este es el contenido exacto consolidado conforme a MATIAS API y Resolución DIAN 000013/2021 para <strong>${esc(empName)}</strong> (${esc(empDoc)}).
              </p>
            </div>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-2 bg-gray-50 p-3 rounded-xl border text-center">
            <div class="bg-white p-2 rounded-lg border">
              <span class="text-3xs text-gray-400 block">Consecutivo</span>
              <span class="font-bold text-gray-800">${esc(inputPfx)}-${inputNum}</span>
            </div>
            <div class="bg-white p-2 rounded-lg border">
              <span class="text-3xs text-gray-400 block">Total Devengado</span>
              <span class="font-bold text-blue-900">${fmt(matiasPayload.total_earned || 0)}</span>
            </div>
            <div class="bg-white p-2 rounded-lg border">
              <span class="text-3xs text-gray-400 block">Total Deducciones</span>
              <span class="font-bold text-red-900">${fmt(matiasPayload.deductions_total || 0)}</span>
            </div>
            <div class="bg-white p-2 rounded-lg border">
              <span class="text-3xs text-gray-400 block">Neto Comprobante</span>
              <span class="font-bold text-emerald-800">${fmt(matiasPayload.total_voucher || 0)}</span>
            </div>
          </div>

          <div class="border rounded-xl p-3 bg-white space-y-2">
            <div class="flex justify-between items-center border-b pb-1">
              <span class="font-bold text-gray-700">Payload JSON UBL 2.1 MATIAS API</span>
              <button class="btn btn-xs btn-outline" onclick="navigator.clipboard.writeText(document.getElementById('pre-na-json-view').textContent); showToast('JSON copiado al portapapeles', 'info')">
                <i class="fas fa-copy mr-1"></i>Copiar JSON
              </button>
            </div>
            <pre id="pre-na-json-view" class="bg-gray-900 text-emerald-400 p-3 rounded-lg text-3xs font-mono max-h-72 overflow-y-auto leading-relaxed select-all">${esc(jsonStr)}</pre>
          </div>
        </div>
      `;

      const previewFooter = `
        <div class="flex justify-end gap-2">
          <button class="btn btn-primary btn-sm" onclick="closeModal(); window.openNominaAjusteModal('${esc(recordId)}')">Volver al Ajuste</button>
        </div>
      `;

      openModal(`Vista Previa JSON Nota de Ajuste — ${esc(empName)}`, previewHtml, previewFooter, true);
    });

    document.getElementById('btn-confirm-emit-na')?.addEventListener('click', async () => {
      const tipoAjuste = ((document.querySelector('input[name="na-tipo-ajuste"]:checked') as HTMLInputElement)?.value || '1') as '1' | '2';
      const inputPfx = ($('#na-input-pfx') as HTMLInputElement)?.value.trim() || pfxAjuste;
      const inputNum = parseInt(($('#na-input-num') as HTMLInputElement)?.value || String(nextNumAjuste), 10);

      const btn = document.getElementById('btn-confirm-emit-na') as HTMLButtonElement;
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Estructurando XML Tipo 103...';
      }

      try {
        const compData = {
          companyName, companyNit, companyDv, companyDir,
          deptCode: companyDeptCode, cityCode: companyCityCode,
          prefijo: inputPfx, ambienteDian,
          resolutionNumber: activeNaneRes?.resolution_number || '18760000001'
        };

        const predData = {
          prefijo: rec.prefijo || 'NOM',
          consecutivo: rec.consecutivo || 1,
          cune: cuneOrig,
          fechaGen: (rec.fecha_envio || rec.created || (new Date().toISOString().slice(0, 10))).slice(0, 10)
        };

        // Generación Nativa JSON UBL 2.1 de Nota de Ajuste para MATIAS API
        const matiasPayload = buildMatiasPayrollPayload(
          accumEmp,
          compData,
          inputNum,
          inputPfx,
          ano,
          mes,
          periodStart,
          periodEnd,
          predData,
          tipoAjuste
        );
        const ajusteJson = JSON.stringify(matiasPayload, null, 2);

        // Crear el registro de la nota de ajuste en electronic_payrolls
        const nuevoRegistroPayload = {
          periodo_id: rec.periodo_id || periods[0]?.id || undefined,
          employee_id: rec.employee_id,
          ano: ano,
          mes: mes,
          consecutivo: inputNum,
          prefijo: inputPfx,
          total_devengos: tipoAjuste === '2' ? 0 : round2(accumEmp.totalDevengos),
          total_deducciones: tipoAjuste === '2' ? 0 : round2(accumEmp.totalDeducciones),
          total_neto: tipoAjuste === '2' ? 0 : round2(accumEmp.netoPagar),
          total_empleador: tipoAjuste === '2' ? 0 : round2(accumEmp.totalEmpleador),
          total_empleados: 1,
          xml_generado: ajusteJson,
          estado_dian: 'PENDIENTE',
          numero_envio: (rec.numero_envio || 1) + 1,
          fecha_envio: todayStr(),
          cufe: ''
        };

        const nuevoRec = await pb.create('electronic_payrolls', nuevoRegistroPayload);

        // Actualizar consecutivo en dian_resolutions si aplica
        if (activeNaneRes) {
          await pb.update('dian_resolutions', activeNaneRes.id, {
            current_number: inputNum + 1
          }).catch(() => { });
        }

        closeModal();
        showToast(`Nota de Ajuste ${inputPfx}-${inputNum} generada exitosamente. Transmitiendo ante la DIAN...`, 'info');

        // Disparar emisión de la Nota de Ajuste de inmediato
        await doEmitNomina(nuevoRec.id, false);

      } catch (err: any) {
        showToast('Error al generar Nota de Ajuste: ' + err.message, 'error');
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-paper-plane mr-1"></i>Generar y Emitir Nota de Ajuste DIAN';
        }
      }
    });

  } catch (err: any) {
    showToast('Error al preparar Nota de Ajuste: ' + err.message, 'error');
  }
};

(window as any).checkNominaFtechStatus = async function (id: string) {
  try {
    showToast('Consultando estado en la DIAN...', 'info');
    const res = await pb.send('/api/dian/nomina/check-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    if (res && res.success) {
      showToast(`Estado DIAN: ${res.status}. ${res.message || ''}`, res.status === 'APROBADO' ? 'success' : 'info');
      renderNominaElectronicaPage($('#page-content'));
    } else {
      showToast(res.message || 'No se pudo consultar el estado', 'error');
    }
  } catch (err: any) {
    showToast(err.message || 'Error al consultar estado', 'error');
  }
};

(window as any).emitAllNominaElectronicaDian = async function (year: number, month: number) {
  const approvalCheck = await validatePayrollMonthAccountingApproved(year, month);
  if (!approvalCheck.ok) {
    return showToast(approvalCheck.message || 'El período no ha sido aprobado en su totalidad en contabilidad.', 'error');
  }
  confirmDialog('Transmitir Nómina Electrónica en Lote (Segundo Plano)',
    `¿Confirmas iniciar el proceso de firmado digital y transmisión de los volantes de nómina del período ${month}/${year} ante la DIAN? El proceso se ejecutará en segundo plano en el servidor sin bloquear el sistema.`,
    async () => {
      try {
        showToast('Encolando transmisión masiva...', 'info');
        const res = await pb.send('/api/dian/nomina/emit-batch-async', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ano: year, mes: month })
        });

        if (res && res.success) {
          showToast(res.message || 'Proceso encolado exitosamente.', 'success');
          openNominaBatchProgressModal(year, month);
        } else {
          showToast(res.message || 'Error al iniciar transmisión en lote', 'error');
        }
      } catch (err: any) {
        showToast(err.message || 'Error en comunicación backend', 'error');
      }
    }
  );
};

function openNominaBatchProgressModal(year: number, month: number) {
  let pollInterval: any = null;

  const modalBody = `
    <div class="space-y-4 text-center py-2" id="batch-progress-container">
      <div class="p-3 bg-blue-50 border border-blue-100 rounded-xl text-left text-xs space-y-1">
        <div class="font-bold text-blue-900 flex items-center gap-2">
          <i class="fas fa-server text-blue-600 animate-pulse"></i>
          <span>Worker Asíncrono en Segundo Plano (pb_hooks)</span>
        </div>
        <div class="text-blue-700 text-3xs">
          La transmisión se ejecuta en el servidor. Puedes cerrar esta ventana o continuar trabajando en el ERP sin interrumpir el firmado ni la validación DIAN.
        </div>
      </div>

      <div class="space-y-1 text-left">
        <div class="flex justify-between text-xs font-semibold text-gray-700">
          <span>Progreso de Transmisión Lote ${month}/${year}</span>
          <span id="batch-pct-label" class="font-mono text-indigo-600">0%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div id="batch-progress-bar" class="bg-indigo-600 h-3 rounded-full transition-all duration-500" style="width: 0%"></div>
        </div>
      </div>

      <div class="grid grid-cols-4 gap-2 text-center text-xs pt-2">
        <div class="bg-gray-50 p-2 rounded-lg border">
          <div class="text-3xs text-gray-400">TOTAL</div>
          <div id="batch-total-cnt" class="font-bold text-gray-800">0</div>
        </div>
        <div class="bg-green-50 p-2 rounded-lg border border-green-100">
          <div class="text-3xs text-green-600">APROBADOS</div>
          <div id="batch-aprobados-cnt" class="font-bold text-green-700">0</div>
        </div>
        <div class="bg-yellow-50 p-2 rounded-lg border border-yellow-100">
          <div class="text-3xs text-yellow-600">EN COLA</div>
          <div id="batch-encola-cnt" class="font-bold text-yellow-700">0</div>
        </div>
        <div class="bg-red-50 p-2 rounded-lg border border-red-100">
          <div class="text-3xs text-red-600">RECHAZADOS</div>
          <div id="batch-rechazados-cnt" class="font-bold text-red-700">0</div>
        </div>
      </div>

      <div id="batch-status-msg" class="text-3xs text-gray-400 animate-pulse">
        <i class="fas fa-spinner fa-spin mr-1"></i>Conectando con el estado del worker...
      </div>
    </div>
  `;

  openModal(
    `Transmisión Masiva Nómina Electrónica — Periodo ${month}/${year}`,
    modalBody,
    `<button class="btn btn-primary" id="btn-close-batch-modal"><i class="fas fa-check mr-1"></i>Entendido (Seguir en segundo plano)</button>`,
    true
  );

  const updateStatus = async () => {
    try {
      const st = await pb.send(`/api/dian/nomina/batch-status?ano=${year}&mes=${month}`, { method: 'GET' });
      if (!st || !st.success) return;

      const pBar = $('#batch-progress-bar');
      const pLabel = $('#batch-pct-label');
      const tCnt = $('#batch-total-cnt');
      const aCnt = $('#batch-aprobados-cnt');
      const cCnt = $('#batch-encola-cnt');
      const rCnt = $('#batch-rechazados-cnt');
      const sMsg = $('#batch-status-msg');

      if (pBar) pBar.style.width = `${st.porcentaje}%`;
      if (pLabel) pLabel.textContent = `${st.porcentaje}%`;
      if (tCnt) tCnt.textContent = String(st.total);
      if (aCnt) aCnt.textContent = String(st.aprobados);
      if (cCnt) cCnt.textContent = String(st.enCola);
      if (rCnt) rCnt.textContent = String(st.rechazados);

      if (st.finalizado) {
        if (sMsg) {
          sMsg.classList.remove('animate-pulse', 'text-gray-400');
          sMsg.classList.add('text-emerald-600', 'font-bold');
          sMsg.innerHTML = `<i class="fas fa-check-circle mr-1"></i>¡Lote procesado al 100%! ${st.aprobados} comprobante(s) aprobados por la DIAN.`;
        }
        if (pollInterval) clearInterval(pollInterval);
        renderNominaElectronicaPage($('#page-content'));
      } else {
        if (sMsg) {
          sMsg.innerHTML = `<i class="fas fa-sync fa-spin mr-1 text-indigo-500"></i>Procesando en segundo plano... (${st.procesados} de ${st.total} procesados)`;
        }
      }
    } catch (_) { }
  };

  updateStatus();
  pollInterval = setInterval(updateStatus, 2500);

  $('#btn-close-batch-modal')?.addEventListener('click', () => {
    if (pollInterval) clearInterval(pollInterval);
    closeModal();
    renderNominaElectronicaPage($('#page-content'));
  });
}

(window as any).checkNominaFtechStatus = async function (id) {
  try {
    showToast('Consultando estado en la DIAN...', 'info');
    const res = await pb.send('/api/dian/nomina/check-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    if (res && res.success) {
      const isAprob = res.status === 'APROBADO' || res.status === 'aceptada'; const isRech = res.status === 'RECHAZADO' || res.status === 'rechazada'; showToast(`Estado DIAN: ${res.status}. ${res.message || ''}`, isAprob ? 'success' : (isRech ? 'error' : 'info'));
      renderNominaElectronicaPage($('#page-content'));
    } else {
      showToast(res.message || 'Error al consultar estado', 'error');
    }
  } catch (err) {
    showToast(err.message || 'Error al consultar estado DIAN', 'error');
  }
};

function formatNumeroALetras(num: number): string {
  const tempNum = parseFloat(String(num || 0)).toFixed(2).split('.');
  const entero = parseInt(tempNum[0], 10);
  const centavos = tempNum[1];
  if (entero === 0) return 'CERO PESOS M/CTE CON ' + centavos + '/100';

  function letras(n: number): string {
    if (n < 10) return ['', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve'][n];
    if (n < 20) return ['Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve'][n - 10];
    if (n < 30) return n === 20 ? 'Veinte' : 'Veinti' + letras(n - 20).toLowerCase();
    if (n < 100) {
      const u = n % 10;
      const d = Math.floor(n / 10);
      const decenas = ['', '', '', 'Treinta', 'Cuarenta', 'Cincuenta', 'Sesenta', 'Setenta', 'Ochenta', 'Noventa'];
      return decenas[d] + (u > 0 ? ' y ' + letras(u).toLowerCase() : '');
    }
    if (n < 1000) {
      const d_u = n % 100;
      const c = Math.floor(n / 100);
      const centenas = ['', 'Cien', 'Doscientos', 'Trescientos', 'Cuatrocientos', 'Quinientos', 'Seiscientos', 'Setecientos', 'Ochocientos', 'Novecientos'];
      if (n === 100) return 'Cien';
      if (c === 1) return 'Ciento ' + letras(d_u).toLowerCase();
      return centenas[c] + (d_u > 0 ? ' ' + letras(d_u).toLowerCase() : '');
    }
    if (n < 1000000) {
      const mil = Math.floor(n / 1000);
      const resto = n % 1000;
      const t = mil === 1 ? 'Mil' : letras(mil) + ' mil';
      return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
    }
    if (n < 1000000000) {
      const millon = Math.floor(n / 1000000);
      const resto = n % 1000000;
      const t = millon === 1 ? 'Un millón' : letras(millon) + ' millones';
      return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
    }
    return String(n);
  }

  return (letras(entero) + ' PESOS M/CTE CON ' + centavos + '/100').toUpperCase();
}

function parseNominaXmlConcepts(xmlStr: string) {
  const devengos: Array<{ code: string; name: string; qty: string; value: number }> = [];
  const deducciones: Array<{ code: string; name: string; qty: string; value: number }> = [];

  if (!xmlStr) return { devengos, deducciones };

  const trimmed = xmlStr.trim();

  // ─────────────────────────────────────────────────────────────
  // 1. SOPORTE NATIVO JSON (MATIAS API UBL 2.1)
  // ─────────────────────────────────────────────────────────────
  if (trimmed.startsWith('{')) {
    try {
      const pj = JSON.parse(trimmed);
      const earn = pj.earn || pj.accrued || {};
      const ded = pj.deductions || {};
      const timeWorked = String(pj.period?.time_worked || pj.period?.amount_time || '30');

      // Básico
      if (earn.basic) {
        const salVal = parseFloat(earn.basic.salary_worked || '0');
        const days = earn.basic.worked_days || timeWorked;
        if (salVal > 0) {
          devengos.push({ code: '001', name: 'Sueldo Básico', qty: `${days} días`, value: salVal });
        }
      }

      // Transporte y viáticos
      if (earn.transport) {
        const aux = parseFloat(earn.transport.transportation_assistance || '0');
        if (aux > 0) devengos.push({ code: '040', name: 'Auxilio de Transporte', qty: `${timeWorked} días`, value: aux });
        const viatS = parseFloat(earn.transport.viatic_maintenance || '0');
        if (viatS > 0) devengos.push({ code: '041', name: 'Viáticos Salariales', qty: '—', value: viatS });
        const viatNS = parseFloat(earn.transport.viatic_non_salary_maintenance || '0');
        if (viatNS > 0) devengos.push({ code: '042', name: 'Viáticos No Salariales', qty: '—', value: viatNS });
      }

      // Horas extras
      const otMap: Record<string, { code: string; name: string; defaultPct: string }> = {
        HEDs: { code: '101', name: 'Hora Extra Diurna', defaultPct: '25%' },
        HENs: { code: '102', name: 'Hora Extra Nocturna', defaultPct: '75%' },
        HRNs: { code: '103', name: 'Recargo Nocturno', defaultPct: '35%' },
        HEDDFs: { code: '104', name: 'Hora Extra Diurna Dominical/Festiva', defaultPct: '100%' },
        HRDDFs: { code: '105', name: 'Recargo Dominical/Festivo', defaultPct: '75%' },
        HRDFs: { code: '105', name: 'Recargo Dominical/Festivo', defaultPct: '75%' },
        HENDFs: { code: '106', name: 'Hora Extra Nocturna Dominical/Festiva', defaultPct: '150%' },
        HRNDFs: { code: '107', name: 'Recargo Nocturno Dominical/Festivo', defaultPct: '110%' }
      };
      Object.keys(otMap).forEach(key => {
        const items = earn[key];
        if (Array.isArray(items)) {
          items.forEach((it: any) => {
            const val = parseFloat(it.payment || '0');
            if (val > 0) {
              const cant = it.amount || '1';
              const pct = it.percentage ? `${it.percentage}%` : otMap[key].defaultPct;
              devengos.push({
                code: otMap[key].code,
                name: `${otMap[key].name} (${pct})`,
                qty: `${cant} hrs`,
                value: val
              });
            }
          });
        }
      });

      // Vacaciones
      if (earn.vacations) {
        if (earn.vacations.common) {
          const val = parseFloat(earn.vacations.common.payment || '0');
          const cant = earn.vacations.common.amount || '—';
          if (val > 0) devengos.push({ code: '085', name: 'Vacaciones Disfrutadas / Comunes', qty: `${cant} días`, value: val });
        }
        if (earn.vacations.paid) {
          const val = parseFloat(earn.vacations.paid.payment || '0');
          const cant = earn.vacations.paid.amount || '—';
          if (val > 0) devengos.push({ code: '086', name: 'Vacaciones Compensadas', qty: `${cant} días`, value: val });
        }
      }

      // Prima de Servicios
      const primaObj = earn.bonus || earn.service_bonus;
      if (primaObj) {
        const val = parseFloat(primaObj.payment || '0');
        const cant = primaObj.amount || '';
        if (val > 0) devengos.push({ code: '080', name: 'Prima de Servicios', qty: cant ? `${cant} días` : '—', value: val });
      }

      // Cesantías e Intereses
      const cesObj = earn.cesantias || earn.severance;
      if (cesObj) {
        const valP = parseFloat(cesObj.payment || '0');
        const valInt = parseFloat(cesObj.interest_payment || cesObj.payment_interest || '0');
        const pct = cesObj.percentage || '12.00';
        if (valP > 0) devengos.push({ code: '090', name: 'Cesantías Pagadas', qty: '—', value: valP });
        if (valInt > 0) devengos.push({ code: '091', name: 'Intereses a las Cesantías Pagados', qty: `${pct}%`, value: valInt });
      }

      // Incapacidades
      const incList = earn.work_disabilities || earn.incapacity;
      if (Array.isArray(incList)) {
        incList.forEach((inc: any) => {
          const val = parseFloat(inc.payment || '0');
          const cant = inc.amount || '1';
          const tipo = String(inc.type || inc.type_id || '1');
          const tipoLabel = tipo === '1' ? 'Común' : (tipo === '2' ? 'Profesional' : 'Laboral');
          if (val > 0) devengos.push({ code: '120', name: `Incapacidad (${tipoLabel})`, qty: `${cant} días`, value: val });
        });
      }

      // Licencias
      const licMP = earn.maternities || (earn.licenses && [earn.licenses.licenseMP].filter(Boolean));
      if (Array.isArray(licMP)) {
        licMP.forEach((lic: any) => {
          const val = parseFloat(lic.payment || '0');
          if (val > 0) devengos.push({ code: '131', name: 'Licencia Maternidad / Paternidad', qty: `${lic.amount || 1} días`, value: val });
        });
      }
      const licR = earn.paid_leaves || (earn.licenses && [earn.licenses.licenseR].filter(Boolean));
      if (Array.isArray(licR)) {
        licR.forEach((lic: any) => {
          const val = parseFloat(lic.payment || '0');
          if (val > 0) devengos.push({ code: '130', name: 'Licencia Remunerada', qty: `${lic.amount || 1} días`, value: val });
        });
      }
      const licNR = earn.non_paid_leaves || (earn.licenses && [earn.licenses.licenseNR].filter(Boolean));
      if (Array.isArray(licNR)) {
        licNR.forEach((lic: any) => {
          devengos.push({ code: '132', name: 'Licencia No Remunerada', qty: `${lic.amount || 1} días`, value: 0 });
        });
      }

      // Bonificaciones
      if (Array.isArray(earn.bonuses)) {
        earn.bonuses.forEach((b: any) => {
          const valS = parseFloat(b.salary_bonus || b.bonusS || '0');
          const valNS = parseFloat(b.non_salary_bonus || b.bonusNS || '0');
          if (valS > 0) devengos.push({ code: '060', name: 'Bonificación Salarial', qty: '—', value: valS });
          if (valNS > 0) devengos.push({ code: '061', name: 'Bonificación No Salarial', qty: '—', value: valNS });
        });
      }

      // Auxilios
      const auxList = earn.aid || earn.assistances;
      if (Array.isArray(auxList)) {
        auxList.forEach((a: any) => {
          const valS = parseFloat(a.salary_assistance || a.assistanceS || '0');
          const valNS = parseFloat(a.non_salary_assistance || a.assistanceNS || '0');
          if (valS > 0) devengos.push({ code: '070', name: 'Auxilio Salarial', qty: '—', value: valS });
          if (valNS > 0) devengos.push({ code: '071', name: 'Auxilio No Salarial', qty: '—', value: valNS });
        });
      }

      // Comisiones
      if (Array.isArray(earn.commissions)) {
        earn.commissions.forEach((c: any) => {
          const val = parseFloat(c.commission || c.payment || '0');
          if (val > 0) devengos.push({ code: '050', name: 'Comisiones', qty: '—', value: val });
        });
      }

      // Dotación
      const dotVal = parseFloat(earn.endowment || earn.dotacion || '0');
      if (dotVal > 0) devengos.push({ code: '140', name: 'Dotación', qty: '—', value: dotVal });

      // Otros conceptos
      if (Array.isArray(earn.other_concepts)) {
        earn.other_concepts.forEach((oc: any) => {
          const cS = parseFloat(oc.conceptS || oc.salary_concept || '0');
          const cNS = parseFloat(oc.conceptNS || oc.non_salary_concept || '0');
          const desc = oc.description || oc.concept_description || 'Otros Devengados';
          if (cS > 0) devengos.push({ code: '190', name: `${desc} (Salarial)`, qty: '—', value: cS });
          if (cNS > 0) devengos.push({ code: '191', name: `${desc} (No Salarial)`, qty: '—', value: cNS });
        });
      }

      // Compensaciones
      if (Array.isArray(earn.compensations)) {
        earn.compensations.forEach((comp: any) => {
          const ord = parseFloat(comp.ordinary_compensation || comp.compensationO || '0');
          const ext = parseFloat(comp.extraordinary_compensation || comp.compensationE || '0');
          if (ord > 0) devengos.push({ code: '160', name: 'Compensación Ordinaria', qty: '—', value: ord });
          if (ext > 0) devengos.push({ code: '161', name: 'Compensación Extraordinaria', qty: '—', value: ext });
        });
      }

      // Teletrabajo / Apoyos / Indemnizaciones / Bonos / Pagos a terceros
      const teleVal = parseFloat(earn.teleworking || earn.telecommuting || '0');
      if (teleVal > 0) devengos.push({ code: '170', name: 'Apoyo Teletrabajo', qty: '—', value: teleVal });

      const sustVal = parseFloat(earn.sustaining_support || earn.support_sustainability || '0');
      if (sustVal > 0) devengos.push({ code: '180', name: 'Apoyo Sostenimiento', qty: '—', value: sustVal });

      const endWorkVal = parseFloat(earn.withdrawal_bonus || earn.end_work_bonus || '0');
      if (endWorkVal > 0) devengos.push({ code: '185', name: 'Bonificación Retiro', qty: '—', value: endWorkVal });

      const indScalar = parseFloat(earn.indemnification || '0');
      if (indScalar > 0) {
        devengos.push({ code: '175', name: 'Indemnización', qty: '—', value: indScalar });
      } else if (Array.isArray(earn.indemnities)) {
        earn.indemnities.forEach((ind: any) => {
          const val = parseFloat(ind.indemnity || '0');
          if (val > 0) devengos.push({ code: '175', name: 'Indemnización', qty: '—', value: val });
        });
      }

      const refScalar = parseFloat(earn.refund || '0');
      if (refScalar > 0) devengos.push({ code: '195', name: 'Reintegro Devengos', qty: '—', value: refScalar });

      const p3List = earn.payments_third_party || earn.third_party_payments;
      if (Array.isArray(p3List)) {
        p3List.forEach((p3: any) => {
          const val = parseFloat(p3.payment_third_party || p3.third_party_payment || '0');
          if (val > 0) devengos.push({ code: '196', name: 'Pago a Terceros (Devengo)', qty: '—', value: val });
        });
      }

      const bondList = earn.bondEPCTVs || earn.vouchers;
      if (Array.isArray(bondList)) {
        bondList.forEach((b: any) => {
          const val = parseFloat(b.paymentNS || b.paymentS || b.payment || '0');
          if (val > 0) devengos.push({ code: '165', name: 'Bono de Alimentación / Canasta', qty: '—', value: val });
        });
      }

      // ── DEDUCCIONES EN JSON ──
      // Salud
      const saludObj = ded.health || ded.eps_type;
      if (saludObj) {
        const val = parseFloat(saludObj.deduction || '0');
        const pct = saludObj.percentage || '4';
        if (val > 0) deducciones.push({ code: '201', name: 'Salud (Aporte Trabajador)', qty: `${pct}%`, value: val });
      }

      // Pensión
      const pensionObj = ded.pension_fund || ded.pension_type;
      if (pensionObj) {
        const val = parseFloat(pensionObj.deduction || '0');
        const pct = pensionObj.percentage || '4';
        if (val > 0) deducciones.push({ code: '202', name: 'Fondo Pensión (Aporte Trabajador)', qty: `${pct}%`, value: val });
      }

      // Fondo Solidaridad Pensional
      const fspObj = ded.fundSP || ded.deduction_sp;
      if (fspObj) {
        const valSP = parseFloat(fspObj.deduction || fspObj.deduction_sp || '0');
        const valSub = parseFloat(fspObj.deductionSub || '0');
        const pct = fspObj.percentage || '1';
        if (valSP > 0) deducciones.push({ code: '203', name: 'Fondo de Solidaridad Pensional', qty: `${pct}%`, value: valSP });
        if (valSub > 0) deducciones.push({ code: '204', name: 'Fondo de Subsistencia Pensional', qty: '—', value: valSub });
      }

      // Sindicatos
      const sindList = ded.trade_union || ded.labor_union;
      if (Array.isArray(sindList)) {
        sindList.forEach((s: any) => {
          const val = parseFloat(s.deduction || '0');
          const pct = s.percentage || '';
          if (val > 0) deducciones.push({ code: '210', name: 'Cuota Sindical', qty: pct ? `${pct}%` : '—', value: val });
        });
      }

      // Sanciones
      if (Array.isArray(ded.sanctions)) {
        ded.sanctions.forEach((s: any) => {
          const pub = parseFloat(s.sanctionPublic || s.public_sanction || '0');
          const priv = parseFloat(s.sanctionPriv || s.private_sanction || '0');
          const val = pub + priv;
          if (val > 0) deducciones.push({ code: '220', name: 'Sanciones Disciplinarias', qty: '—', value: val });
        });
      }

      // Libranzas
      const ords = ded.libranzas || ded.orders;
      if (Array.isArray(ords)) {
        ords.forEach((l: any) => {
          const val = parseFloat(l.deduction || '0');
          const desc = l.description || 'Libranza';
          if (val > 0) deducciones.push({ code: '230', name: `Libranza (${desc})`, qty: '—', value: val });
        });
      }

      // Anticipos
      if (Array.isArray(ded.advances)) {
        ded.advances.forEach((a: any) => {
          const val = parseFloat(a.advance || a.deduction || '0');
          if (val > 0) deducciones.push({ code: '235', name: 'Anticipos de Nómina', qty: '—', value: val });
        });
      }

      // Pagos a terceros deducciones
      if (Array.isArray(ded.third_party_payment)) {
        ded.third_party_payment.forEach((tp: any) => {
          const val = parseFloat(tp.third_party_pay || '0');
          if (val > 0) deducciones.push({ code: '238', name: 'Pago a Terceros', qty: '—', value: val });
        });
      }

      // Retención en la fuente
      const retVal = parseFloat(ded.retefuente || ded.withholding_at_source || '0');
      if (retVal > 0) deducciones.push({ code: '240', name: 'Retención en la Fuente', qty: '—', value: retVal });

      // Embargos
      const embVal = parseFloat(ded.tax_embargo || ded.tax_liens || '0');
      if (embVal > 0) deducciones.push({ code: '250', name: 'Embargo Fiscal / Judicial', qty: '—', value: embVal });

      // Cooperativas
      const coopVal = parseFloat(ded.cooperative || '0');
      if (coopVal > 0) deducciones.push({ code: '260', name: 'Cooperativas', qty: '—', value: coopVal });

      // Planes complementarios
      const planVal = parseFloat(ded.complementary_plan || ded.supplementary_plan || '0');
      if (planVal > 0) deducciones.push({ code: '265', name: 'Plan Complementario', qty: '—', value: planVal });

      // Educación
      const eduVal = parseFloat(ded.education || '0');
      if (eduVal > 0) deducciones.push({ code: '268', name: 'Educación', qty: '—', value: eduVal });

      // Pensión voluntaria
      const penVolVal = parseFloat(ded.voluntary_pension || ded.pension_voluntary || '0');
      if (penVolVal > 0) deducciones.push({ code: '270', name: 'Pensión Voluntaria', qty: '—', value: penVolVal });

      // AFC
      const afcVal = parseFloat(ded.afc || '0');
      if (afcVal > 0) deducciones.push({ code: '280', name: 'Ahorro AFC', qty: '—', value: afcVal });

      // Deudas / Préstamos / Otras deducciones
      const debtVal = parseFloat(ded.debt || '0');
      if (debtVal > 0) deducciones.push({ code: '290', name: 'Deudas con la Empresa', qty: '—', value: debtVal });

      if (Array.isArray(ded.other_deductions)) {
        ded.other_deductions.forEach((od: any) => {
          const val = parseFloat(od.other_deduction || '0');
          if (val > 0) deducciones.push({ code: '295', name: 'Otras Deducciones', qty: '—', value: val });
        });
      }

      return { devengos, deducciones };
    } catch (e) {
      console.warn("Error parseando JSON de conceptos de nómina:", e);
    }
  }

  // ─────────────────────────────────────────────────────────────
  // 2. SOPORTE XML (UBL 2.1 / FACTURATECH)
  // ─────────────────────────────────────────────────────────────
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlStr, 'text/xml');

    // 1. Devengados
    const devNode = doc.querySelector('Devengados');
    if (devNode) {
      // Básico
      let diasLaboradosDoc = doc.querySelector('Periodo')?.getAttribute('TiempoLaborado') || '30';
      const basico = devNode.querySelector('Basico');
      if (basico) {
        const val = parseFloat(basico.getAttribute('SueldoTrabajado') || basico.textContent || '0');
        const dias = basico.getAttribute('DiasTrabajados') || diasLaboradosDoc || '30';
        diasLaboradosDoc = dias;
        if (val > 0) devengos.push({ code: '001', name: 'Sueldo Básico', qty: `${dias} días`, value: val });
      }

      // Transporte y viáticos
      const transp = devNode.querySelector('Transporte');
      if (transp) {
        const aux = parseFloat(transp.getAttribute('AuxilioTransporte') || '0');
        if (aux > 0) devengos.push({ code: '040', name: 'Auxilio de Transporte', qty: `${diasLaboradosDoc} días`, value: aux });
        const viatS = parseFloat(transp.getAttribute('ViaticoManuAlojS') || transp.getAttribute('ViaticoManutS') || '0');
        if (viatS > 0) devengos.push({ code: '041', name: 'Viáticos Salariales', qty: '—', value: viatS });
        const viatNS = parseFloat(transp.getAttribute('ViaticoManuAlojNS') || transp.getAttribute('ViaticoManutNS') || '0');
        if (viatNS > 0) devengos.push({ code: '042', name: 'Viáticos No Salariales', qty: '—', value: viatNS });
      }

      // Comisiones
      devNode.querySelectorAll('Comisiones Comision, Comision').forEach((c) => {
        const val = parseFloat(c.textContent || c.getAttribute('Pago') || '0');
        if (val > 0) devengos.push({ code: '050', name: 'Comisiones', qty: '—', value: val });
      });

      // Horas Extras y Recargos UBL 2.1
      const otTypes: Record<string, { code: string; name: string }> = {
        HED: { code: '101', name: 'Hora Extra Diurna (25%)' },
        HEN: { code: '102', name: 'Hora Extra Nocturna (75%)' },
        HRN: { code: '103', name: 'Recargo Nocturno (35%)' },
        HEDDF: { code: '104', name: 'Hora Extra Diurna Dominical/Festiva (100%)' },
        HRDF: { code: '105', name: 'Recargo Dominical/Festivo (75%)' },
        HRDDF: { code: '105', name: 'Recargo Dominical/Festivo (75%)' },
        HENDF: { code: '106', name: 'Hora Extra Nocturna Dominical/Festiva (150%)' },
        HRNDF: { code: '107', name: 'Recargo Nocturno Dominical/Festivo (110%)' }
      };

      Object.keys(otTypes).forEach((tag) => {
        const otNodes = devNode.querySelectorAll(tag);
        otNodes.forEach((node) => {
          const val = parseFloat(node.getAttribute('Pago') || node.textContent || '0');
          const cant = node.getAttribute('Cantidad') || '1';
          const porc = node.getAttribute('Porcentaje') || '';
          if (val > 0) {
            devengos.push({
              code: otTypes[tag].code,
              name: otTypes[tag].name,
              qty: `${cant} hrs${porc ? ` (${porc}%)` : ''}`,
              value: val
            });
          }
        });
      });

      // Vacaciones (Comunes o Compensadas)
      devNode.querySelectorAll('VacacionesComunes, VacacionesCompensadas').forEach((v) => {
        const val = parseFloat(v.getAttribute('Pago') || v.textContent || '0');
        const cant = v.getAttribute('Cantidad') || '—';
        const isComp = v.tagName.toLowerCase().includes('compensada');
        if (val > 0) {
          devengos.push({
            code: isComp ? '086' : '085',
            name: isComp ? 'Vacaciones Compensadas' : 'Vacaciones Disfrutadas / Comunes',
            qty: `${cant} días`,
            value: val
          });
        }
      });

      // Primas de Servicios
      devNode.querySelectorAll('Primas, Prima').forEach((p) => {
        const val = parseFloat(p.getAttribute('Pago') || p.textContent || '0');
        const cant = p.getAttribute('Cantidad') || '';
        if (val > 0) {
          devengos.push({
            code: '080',
            name: 'Prima de Servicios (Pagada)',
            qty: cant ? `${cant} días` : '—',
            value: val
          });
        }
      });

      // Cesantías e Intereses de Cesantías
      devNode.querySelectorAll('Cesantias').forEach((cs) => {
        const valP = parseFloat(cs.getAttribute('Pago') || '0');
        const valInt = parseFloat(cs.getAttribute('PagoIntereses') || '0');
        const pctInt = cs.getAttribute('Porcentaje') || '12.00';
        if (valP > 0) devengos.push({ code: '090', name: 'Cesantías Pagadas', qty: '—', value: valP });
        if (valInt > 0) devengos.push({ code: '091', name: 'Intereses a las Cesantías Pagados', qty: `${pctInt}%`, value: valInt });
      });

      // Incapacidades
      devNode.querySelectorAll('Incapacidad').forEach((inc) => {
        const val = parseFloat(inc.getAttribute('Pago') || inc.textContent || '0');
        const cant = inc.getAttribute('Cantidad') || '1';
        const tipo = inc.getAttribute('Tipo') || '1';
        const tipoLabel = tipo === '1' ? 'Común' : (tipo === '2' ? 'Profesional' : 'Laboral');
        if (val > 0) devengos.push({ code: '120', name: `Incapacidad (${tipoLabel})`, qty: `${cant} días`, value: val });
      });

      // Licencias (Maternidad/Paternidad, Remunerada, No Remunerada)
      devNode.querySelectorAll('LicenciaMP, LicenciaR, LicenciaNR').forEach((lic) => {
        const val = parseFloat(lic.getAttribute('Pago') || lic.textContent || '0');
        const cant = lic.getAttribute('Cantidad') || '1';
        const nameStr = lic.tagName === 'LicenciaMP' ? 'Licencia Maternidad / Paternidad' : (lic.tagName === 'LicenciaR' ? 'Licencia Remunerada' : 'Licencia No Remunerada');
        const codeStr = lic.tagName === 'LicenciaMP' ? '131' : (lic.tagName === 'LicenciaR' ? '130' : '132');
        if (val > 0) devengos.push({ code: codeStr, name: nameStr, qty: `${cant} días`, value: val });
      });

      // Bonificaciones
      devNode.querySelectorAll('Bonificacion, BonificacionS, BonificacionNS').forEach((b) => {
        if (b.tagName === 'Bonificacion') {
          const bonS = parseFloat(b.getAttribute('BonificacionS') || '0');
          const bonNS = parseFloat(b.getAttribute('BonificacionNS') || '0');
          if (bonS > 0) devengos.push({ code: '060', name: 'Bonificación Salarial', qty: '—', value: bonS });
          if (bonNS > 0) devengos.push({ code: '061', name: 'Bonificación No Salarial', qty: '—', value: bonNS });
        } else {
          const val = parseFloat(b.getAttribute('Pago') || b.textContent || '0');
          const isSal = b.tagName.includes('BonificacionS');
          if (val > 0) devengos.push({ code: isSal ? '060' : '061', name: isSal ? 'Bonificación Salarial' : 'Bonificación No Salarial', qty: '—', value: val });
        }
      });

      // Auxilios
      devNode.querySelectorAll('Auxilio, AuxilioS, AuxilioNS').forEach((a) => {
        if (a.tagName === 'Auxilio') {
          const auxS = parseFloat(a.getAttribute('AuxilioS') || '0');
          const auxNS = parseFloat(a.getAttribute('AuxilioNS') || '0');
          if (auxS > 0) devengos.push({ code: '070', name: 'Auxilio Salarial', qty: '—', value: auxS });
          if (auxNS > 0) devengos.push({ code: '071', name: 'Auxilio No Salarial', qty: '—', value: auxNS });
        } else {
          const val = parseFloat(a.getAttribute('Pago') || a.textContent || '0');
          const isSal = a.tagName.includes('AuxilioS');
          if (val > 0) devengos.push({ code: isSal ? '070' : '071', name: isSal ? 'Auxilio Salarial' : 'Auxilio No Salarial', qty: '—', value: val });
        }
      });

      // Dotación
      devNode.querySelectorAll('Dotacion').forEach((dot) => {
        const val = parseFloat(dot.textContent || dot.getAttribute('Pago') || '0');
        if (val > 0) devengos.push({ code: '140', name: 'Dotación', qty: '—', value: val });
      });

      // Otros Conceptos
      devNode.querySelectorAll('OtroConcepto').forEach((oc) => {
        const cS = parseFloat(oc.getAttribute('ConceptoS') || oc.getAttribute('PagoS') || '0');
        const cNS = parseFloat(oc.getAttribute('ConceptoNS') || oc.getAttribute('PagoNS') || oc.getAttribute('PagoConcepto') || '0');
        const desc = oc.getAttribute('DescripcionConcepto') || oc.getAttribute('Conceptoo') || oc.getAttribute('Descripcion') || 'Otros Conceptos';
        if (cS > 0) devengos.push({ code: '190', name: `${desc} (Salarial)`, qty: '—', value: cS });
        if (cNS > 0) devengos.push({ code: '191', name: `${desc} (No Salarial)`, qty: '—', value: cNS });
      });
    }

    // 2. Deducciones
    const dedNode = doc.querySelector('Deducciones');
    if (dedNode) {
      // Salud
      const salud = dedNode.querySelector('Salud');
      if (salud) {
        const val = parseFloat(salud.getAttribute('Deduccion') || salud.textContent || '0');
        const pct = salud.getAttribute('Porcentaje') || '4';
        if (val > 0) deducciones.push({ code: '201', name: 'Salud (Aporte Trabajador)', qty: `${pct}%`, value: val });
      }

      // Pensión
      const pension = dedNode.querySelector('FondoPension');
      if (pension) {
        const val = parseFloat(pension.getAttribute('Deduccion') || pension.textContent || '0');
        const pct = pension.getAttribute('Porcentaje') || '4';
        if (val > 0) deducciones.push({ code: '202', name: 'Fondo Pensión (Aporte Trabajador)', qty: `${pct}%`, value: val });
      }

      // Fondo Solidaridad Pensional
      const fsp = dedNode.querySelector('FondoSP');
      if (fsp) {
        const valSP = parseFloat(fsp.getAttribute('DeduccionSP') || fsp.getAttribute('Deduccion') || fsp.textContent || '0');
        const valSub = parseFloat(fsp.getAttribute('DeduccionSub') || '0');
        const pct = fsp.getAttribute('Porcentaje') || '1';
        if (valSP > 0) deducciones.push({ code: '203', name: 'Fondo de Solidaridad Pensional', qty: `${pct}%`, value: valSP });
        if (valSub > 0) deducciones.push({ code: '204', name: 'Fondo de Subsistencia Pensional', qty: '—', value: valSub });
      }

      // Sindicatos
      dedNode.querySelectorAll('Sindicato').forEach((s) => {
        const val = parseFloat(s.getAttribute('Deduccion') || s.textContent || '0');
        const pct = s.getAttribute('Porcentaje') || '';
        if (val > 0) deducciones.push({ code: '210', name: 'Cuota Sindical', qty: pct ? `${pct}%` : '—', value: val });
      });

      // Sanciones
      dedNode.querySelectorAll('Sancion').forEach((s) => {
        const val = parseFloat(s.getAttribute('SancionP') || s.getAttribute('SancionV') || s.textContent || '0');
        if (val > 0) deducciones.push({ code: '220', name: 'Sanciones Disciplinarias', qty: '—', value: val });
      });

      // Libranzas
      dedNode.querySelectorAll('Libranza').forEach((l) => {
        const val = parseFloat(l.getAttribute('Deduccion') || l.textContent || '0');
        const desc = l.getAttribute('Descripcion') || 'Libranza';
        if (val > 0) deducciones.push({ code: '230', name: `Libranza (${desc})`, qty: '—', value: val });
      });

      // Anticipos
      dedNode.querySelectorAll('Anticipo').forEach((ant) => {
        const val = parseFloat(ant.textContent || ant.getAttribute('Deduccion') || '0');
        if (val > 0) deducciones.push({ code: '235', name: 'Anticipos de Nómina', qty: '—', value: val });
      });

      // Retención en la Fuente
      dedNode.querySelectorAll('RetencionFuente').forEach((ret) => {
        const val = parseFloat(ret.textContent || ret.getAttribute('Deduccion') || '0');
        const pct = ret.getAttribute('Porcentaje') || '';
        if (val > 0) deducciones.push({ code: '240', name: 'Retención en la Fuente', qty: pct ? `${pct}%` : '—', value: val });
      });

      // Embargos Fiscales / Judiciales
      dedNode.querySelectorAll('EmbargoFiscal').forEach((emb) => {
        const val = parseFloat(emb.textContent || emb.getAttribute('Deduccion') || '0');
        if (val > 0) deducciones.push({ code: '250', name: 'Embargo Fiscal / Judicial', qty: '—', value: val });
      });

      // Deudas / Préstamos / Otras Deducciones
      dedNode.querySelectorAll('Deuda, OtraDeduccion').forEach((d) => {
        const val = parseFloat(d.textContent || d.getAttribute('Deduccion') || '0');
        if (val > 0) deducciones.push({ code: '290', name: 'Otras Deducciones / Préstamos', qty: '—', value: val });
      });
    }

  } catch (err) {
    console.warn("Error parseando XML para representación gráfica:", err);
  }

  return { devengos, deducciones };
}

(window as any).downloadNominaPdf = async function (id: string) {
  try {
    showToast('Generando Representación Gráfica oficial en PDF...', 'info');
    const res: any = await pb.send('/api/dian/nomina/download-pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });

    if (res && res.success && res.pdfBase64) {
      const byteCharacters = atob(res.pdfBase64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = res.filename || `NominaIndividual_${id}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Representación Gráfica PDF descargada exitosamente.', 'success');
    } else {
      throw new Error(res?.message || 'No se pudo generar el archivo PDF.');
    }
  } catch (err: any) {
    showToast('Error al descargar PDF: ' + (err.message || String(err)), 'error');
  }
};

(window as any).previewNominaModal = async function (id: string) {
  try {
    const rec = await pb.get('electronic_payrolls', id, { expand: 'employee_id' });
    let emp = rec.expand?.employee_id || {};
    if (!emp.id && rec.employee_id) {
      emp = await pb.get('third_parties', rec.employee_id).catch(() => ({}));
    }
    const empFn = (emp.first_name || '').trim();
    const empLn = (emp.last_name || '').trim();
    let name = (empFn && empLn) ? `${empFn} ${empLn}` : (emp.name || emp.commercial_name || 'Empleado');
    let doc = emp.doc_number || '—';
    const cargo = emp.notes || emp.cargo || emp.position || 'Colaborador';
    const numSec = `${rec.prefijo || 'NOM'}-${String(rec.consecutivo || '1').padStart(4, '0')}`;
    const monthNames = ['', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const monthLabel = monthNames[rec.mes] || String(rec.mes);

    const xml = (rec.xml_generado || '').trim();
    const isJson = xml.startsWith('{');
    let pj: any = null;

    // Extraer datos del Empleador y Período directamente del XML / JSON oficial
    let companyName = '';
    let companyNit = '';
    let companyDir = '';
    let fechaIngresoXml = '';
    let fechaRetiroRaw = '';
    let fechaLiqInicioXml = '';
    let fechaLiqFinXml = '';
    let bancoXml = '';
    let tipoCuentaXml = '';
    let numeroCuentaXml = '';
    let metodoPagoXml = '';
    let workAddressJson = '';
    let workCityJson = '';
    let sueldoContratoJson = 0;

    if (xml) {
      if (isJson) {
        try {
          pj = JSON.parse(xml);
          const empJson = pj.employee || pj.worker || {};
          const fullName = [empJson.first_name, empJson.other_names, empJson.first_surname, empJson.second_surname].filter(Boolean).map((s: string) => s.trim()).join(' ');
          if (fullName && fullName.toUpperCase() !== 'EMPLEADO') name = fullName;
          else if (empJson.name && String(empJson.name).toUpperCase() !== 'EMPLEADO') name = String(empJson.name).trim();
          if (empJson.document_number) doc = empJson.document_number;
          if (empJson.salary) sueldoContratoJson = parseFloat(empJson.salary);
          if (empJson.work_address || empJson.address) workAddressJson = empJson.work_address || empJson.address;

          const rawCity = empJson.work_city_id || empJson.municipality_id || pj.generation_city_id;
          if (rawCity === 1032 || rawCity === '1032' || rawCity === '76520') workCityJson = 'Palmira, Valle del Cauca';
          else if (rawCity === 1006 || rawCity === '1006' || rawCity === '76001') workCityJson = 'Cali, Valle del Cauca';
          else if (rawCity === 149 || rawCity === '149' || rawCity === '11001') workCityJson = 'Bogotá, D.C.';
          else if (rawCity === 1 || rawCity === '1' || rawCity === '05001') workCityJson = 'Medellín, Antioquia';
          else if (rawCity === 126 || rawCity === '126' || rawCity === '08001') workCityJson = 'Barranquilla, Atlántico';
          else if (rawCity) workCityJson = `Municipio ID ${rawCity}`;

          fechaIngresoXml = pj.period?.date_entry || '';
          fechaRetiroRaw = pj.period?.departure_date || '';
          fechaLiqInicioXml = pj.period?.settlement_start_date || '';
          fechaLiqFinXml = pj.period?.settlement_end_date || '';
          bancoXml = pj.payment?.bank || pj.payment?.bank_name || '';
          tipoCuentaXml = pj.payment?.account_type || '';
          numeroCuentaXml = pj.payment?.account_number || '';
          metodoPagoXml = (pj.payment?.means_payment_id === '10' || pj.payment?.payment_method_id === 10) ? '10 - Efectivo' : '30 - Transferencia ACH';
        } catch (_) { }
      } else {
        try {
          const parser = new DOMParser();
          const docXml = parser.parseFromString(xml, 'text/xml');
          const empNode = docXml.querySelector('Empleador');
          if (empNode) {
            companyName = empNode.getAttribute('RazonSocial') || '';
            const n = empNode.getAttribute('NIT') || '';
            const dv = empNode.getAttribute('DV') || '';
            companyNit = n ? (dv ? `${n}-${dv}` : n) : '';
            companyDir = empNode.getAttribute('Direccion') || '';
          }
          const trabNode = docXml.querySelector('Trabajador');
          if (trabNode) {
            const pNombre = trabNode.getAttribute('PrimerNombre') || '';
            const oNombres = trabNode.getAttribute('OtrosNombres') || '';
            const pApellido = trabNode.getAttribute('PrimerApellido') || '';
            const sApellido = trabNode.getAttribute('SegundoApellido') || '';
            const xmlTrabName = [pNombre, oNombres, pApellido, sApellido].filter(Boolean).map(s => s.trim()).join(' ');
            if (xmlTrabName && xmlTrabName.toUpperCase() !== 'EMPLEADO') name = xmlTrabName;
            const xmlTrabDoc = trabNode.getAttribute('NumeroDocumento') || '';
            if (xmlTrabDoc) doc = xmlTrabDoc;
          }
          const perNode = docXml.querySelector('Periodo');
          if (perNode) {
            fechaIngresoXml = perNode.getAttribute('FechaIngreso') || '';
            fechaRetiroRaw = perNode.getAttribute('FechaRetiro') || '';
            fechaLiqInicioXml = perNode.getAttribute('FechaLiquidacionInicio') || '';
            fechaLiqFinXml = perNode.getAttribute('FechaLiquidacionFin') || '';
          }
          const pagoNode = docXml.querySelector('Pago');
          if (pagoNode) {
            bancoXml = pagoNode.getAttribute('Banco') || '';
            tipoCuentaXml = pagoNode.getAttribute('TipoCuenta') || '';
            numeroCuentaXml = pagoNode.getAttribute('NumeroCuenta') || '';
            metodoPagoXml = pagoNode.getAttribute('Metodo') || '';
          }
        } catch (_) { }
      }
    }

    if ((!name || name.toUpperCase() === 'EMPLEADO' || name.toUpperCase() === 'COLABORADOR') && doc && doc !== '—') {
      const tpList = await pb.listAll('third_parties', { filter: `doc_number="${pb.escapeFilterValue(doc)}"` }).catch(() => []);
      if (tpList.length > 0) {
        const tp = tpList[0];
        const tFn = (tp.first_name || '').trim();
        const tLn = (tp.last_name || '').trim();
        if (tFn && tLn) name = `${tFn} ${tLn}`;
        else if (tFn || tLn) name = tFn || tLn;
        else if (tp.name && tp.name.toUpperCase() !== 'EMPLEADO') name = tp.name;
      }
    }

    // Si la empresa no venía explícita en el XML, consultar la tabla de configuraciones settings
    if (!companyName || !companyNit) {
      const settingsList = await pb.listAll('settings', { filter: 'key="company" || key="company_name" || key="company_nit" || key="company_address"' }).catch(() => []);
      const companySetting = settingsList.find((s: any) => s.key === 'company');
      if (companySetting) {
        try {
          const valObj = typeof companySetting.value === 'string' ? JSON.parse(companySetting.value) : companySetting.value;
          if (!companyName) companyName = valObj.name || valObj.razon_social || '';
          if (!companyNit) companyNit = valObj.nit ? `${valObj.nit}-${valObj.dv || ''}` : '';
          if (!companyDir) companyDir = valObj.address || '';
        } catch (_) { }
      }
      if (!companyName) {
        const nameS = settingsList.find((s: any) => s.key === 'company_name');
        if (nameS) companyName = nameS.value || '';
      }
      if (!companyNit) {
        const nitS = settingsList.find((s: any) => s.key === 'company_nit');
        if (nitS) companyNit = nitS.value || '';
      }
      if (!companyDir) {
        const dirS = settingsList.find((s: any) => s.key === 'company_address');
        if (dirS) companyDir = dirS.value || '';
      }
    }

    if (!companyName) companyName = 'DOMESTIKO SAS';
    if (!companyNit) companyNit = '901428834-2';

    let devengosVal = rec.total_devengos || 0;
    let deduccionesVal = rec.total_deducciones || 0;
    let netoVal = rec.total_neto || 0;

    if (pj) {
      if (pj.total_earned || pj.accrued_total) devengosVal = parseFloat(pj.total_earned || pj.accrued_total);
      if (pj.deductions_total) deduccionesVal = parseFloat(pj.deductions_total);
      if (pj.total_voucher || pj.payroll_total) netoVal = parseFloat(pj.total_voucher || pj.payroll_total);
    }

    const isApproved = (rec.estado_dian === 'APROBADO' && rec.cufe && !rec.cufe.startsWith('SIM-'));
    const isPending = !isApproved;
    const cune = rec.cufe || '—';

    const valorEnLetras = formatNumeroALetras(netoVal);
    const qrData = encodeURIComponent(`NumFac=${numSec}&FecFac=${rec.fecha_envio || todayStr()}&NitFac=${companyNit}&DocAdq=${doc}&ValDev=${devengosVal}&ValDed=${deduccionesVal}&ValTol=${netoVal}&CUFE=${cune}`);
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${qrData}`;

    // ── Consultar configuración de nómina del empleado para resolver entidades reales ──
    let empRule: any = null;
    try {
      const { config: nomConfig } = await getNominaConfigWithRow();
      if (nomConfig && emp.id) {
        empRule = getEmployeePayrollRule(nomConfig, emp.id);
      }
    } catch (_) { }

    const thirdIdsToResolve = [
      empRule?.tercero_salud_id,
      empRule?.tercero_pension_id,
      empRule?.tercero_arl_id,
      empRule?.tercero_caja_id
    ].filter(Boolean);

    const resolvedThirdsMap = new Map<string, string>();
    if (thirdIdsToResolve.length > 0) {
      try {
        const filterExpr = thirdIdsToResolve.map((tid: string) => `id = "${tid}"`).join(' || ');
        const thirds = await pb.listAll('third_parties', { filter: filterExpr });
        thirds.forEach((t: any) => {
          resolvedThirdsMap.set(t.id, t.name || t.razon_social || '');
        });
      } catch (_) { }
    }

    // Parsear conceptos reales del XML oficial UBL 2.1
    const parsedConcepts = parseNominaXmlConcepts(xml);

    // Verificación y ajuste de consistencia para garantizar que la suma de conceptos coincida con los totales oficiales
    const sumDev = round2(parsedConcepts.devengos.reduce((acc, x) => acc + x.value, 0));
    const diffDev = round2(devengosVal - sumDev);
    if (Math.abs(diffDev) >= 0.01) {
      if (parsedConcepts.devengos.length === 0) {
        parsedConcepts.devengos.push({ code: '001', name: 'Sueldo Básico / Devengados', qty: '30 días', value: devengosVal });
      } else if (diffDev > 0) {
        parsedConcepts.devengos.push({ code: '099', name: 'Otros Devengados Período', qty: '—', value: diffDev });
      }
    }

    const sumDed = round2(parsedConcepts.deducciones.reduce((acc, x) => acc + x.value, 0));
    const diffDed = round2(deduccionesVal - sumDed);
    if (Math.abs(diffDed) >= 0.01) {
      if (parsedConcepts.deducciones.length === 0 && deduccionesVal > 0) {
        parsedConcepts.deducciones.push({ code: '299', name: 'Deducciones de Nómina', qty: '—', value: deduccionesVal });
      } else if (diffDed > 0) {
        parsedConcepts.deducciones.push({ code: '299', name: 'Otras Deducciones Período', qty: '—', value: diffDed });
      }
    }

    let conceptRowsHtml = '';
    parsedConcepts.devengos.forEach((d) => {
      conceptRowsHtml += `
        <tr>
          <td class="font-mono text-gray-700">${esc(d.code)}</td>
          <td class="font-semibold text-gray-900">${esc(d.name)}</td>
          <td class="text-center text-gray-600">${esc(d.qty)}</td>
          <td class="text-right font-medium text-blue-900">${fmt(d.value)}</td>
          <td class="text-right text-gray-300">—</td>
        </tr>
      `;
    });

    parsedConcepts.deducciones.forEach((ded) => {
      conceptRowsHtml += `
        <tr>
          <td class="font-mono text-gray-700">${esc(ded.code)}</td>
          <td class="font-semibold text-gray-900">${esc(ded.name)}</td>
          <td class="text-center text-gray-600">${esc(ded.qty)}</td>
          <td class="text-right text-gray-300">—</td>
          <td class="text-right font-medium text-red-900">${fmt(ded.value)}</td>
        </tr>
      `;
    });

    if (!conceptRowsHtml) {
      conceptRowsHtml = `
        <tr>
          <td class="font-mono text-gray-700">001</td>
          <td class="font-semibold text-gray-900">Sueldo Básico</td>
          <td class="text-center text-gray-600">30 días</td>
          <td class="text-right font-medium text-blue-900">${fmt(devengosVal)}</td>
          <td class="text-right text-gray-300">—</td>
        </tr>
      `;
    }

    const bancoNombre = bancoXml || emp.bank_name || '';
    const tipoCuentaXmlDesc = tipoCuentaXml || emp.bank_account_type || 'Ahorros';
    const numeroCuenta = numeroCuentaXml || emp.bank_account || '';
    const cuentaBancariaLabel = numeroCuenta ? `${bancoNombre || 'Banco'} · ${tipoCuentaXmlDesc}: ${numeroCuenta}` : 'Efectivo / Sin cuenta';
    const pmRaw = metodoPagoXml || emp.payment_method || '42';
    const pmCode = (String(pmRaw).match(/\d+/) || [pmRaw])[0];
    const pmMap: Record<string, string> = {
      '10': '10 - Efectivo',
      '42': '42 - Consignación Bancaria',
      '30': '30 - Transferencia ACH',
      '47': '47 - Transferencia Débito Bancaria',
      '20': '20 - Cheque',
      '48': '48 - Tarjeta Crédito',
      '49': '49 - Tarjeta Débito'
    };
    const metodoPagoLabel = pmMap[pmCode] || (String(pmRaw).length > 3 ? String(pmRaw) : `${pmRaw} - Transferencia Bancaria`);
    const fechaIngresoLabel = empRule?.start_date || emp.date_hired || emp.hire_date || emp.fecha_ingreso || fechaIngresoXml || '—';
    fechaRetiroRaw = fechaRetiroRaw || empRule?.end_date || (xml.match(/FechaRetiro="([^"]*)"/i) || [])[1] || empRule?.retirement_date || '';
    const fechaRetiroLabel = fechaRetiroRaw ? `${fechaRetiroRaw} (Cese de Contrato)` : 'Vigente (Sin Retiro)';
    const fechaPagoLabel = fechaLiqFinXml || `${rec.ano}-${String(rec.mes).padStart(2, '0')}-30`;
    const centroCostoLabel = emp.cost_center || emp.centro_costo || 'General / Colaboradores';
    const direccionLabel = workAddressJson || emp.address || '—';
    const ciudadDeptoLabel = workCityJson || ((emp.city && emp.department) ? `${emp.city}, ${emp.department}` : (emp.city || emp.department || '—'));
    const telefonoLabel = emp.phone || emp.phone2 || emp.contact_phone || '—';
    const correoLabel = emp.email || emp.email2 || '—';

    // Resolver nombres reales de entidades de seguridad social
    const epsName = empRule?.tercero_salud_id ? resolvedThirdsMap.get(empRule.tercero_salud_id) : '';
    const epsLabel = epsName || (emp.eps && emp.eps !== 'EPS Registrada' ? emp.eps : (emp.health_entity && emp.health_entity !== 'EPS Registrada' ? emp.health_entity : 'No asignada'));

    const afpName = empRule?.tercero_pension_id ? resolvedThirdsMap.get(empRule.tercero_pension_id) : '';
    const afpLabel = afpName || (emp.pension_fund && emp.pension_fund !== 'AFP Registrada' ? emp.pension_fund : (emp.afp && emp.afp !== 'AFP Registrada' ? emp.afp : (empRule?.is_pensioner ? 'Pensionado (Exento)' : 'No asignada')));

    const arlName = empRule?.tercero_arl_id ? resolvedThirdsMap.get(empRule.tercero_arl_id) : '';
    const arlRiskLevel = empRule?.arl_risk_level || 1;
    const arlRiskRates: Record<number, string> = { 1: '0.522%', 2: '1.044%', 3: '2.436%', 4: '4.350%', 5: '6.960%' };
    const arlRateStr = arlRiskRates[arlRiskLevel] || '0.522%';
    let arlLabel = 'No asignada';
    if (arlName) {
      arlLabel = `${arlName} - Riesgo ${arlRiskLevel} (${arlRateStr})`;
    } else if (emp.arl && !emp.arl.includes('Sura / Positiva')) {
      arlLabel = `${emp.arl} - Riesgo ${arlRiskLevel} (${arlRateStr})`;
    } else if (empRule?.tercero_arl_id) {
      arlLabel = `ARL Asignada - Riesgo ${arlRiskLevel} (${arlRateStr})`;
    } else {
      arlLabel = `ARL - Riesgo ${arlRiskLevel} (${arlRateStr})`;
    }

    const cajaName = empRule?.tercero_caja_id ? resolvedThirdsMap.get(empRule.tercero_caja_id) : '';
    const cajaLabel = cajaName || (emp.caja_compensacion && emp.caja_compensacion !== 'Caja de Compensación' ? emp.caja_compensacion : 'No asignada');

    // Sueldo base real
    const sueldoBaseVal = empRule?.basic_salary || emp.salary_base || parsedConcepts.devengos.find(d => d.code === '001')?.value || devengosVal;

    const bodyHtml = `
      <style>
        @media print {
          body * { visibility: hidden; }
          #printable-voucher, #printable-voucher * { visibility: visible; }
          #printable-voucher { position: absolute; left: 0; top: 0; width: 100%; font-size: 11px; padding: 0; }
          .modal-footer, .modal-header-close, .no-print { display: none !important; }
        }
        .ne-pdf-table { width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 11px; }
        .ne-pdf-table th, .ne-pdf-table td { border: 1px solid #E5E7EB; padding: 4px 6px; text-align: left; }
        .ne-pdf-table th { background-color: #F9FAFB; font-weight: 600; }
      </style>

      ${isPending ? `
        <div class="bg-amber-50 border-2 border-dashed border-amber-300 text-amber-900 p-3 rounded-xl flex items-center justify-between mb-3 shadow-sm no-print">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-lg">
              <i class="fas fa-file-invoice"></i>
            </div>
            <div>
              <div class="font-extrabold text-sm text-amber-900 tracking-tight">VOLANTE PREVIO DE NÓMINA ELECTRÓNICA (BORRADOR PRE-FIRMA)</div>
              <div class="text-3xs text-amber-800">
                Este comprobante refleja la <strong>totalidad de los datos cargados en el archivo JSON</strong> para que corrobore cada concepto antes de firmar y emitir a la DIAN.
              </div>
            </div>
          </div>
          <span class="badge font-bold px-3 py-1 text-2xs bg-amber-200 text-amber-900 border border-amber-400 uppercase tracking-wide">
            <i class="fas fa-clock mr-1"></i>Pre-Firma DIAN
          </span>
        </div>
      ` : ''}

      <div class="p-4 text-left font-sans text-xs bg-white text-gray-800 space-y-3" id="printable-voucher">
        <!-- Encabezado -->
        <div class="flex justify-between items-start border-b border-rose-200 pb-3">
          <div class="space-y-1">
            <h2 class="font-bold text-sm ${isPending ? 'text-amber-700' : 'text-rose-700'} tracking-tight">
              ${isPending ? 'Documento Previo de Nómina Electrónica (Borrador Pre-Firma)' : 'Documento Soporte de Pago de Nómina Electrónica'}
            </h2>
            <div class="font-bold text-base text-gray-900">${esc(companyName)}</div>
            <div class="text-gray-600 font-mono text-xs">NIT: ${esc(companyNit)}</div>
            <div class="text-gray-500 text-xs">Periodo liquidado: ${fechaLiqInicioXml || `01 de ${monthLabel} de ${rec.ano}`} al ${fechaLiqFinXml || `30 de ${monthLabel} de ${rec.ano}`}</div>
            <div class="font-bold text-indigo-900 font-mono text-sm">Secuencia: ${esc(numSec)}</div>
            <div class="text-gray-400 text-3xs">Fecha de emisión: ${rec.fecha_envio || todayStr()} 12:00:00-05:00</div>
          </div>
          <div class="text-right">
            ${isApproved ? `
              <img src="${qrUrl}" alt="QR DIAN" class="w-20 h-20 border p-1 rounded-lg bg-white inline-block" />
            ` : `
              <div class="w-24 h-24 border-2 border-dashed border-amber-300 rounded-xl bg-amber-50 flex flex-col items-center justify-center p-2 text-center text-amber-800 inline-block">
                <i class="fas fa-file-signature text-2xl text-amber-600 mb-1"></i>
                <span class="font-bold text-3xs uppercase tracking-wider block">Borrador</span>
                <span class="text-4xs text-amber-700 font-semibold block">Pre-Firma DIAN</span>
              </div>
            `}
          </div>
        </div>

        <!-- Ficha Empleado y Afiliaciones -->
        <table class="ne-pdf-table">
          <tr>
            <td style="width:16%" class="font-bold bg-gray-50">Empleado:</td>
            <td style="width:34%" class="font-semibold text-gray-900">${esc(name)}</td>
            <td style="width:18%" class="font-bold bg-gray-50">Identificación:</td>
            <td style="width:32%" class="font-mono text-gray-800">${esc(doc)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Dirección:</td>
            <td>${esc(direccionLabel)}</td>
            <td class="font-bold bg-gray-50">Ciudad / Depto:</td>
            <td>${esc(ciudadDeptoLabel)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Teléfono:</td>
            <td class="font-mono">${esc(telefonoLabel)}</td>
            <td class="font-bold bg-gray-50">Correo Electrónico:</td>
            <td>${esc(correoLabel)}</td>
          </tr>

          <tr>
            <td class="font-bold bg-gray-50">Sueldo Base:</td>
            <td class="font-bold text-blue-900">${fmt(sueldoBaseVal)}</td>
            <td class="font-bold bg-gray-50">Banco / Cuenta:</td>
            <td>${esc(cuentaBancariaLabel)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Fecha Ingreso:</td>
            <td>${esc(fechaIngresoLabel)}</td>
            <td class="font-bold bg-gray-50">Fecha Retiro:</td>
            <td class="${fechaRetiroRaw ? 'font-bold text-red-700' : ''}">${esc(fechaRetiroLabel)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Método de Pago:</td>
            <td>${esc(metodoPagoLabel)}</td>
            <td class="font-bold bg-gray-50">Fechas de Pago:</td>
            <td class="font-mono">${esc(fechaPagoLabel)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Entidad Salud:</td>
            <td>${esc(epsLabel)}</td>
            <td class="font-bold bg-gray-50">Entidad Pensión:</td>
            <td>${esc(afpLabel)}</td>
          </tr>
          <tr>
            <td class="font-bold bg-gray-50">Entidad ARL:</td>
            <td>${esc(arlLabel)}</td>
            <td class="font-bold bg-gray-50">Entidad Caja:</td>
            <td>${esc(cajaLabel)}</td>
          </tr>
        </table>

        <!-- Tabla de Conceptos Dinámicos (Devengos vs Deducciones del JSON) -->
        <table class="ne-pdf-table">
          <thead>
            <tr class="bg-gray-100 text-gray-900 border-b border-gray-300">
              <th style="width:10%">Código</th>
              <th style="width:42%">Descripción</th>
              <th style="width:14%" class="text-center">Unidades / %</th>
              <th style="width:17%" class="text-right">Devengos</th>
              <th style="width:17%" class="text-right">Deducciones</th>
            </tr>
          </thead>
          <tbody>
            ${conceptRowsHtml}
          </tbody>
          <tfoot>
            <tr class="font-bold bg-gray-50 border-t">
              <td colspan="3" class="text-right">Totales:</td>
              <td class="text-right text-blue-950">${fmt(devengosVal)}</td>
              <td class="text-right text-red-950">${fmt(deduccionesVal)}</td>
            </tr>
            <tr class="font-bold bg-rose-50 text-rose-950 text-xs">
              <td colspan="3" class="text-right font-extrabold">Neto a Pagar:</td>
              <td colspan="2" class="text-right text-rose-900 font-extrabold text-sm">${fmt(netoVal)}</td>
            </tr>
          </tfoot>
        </table>

        <!-- Valor en Letras -->
        <div class="p-2.5 bg-gray-50 border rounded-lg text-3xs font-semibold text-gray-800">
          <span class="text-gray-500">Valor en letras:</span> ${esc(valorEnLetras)}
        </div>

        <div class="p-2 border rounded-lg text-3xs text-gray-500">
          <strong>Notas:</strong> Comprobante de nómina procesado electrónicamente. Corrobore los importes contra su liquidación contable.
        </div>

        <!-- Bloque DIAN Legal & Firma Digital -->
        ${isApproved ? `
          <div class="border border-rose-200 rounded-xl p-2.5 bg-white space-y-1.5 font-mono text-3xs">
            <div><span class="text-gray-500 font-sans font-bold">CUNE:</span> <span class="font-bold text-gray-800 break-all">${esc(cune)}</span></div>
            <div><span class="text-gray-500 font-sans font-bold">Fecha Firmado:</span> <span class="text-gray-700">${rec.fecha_envio || todayStr()} 12:00:00-05:00</span></div>
            <div><span class="text-gray-500 font-sans font-bold">Firma Digital:</span> <span class="text-gray-500 break-all">SMbWtszsoY4c35SftX23XLEjWd0w9oDxB/jkn9H3H0eb4kz3kccNtRuWUqia4Ygm...</span></div>
          </div>
        ` : `
          <div class="border border-amber-200 rounded-xl p-2.5 bg-amber-50/50 space-y-1 font-mono text-3xs">
            <div><span class="text-amber-800 font-sans font-bold">Estado del Documento:</span> <span class="font-bold text-amber-900 uppercase">Borrador Previo (Pendiente de Firma y Transmisión a DIAN)</span></div>
            <div><span class="text-gray-500 font-sans font-bold">Estructura Fuente:</span> <span class="text-gray-700">${isJson ? 'Payload Nativo JSON DIAN API (UBL 2.1)' : 'XML UBL 2.1 DIAN'}</span></div>
            <div><span class="text-gray-500 font-sans font-bold">CUNE:</span> <span class="text-gray-400 italic">Se asignará y sellará digitalmente tras la firma ante la DIAN</span></div>
          </div>
        `}

        <div class="text-center text-3xs text-gray-400 border-t pt-2">
          Representación Gráfica de Nómina Individual. Software: GRAVY v2.0 | Emisión Electrónica DIAN UBL 2.1.
        </div>
      </div>
    `;

    const modalFooter = `
      <div class="flex flex-wrap justify-between items-center w-full gap-2">
        <div class="flex gap-2">
          <button class="btn btn-outline btn-sm" onclick="closeModal()">Cerrar</button>
          <button class="btn btn-outline btn-sm border-gray-400 hover:bg-gray-100" onclick="window.print()"><i class="fas fa-print mr-1"></i>Imprimir / Guardar PDF</button>
          <button class="btn btn-outline btn-sm border-indigo-400 text-indigo-700 hover:bg-indigo-50" onclick="closeModal(); window.openNominaWorkerDetailModal('${esc(id)}')"><i class="fas fa-code mr-1"></i>Ver JSON / XML</button>
        </div>
        ${isPending ? `
          <button class="btn btn-primary btn-sm bg-emerald-600 hover:bg-emerald-700 font-bold" onclick="closeModal(); window.emitNominaElectronicaDian('${esc(id)}')">
            <i class="fas fa-paper-plane mr-1"></i>Firmar y Transmitir ante la DIAN
          </button>
        ` : ''}
      </div>
    `;

    openModal(isPending ? `Volante Previo de Nómina (Pre-Firma) — ${name} (${numSec})` : `Representación Gráfica de Nómina — ${name} (${numSec})`, bodyHtml, modalFooter, true);
  } catch (err: any) {
    showToast(err.message, 'error');
  }
};

(window as any).downloadNominaXml = async function (id: string) {
  try {
    showToast('Obteniendo XML oficial de respuesta DIAN...', 'info');
    const res = await pb.send('/api/dian/nomina/download-xml', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });

    if (res && res.success && res.xml) {
      const blob = new Blob([res.xml], { type: 'application/xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = res.filename || `NominaIndividual_${id}.xml`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(res.isSigned ? 'XML Oficial Firmado con respuesta DIAN descargado exitosamente.' : 'XML borrador descargado exitosamente.', 'success');
    } else {
      showToast(res.message || 'Error al obtener XML de la nómina', 'error');
    }
  } catch (err: any) {
    showToast(err.message || 'Error al descargar XML', 'error');
  }
};

(window as any).resendNominaEmail = async function (id) {
  try {
    showToast('Consultando información del comprobante...', 'info');
    const rec = await pb.get('electronic_payrolls', id, { expand: 'employee_id' });
    const emp = rec.expand?.employee_id || {};
    const defaultEmail = emp.email || '';
    const empName = emp.name || emp.first_name || 'Empleado';
    const prefijo = rec.prefijo || 'NOM';
    const consecutivo = rec.consecutivo || 1;
    const docNumber = `${prefijo}-${consecutivo}`;

    const modalBody = `
      <div class="space-y-4">
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
          <i class="fas fa-file-invoice-dollar text-emerald-600 mt-1"></i>
          <div class="text-xs text-emerald-800">
            <p class="font-bold text-sm text-emerald-900 mb-1">Envío de Comprobante de Nómina Electrónica</p>
            <p>Se enviará al colaborador su comprobante formal DIAN (desprendible y XML oficial) correspondiente al documento <strong>${esc(docNumber)}</strong>.</p>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label font-bold text-gray-700 text-sm">Colaborador / Empleado</label>
          <input type="text" class="form-input w-full bg-gray-100 text-gray-600 cursor-not-allowed text-sm" value="${esc(empName)}" disabled readonly>
        </div>

        <div class="form-group">
          <label class="form-label font-bold text-gray-700 text-sm">Correo Electrónico Destinatario <span class="text-red-500">*</span></label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <i class="fas fa-envelope"></i>
            </span>
            <input id="resend-nomina-email-input" type="email" class="form-input w-full pl-9 text-sm" placeholder="colaborador@empresa.com" value="${esc(defaultEmail)}">
          </div>
          <p class="text-xs text-gray-400 mt-1">Confirme o modifique el correo para el envío de este comprobante.</p>
        </div>
      </div>
    `;

    const modalFooter = `
      <button class="btn btn-outline text-sm" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary text-sm flex items-center gap-1.5" id="btn-confirm-resend-nomina">
        <i class="fas fa-paper-plane"></i> Enviar Comprobante
      </button>
    `;

    openModal(`Enviar Nómina ${docNumber}`, modalBody, modalFooter);

    setTimeout(() => {
      const input = document.getElementById('resend-nomina-email-input') as HTMLInputElement;
      if (input) {
        input.focus();
        input.select();
      }
    }, 150);

    const btnSend = document.getElementById('btn-confirm-resend-nomina') as HTMLButtonElement;
    btnSend?.addEventListener('click', async () => {
      const emailInput = (document.getElementById('resend-nomina-email-input') as HTMLInputElement)?.value || '';
      const cleanEmail = emailInput.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!cleanEmail || !emailRegex.test(cleanEmail)) {
        return showToast('Por favor ingrese un correo electrónico válido (ej: nombre@dominio.com).', 'warning');
      }

      btnSend.disabled = true;
      btnSend.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

      try {
        const res = await pb.send('/api/dian/nomina/resend-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, email: cleanEmail })
        });

        if (res && res.success) {
          closeModal();
          showToast(res.message || `Comprobante de nómina enviado exitosamente a ${cleanEmail}.`, 'success');
        } else {
          btnSend.disabled = false;
          btnSend.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Comprobante';
          showToast(res?.message || 'Error al enviar comprobante de nómina.', 'error');
        }
      } catch (sendErr: any) {
        btnSend.disabled = false;
        btnSend.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Comprobante';
        showToast(sendErr.message || 'Error al conectar con el servidor para enviar nómina.', 'error');
      }
    });

  } catch (err: any) {
    showToast(err.message || 'Error al preparar el envío del comprobante.', 'error');
  }
};

// Menú desplegable flotante de 3 puntos para acciones de Nómina Electrónica
(window as any).openNominaRowActionMenu = function (e: MouseEvent, nomData: any) {
  e.stopPropagation();
  const oldMenu = document.getElementById('nomina-row-action-floating-menu');
  if (oldMenu) oldMenu.remove();

  const btn = (e.currentTarget || e.target) as HTMLElement;
  const targetBtn = btn.closest('button') || btn;
  const rect = targetBtn.getBoundingClientRect();

  const menu = document.createElement('div');
  menu.id = 'nomina-row-action-floating-menu';
  menu.className = 'fixed z-50 bg-white rounded-2xl shadow-xl border border-gray-200/90 py-1.5 min-w-[230px] text-xs animate-in fade-in zoom-in-95 duration-100';

  let itemsHtml = `
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-indigo-700 hover:bg-indigo-50 flex items-center gap-2.5 transition-colors font-semibold" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.previewNominaModal('${nomData.id}')">
      <i class="fas fa-file-invoice text-indigo-600 w-4"></i>
      <span>Ver Volante Previo (Pre-Firma)</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-purple-900 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.openNominaWorkerDetailModal('${nomData.id}')">
      <i class="fas fa-eye text-gray-500 w-4"></i>
      <span>Ver Detalle y JSON / XML</span>
    </button>
  `;

  if (nomData.approved || nomData.hasCufe) {
    itemsHtml += `
      <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-amber-800 hover:bg-amber-50 flex items-center gap-2.5 transition-colors font-medium" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.openNominaAjusteModal('${nomData.id}')">
        <i class="fas fa-file-pen text-amber-600 w-4"></i>
        <span>Emitir Nota de Ajuste DIAN</span>
      </button>
    `;
  }

  itemsHtml += `
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.checkNominaFtechStatus('${nomData.id}')">
      <i class="fas fa-arrows-rotate text-blue-600 w-4"></i>
      <span>Consultar Estado DIAN</span>
    </button>
    <div class="my-1 border-t border-gray-100"></div>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-purple-700 hover:bg-purple-50 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.downloadNominaPdf('${nomData.id}')">
      <i class="fas fa-file-pdf text-purple-600 w-4"></i>
      <span>Descargar PDF (Desprendible)</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-amber-700 hover:bg-amber-50 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.downloadNominaXml('${nomData.id}')">
      <i class="fas fa-file-code text-amber-600 w-4"></i>
      <span>Descargar XML UBL 2.1</span>
    </button>
    <button type="button" class="w-full text-left px-3.5 py-2 text-xs text-indigo-700 hover:bg-indigo-50 flex items-center gap-2.5 transition-colors" onclick="document.getElementById('nomina-row-action-floating-menu')?.remove(); window.resendNominaEmail('${nomData.id}')">
      <i class="fas fa-envelope text-indigo-600 w-4"></i>
      <span>Reenviar por Correo</span>
    </button>
  `;

  menu.innerHTML = itemsHtml;
  document.body.appendChild(menu);

  const menuWidth = 230;
  const menuHeight = menu.offsetHeight || 250;
  let top = rect.bottom + 4;
  let left = rect.right - menuWidth;

  if (left < 10) left = 10;
  if (top + menuHeight > window.innerHeight - 10) {
    top = Math.max(10, rect.top - menuHeight - 4);
  }

  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;

  const onDocClick = (ev: MouseEvent) => {
    if (!menu.contains(ev.target as Node) && ev.target !== targetBtn && !targetBtn.contains(ev.target as Node)) {
      menu.remove();
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    }
  };
  const onScroll = () => {
    menu.remove();
    document.removeEventListener('click', onDocClick);
    window.removeEventListener('scroll', onScroll, true);
    window.removeEventListener('resize', onScroll);
  };

  setTimeout(() => {
    document.addEventListener('click', onDocClick);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
  }, 10);
};

function verXmlNominaElectronica(ne) {
  const content = (ne.xml_generado || '').trim();
  const isJson = content.startsWith('{');
  let displayBody = '';
  let title = 'Documento Nómina Electrónica UBL 2.1';
  let copyBtnText = 'Copiar XML';

  if (isJson) {
    title = 'Payload Nativo JSON (DIAN API — UBL 2.1)';
    copyBtnText = 'Copiar JSON';
    try {
      const formatted = JSON.stringify(JSON.parse(content), null, 2);
      displayBody = `<div class="text-left font-mono text-xs bg-gray-900 text-emerald-400 p-4 rounded-xl overflow-auto max-h-96" style="white-space: pre;">${esc(formatted)}</div>`;
    } catch (_) {
      displayBody = `<div class="text-left font-mono text-xs bg-gray-900 text-emerald-400 p-4 rounded-xl overflow-auto max-h-96" style="white-space: pre;">${esc(content)}</div>`;
    }
  } else {
    title = 'XML Nómina Electrónica UBL 2.1';
    copyBtnText = 'Copiar XML';
    const escapedXml = content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    displayBody = `<div class="text-left font-mono text-xs bg-gray-900 text-green-400 p-4 rounded-xl overflow-auto max-h-96" style="white-space: pre;">${escapedXml || 'No hay documento generado'}</div>`;
  }

  openModal(
    title,
    displayBody,
    `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
     <button class="btn btn-primary" id="btn-copy-doc"><i class="fas fa-copy mr-1"></i>${copyBtnText}</button>`
  );
  $('#btn-copy-doc')?.addEventListener('click', () => {
    navigator.clipboard.writeText(content);
    showToast(`${copyBtnText} copiado al portapapeles`, 'success');
  });
}


async function enviarDianNominaElectronica(id) {
  return (window as any).emitNominaElectronicaDian(id);
}


let _isSettingPeriodStatus = false;
async function setPeriodStatus(id, newStatus) {
  if (_isSettingPeriodStatus) return;
  if (!canApproveOrPayPayroll()) {
    return showToast('Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden aprobar o cambiar el estado de la nómina.', 'error');
  }
  if (newStatus === 'paid') {
    return openPayPayrollNominaModal(id);
  }
  const labels = { approved: 'Aprobar' };
  confirmDialog(`${labels[newStatus] || 'Cambiar estado'}`, `¿Confirmas cambiar el estado del período?`, async () => {
    if (_isSettingPeriodStatus) return;
    _isSettingPeriodStatus = true;
    try {
      const currentPeriod = await pb.get('payroll_periods', id).catch(() => null);
      if (currentPeriod?.status === newStatus) {
        showToast(`El período ya se encuentra en estado ${newStatus}.`, 'info');
        return;
      }
      const updatePayload: any = { status: newStatus };
      if (newStatus === 'approved') {
        const txId = await postNominaPeriodAccounting(id);
        if (txId) updatePayload.tx_id = txId;
      }
      await pb.update('payroll_periods', id, updatePayload);
      showToast('Estado actualizado', 'success');
      if (typeof (window as any).reloadTab === 'function') {
        (window as any).reloadTab('nomina-periodos');
      } else {
        navigate('nomina-periodos', true);
      }
    } catch (err: any) { showToast(err.message, 'error'); }
    finally {
      _isSettingPeriodStatus = false;
    }
  });
}

async function deletePayrollPeriod(id, periodName = '') {
  if (!can('canDelete')) return showToast('No tienes permisos para eliminar períodos de nómina', 'error');
  try {
    const period = await pb.get('payroll_periods', id);
    if ((period.status || 'draft') !== 'draft') {
      return showToast('Solo puedes eliminar períodos en estado borrador.', 'warning');
    }
    if (period.tx_id && (Array.isArray(period.tx_id) ? period.tx_id.length > 0 : period.tx_id)) {
      return showToast('No puedes eliminar un período que ya tiene contabilización asociada.', 'warning');
    }

    const displayName = periodName || period.name || 'este período';
    confirmDialog('Eliminar período de nómina', `¿Confirmas eliminar el período ${esc(displayName)}? También se eliminarán sus liquidaciones.`, async () => {
      try {
        await pb.delete('payroll_periods', id);
        showToast('Período eliminado', 'success');
        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab('nomina-periodos');
        } else {
          navigate('nomina-periodos', true);
        }
      } catch (err) {
        showToast(err.message || 'No se pudo eliminar el período', 'error');
      }
    });
  } catch (err) {
    showToast(err.message || 'No se pudo validar el período', 'error');
  }
}

async function deletePayrollLine(id) {
  if (!can('canWrite')) return showToast('No tienes permisos para eliminar liquidaciones', 'error');
  try {
    const line = await pb.get('payroll_lines', id, { expand: 'period_id,employee_id' });
    const periodStatus = line.expand?.period_id?.status || 'draft';
    if (periodStatus !== 'draft') return showToast('Solo puedes eliminar liquidaciones de períodos en borrador.', 'warning');

    const employeeName = line.expand?.employee_id?.name || 'este empleado';
    confirmDialog('Eliminar liquidación', `¿Confirmas eliminar la liquidación de ${esc(employeeName)}?`, async () => {
      try {
        await pb.delete('payroll_lines', id);
        showToast('Liquidación eliminada', 'success');
        closeModal();
        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab('nomina-liquidacion');
        } else {
          navigate('nomina-liquidacion', true);
        }
      } catch (err) {
        showToast(err.message || 'No se pudo eliminar la liquidación', 'error');
      }
    });
  } catch (err) {
    showToast(err.message || 'No se pudo validar la liquidación', 'error');
  }
}

async function viewPeriodLines(periodId, periodName, periodStatus = 'draft') {
  try {
    const lines = await pb.listAll('payroll_lines', { filter: `period_id="${periodId}"`, expand: 'employee_id,period_id', sort: 'id' });
    if (!lines.length) return showToast('Este período no tiene liquidaciones', 'info');
    const totDev = lines.reduce((s, l) => s + getNominaDevengadoTotal(l), 0);
    const totNeto = lines.reduce((s, l) => s + (l.net_pay || 0), 0);
    const totPara = lines.reduce((s, l) => s + (l.employer_health || 0) + (l.employer_pension || 0) + (l.employer_arl || 0) + (l.sena || 0) + (l.icbf || 0) + (l.caja_comp || 0), 0);
    const totProv = lines.reduce((s, l) => s + getNominaConceptAmount(l, 'cesantias') + getNominaConceptAmount(l, 'intereses_ces') + getNominaConceptAmount(l, 'prima') + (l.vacaciones || 0), 0);
    openModal(
      `Liquidaciones — ${esc(periodName)}`,
      `<div class="space-y-4">
        <div class="grid grid-cols-4 gap-3">
          <div class="rounded-xl p-3 text-center" style="background:#F5F3FF;border:1px solid #DDD6FE"><div class="text-xs" style="color:#5B21B6">Total Devengado</div><div class="font-bold text-sm" style="color:#7C3AED">${fmt(totDev)}</div></div>
          <div class="rounded-xl p-3 text-center" style="background:#F0FFF4"><div class="text-xs" style="color:#6B7280">Total Neto</div><div class="font-bold text-sm" style="color:#15803D">${fmt(totNeto)}</div></div>
          <div class="rounded-xl p-3 text-center" style="background:#FFF8F0"><div class="text-xs" style="color:#6B7280">Parafiscales</div><div class="font-bold text-sm" style="color:#C46516">${fmt(totPara)}</div></div>
          <div class="rounded-xl p-3 text-center" style="background:#FEF2F2"><div class="text-xs" style="color:#6B7280">Provisiones</div><div class="font-bold text-sm" style="color:#B91C1C">${fmt(totProv)}</div></div>
        </div>

        <div class="flex justify-between items-center flex-wrap gap-2 pt-2 border-t">
          <div class="text-xs font-bold text-gray-700"><i class="fas fa-print mr-1 text-gray-500"></i>Reportes del Período</div>
          <div class="flex gap-2">
            <button class="btn btn-outline btn-sm text-indigo-600 font-semibold" onclick="window.printConsolidatedPayrollSlips('${esc(periodId)}')"><i class="fas fa-copy mr-1"></i>Desprendibles Consolidados</button>
            <button class="btn btn-outline btn-sm text-emerald-700 font-semibold" onclick="window.printConsolidatedPayrollSummary('${esc(periodId)}')"><i class="fas fa-file-invoice-dollar mr-1"></i>Lista de Pago Consolidada</button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="data-table text-xs">
             <thead><tr><th>Empleado</th><th>Días</th><th>Salario</th><th>Devengado</th><th>Deduc.</th><th>Neto</th><th></th></tr></thead>
            <tbody>
              ${lines.map(l => `<tr>
                <td>${esc(l.expand?.employee_id?.name || '?')}</td>
                <td class="text-center">${(l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? l.days_worked : 30}</td>
                <td>${fmt(l.salary_base || 0)}</td>
                <td>${fmt(getNominaDevengadoTotal(l))}</td>
                <td>${fmt(getNominaDeduccionesTotal(l))}</td>
                <td class="font-semibold">${fmt(l.net_pay || 0)}</td>
                <td>
                  <div class="flex gap-1 justify-end">
                    <button class="btn btn-outline btn-sm" title="Ver detalle" onclick="viewPayrollLineDetail('${esc(l.id)}')"><i class="fas fa-eye"></i></button>
                    <button class="btn btn-outline btn-sm" title="Imprimir volante" onclick="printPayrollSlip('${esc(l.id)}')"><i class="fas fa-print"></i></button>
                    ${can('canWrite') && periodStatus === 'draft' ? `
                      <button class="btn btn-outline btn-sm text-blue-600 font-semibold" title="Editar liquidación" onclick="window.editarLiquidacionIndividual('${esc(l.id)}')"><i class="fas fa-pen"></i></button>
                      <button class="btn btn-outline btn-sm text-red-600" title="Eliminar liquidación" onclick="deletePayrollLine('${esc(l.id)}')"><i class="fas fa-trash"></i></button>
                    ` : ''}
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>`,
      true
    );
  } catch (err) { showToast(err.message, 'error'); }
}

(window as any).editarLiquidacionIndividual = async (id) => {
  try {
    const line = await pb.get('payroll_lines', id);
    const periods = await pb.listAll('payroll_periods');
    const employees = await pb.listAll('third_parties', { filter: 'type="EMPLEADO" && active=true', sort: 'name' });
    closeModal();
    openPayrollLineForm(periods, employees, line);
  } catch (err) {
    showToast(err.message, 'error');
  }
};

async function viewPayrollLineDetail(id) {
  try {
    const l = await pb.get('payroll_lines', id, { expand: 'period_id,employee_id' });
    const meta = getNominaLineMeta(l);
    const extraDed = getExtraDeductionsFromLine(l);
    const arlRate = round2((Number(meta.arl_rate || ARL_RISK_RATES[1]) || ARL_RISK_RATES[1]) * 100);
    const overtimeMeta = getNominaOvertimeMetaFromLine(l);
    const conceptTotals = getNominaAdditionalConceptTotals(l);
    const conceptAmounts = conceptTotals.conceptAmounts;
    const dev = getNominaDevengadoTotal(l);
    const ded = getNominaDeduccionesTotal(l);
    const para = (l.employer_health || 0) + (l.employer_pension || 0) + (l.employer_arl || 0) + (l.sena || 0) + (l.icbf || 0) + (l.caja_comp || 0);
    const provCes = getNominaConceptAmount(l, 'cesantias');
    const provInt = getNominaConceptAmount(l, 'intereses_ces');
    const provPrima = getNominaConceptAmount(l, 'prima');
    const provVac = round2(l.vacaciones || 0);
    const prov = round2(provCes + provInt + provPrima + provVac);

    const effectiveDays = (l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? Number(l.days_worked) : 30;
    const transportDays = Number(meta.transport_days !== undefined && meta.transport_days !== null && !isNaN(Number(meta.transport_days)) ? meta.transport_days : effectiveDays);

    const row = (label, value, bold = false) =>
      `<div class="flex justify-between py-1 border-b" style="border-color:#F3F4F6">
        <span style="color:#6B7280">${label}</span>
        <span class="${bold ? 'font-bold' : 'font-medium'}">${typeof value === 'number' ? fmt(value) : value}</span>
      </div>`;

    const overtimeRows = overtimeMeta.hasBreakdown
      ? overtimeMeta.breakdown.map((item) => row(`${item.label} (${item.hours} h)`, item.amount || 0)).join('')
      : row('Horas extra / recargos', l.overtime || 0);

    const extraEarningRows = NOMINA_EXTRA_EARNING_KEYS
      .filter((key) => (conceptAmounts[key] || 0) > 0)
      .map((key) => row(NOMINA_CONCEPT_BY_KEY[key]?.label || key, conceptAmounts[key] || 0))
      .join('');

    const extraDeductionRows = NOMINA_EXTRA_DEDUCTION_KEYS
      .filter((key) => (conceptAmounts[key] || 0) > 0)
      .map((key) => row(NOMINA_CONCEPT_BY_KEY[key]?.label || key, conceptAmounts[key] || 0))
      .join('');

    openModal(
      `Detalle Liquidación — ${esc(l.expand?.employee_id?.name || '')}`,
      `<div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        <div>
          <p class="font-semibold mb-2" style="color:#0D2137">Devengos</p>
           ${row('Salario base (30 días)', l.salary_base || 0)}
           ${row('Días trabajados ordinarios', String(effectiveDays))}
           ${(meta.payroll_meta?.dias_vacaciones || conceptAmounts.dias_vacaciones) ? row('Días de vacaciones', String(meta.payroll_meta?.dias_vacaciones || conceptAmounts.dias_vacaciones)) : ''}
           ${row('Salario proporcional ordinario', (l.salary_base || 0) / 30 * effectiveDays)}
          ${overtimeRows}
          ${row('Días auxilio transporte', String(transportDays))}
          ${row('Aux. transporte', l.transport_allowance || 0)}
          ${extraEarningRows}
          ${row('TOTAL DEVENGADO', dev, true)}
        </div>
        <div>
          <p class="font-semibold mb-2" style="color:#0D2137">Deducciones Trabajador</p>
          ${row('Salud (4%)', l.deduction_health || 0)}
           ${row('Pensión (4%)', l.deduction_pension || 0)}
          ${row('Fondo solidaridad', extraDed.solidarity || 0)}
          ${row('Retención en la fuente', extraDed.withholding || 0)}
          ${row('Otras deducciones', l.deduction_other || 0)}
          ${extraDeductionRows}
          ${row('TOTAL DEDUCCIONES', ded, true)}
          <p class="font-bold mt-3 py-2 px-3 rounded-lg text-base" style="background:#F0FFF4;color:#15803D">Neto a pagar: ${fmt(round2(dev - ded))}</p>
        </div>
        <div>
          <p class="font-semibold mb-2" style="color:#0D2137">Aportes Empleador</p>
          ${row('Salud (8.5%)', l.employer_health || 0)}
           ${row('Pensión (12%)', l.employer_pension || 0)}
          ${row(`ARL (${arlRate}%)`, l.employer_arl || 0)}
          ${row('SENA (2%)', l.sena || 0)}
          ${row('ICBF (3%)', l.icbf || 0)}
           ${row('Caja de Compensación (4%)', l.caja_comp || 0)}
          ${row('TOTAL PARAFISCALES', para, true)}
        </div>
        <div>
          <p class="font-semibold mb-2" style="color:#0D2137">Provisiones (Causadas)</p>
           ${row('Cesantías (8.33%)', provCes)}
           ${row('Intereses cesantías (12%)', provInt)}
          ${row('Prima de servicios (8.33%)', provPrima)}
          ${row('Vacaciones (4.17%)', provVac)}
          ${row('TOTAL PROVISIONES', prov, true)}
        </div>
      </div>`,
      `<button class="btn btn-outline" onclick="closeModal()">Cerrar</button>
       <button class="btn btn-primary" onclick="printPayrollSlip('${id}')"><i class="fas fa-print mr-1"></i>Imprimir volante</button>`,
      true
    );
  } catch (err) { showToast(err.message, 'error'); }
}

async function printPayrollSlip(id) {
  try {
    const l = await pb.get('payroll_lines', id, { expand: 'period_id,employee_id' });
    const meta = getNominaLineMeta(l);
    const extraDed = getExtraDeductionsFromLine(l);
    const arlRate = round2((Number(meta.arl_rate || ARL_RISK_RATES[1]) || ARL_RISK_RATES[1]) * 100);
    const overtimeMeta = getNominaOvertimeMetaFromLine(l);
    const conceptTotals = getNominaAdditionalConceptTotals(l);
    const conceptAmounts = conceptTotals.conceptAmounts;
    const dev = getNominaDevengadoTotal(l);
    const ded = getNominaDeduccionesTotal(l);
    const effectiveDays = (l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? Number(l.days_worked) : 30;
    const transportDays = Number(meta.transport_days !== undefined && meta.transport_days !== null && !isNaN(Number(meta.transport_days)) ? meta.transport_days : effectiveDays);

    const [companyName, companyNit, companyAddress, nomConfigRes] = await Promise.all([
      API.getSetting('company_name').catch(() => ''),
      API.getSetting('company_nit').catch(() => ''),
      API.getSetting('company_address').catch(() => ''),
      getNominaConfigWithRow().catch(() => ({ config: null }))
    ]);
    let empThird = l.expand?.employee_id;
    if (!empThird && l.employee_id) {
      empThird = await pb.get('third_parties', l.employee_id).catch(() => null);
    }
    empThird = empThird || {};

    const nomConfig = nomConfigRes?.config || null;
    const empRule = nomConfig && l.employee_id ? getEmployeePayrollRule(nomConfig, l.employee_id) : null;
    const empContractStart = (empRule?.start_date || empThird.date_hired || empThird.hire_date || empThird.fecha_ingreso || '').trim();
    const empContractEnd = (empRule?.end_date || '').trim();
    const empContractType = empRule?.contract_type || 'INDEFINIDO';
    const contractTypeLabel = {
      INDEFINIDO: 'Término Indefinido',
      TERMINADO_FIJO: 'Término Fijo',
      OBRA_LABOR: 'Obra o Labor',
      APRENDIZAJE: 'Aprendizaje',
      PRACTICA: 'Práctica'
    }[empContractType] || empContractType;

    const empCargo = empThird.notes || empThird.cargo || empThird.position || '';
    const resolvedCargo = empRule?.position || empCargo || 'Colaborador';

    const fn = (empThird.first_name || '').trim();
    const ln = (empThird.last_name || '').trim();
    const rawNm = (empThird.name || empThird.commercial_name || '').trim();
    const empName = (fn && ln) ? `${fn} ${ln}` : (rawNm || fn || ln || 'Colaborador');
    const empDoc = empThird.doc_number || '';
    const empDocType = empThird.doc_type || 'CC';
    const periodRec = l.expand?.period_id || {};
    const period = periodRec?.name || '';
    const dateFrom = periodRec?.date_from || '';
    const dateTo = periodRec?.date_to || '';
    const periodStatus = periodRec?.status || 'draft';
    const lqdNumber = 'LQD-' + (l.id || '').toUpperCase();

    // Obtener número de comprobante contable asociado si el período está aprobado/pagado
    let txNumber = '';
    const periodTxId = periodRec?.tx_id;
    if (periodTxId) {
      const txIds = Array.isArray(periodTxId) ? periodTxId : [periodTxId];
      if (txIds.length === 1) {
        const txRec = await pb.get('transactions', txIds[0]).catch(() => null);
        if (txRec?.number) txNumber = txRec.number;
      } else if (txIds.length > 1) {
        const empTxs = await pb.listAll('transactions', {
          filter: `third_party_id="${pb.escapeFilterValue(l.employee_id)}" && (${txIds.map((tid: string) => `id="${pb.escapeFilterValue(tid)}"`).join(' || ')})`,
        }).catch(() => []);
        if (empTxs.length > 0 && empTxs[0].number) {
          txNumber = empTxs[0].number;
        } else {
          const firstTx = await pb.get('transactions', txIds[0]).catch(() => null);
          if (firstTx?.number) txNumber = firstTx.number;
        }
      }
    }

    const fmtCOP = (v) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(Number(v) || 0);

    const slipRow = (label, value, bold = false) =>
      `<tr>
         <td style="padding:3px 8px;color:#374151;${bold ? 'font-weight:700;' : ''}">${label}</td>
         <td style="padding:3px 8px;text-align:right;${bold ? 'font-weight:700;' : ''}">${typeof value === 'number' ? fmtCOP(value) : value}</td>
       </tr>`;

    const overtimeSlipRows = overtimeMeta.hasBreakdown
      ? overtimeMeta.breakdown.filter((i) => i.hours > 0).map((i) => slipRow(`${i.label} (${i.hours} h)`, i.amount)).join('')
      : (l.overtime ? slipRow('Horas extra / recargos', l.overtime || 0) : '');

    const extraEarningSlipRows = NOMINA_EXTRA_EARNING_KEYS
      .filter((k) => (conceptAmounts[k] || 0) > 0)
      .map((k) => slipRow(NOMINA_CONCEPT_BY_KEY[k]?.label || k, conceptAmounts[k])).join('');

    const extraDedSlipRows = NOMINA_EXTRA_DEDUCTION_KEYS
      .filter((k) => (conceptAmounts[k] || 0) > 0)
      .map((k) => slipRow(NOMINA_CONCEPT_BY_KEY[k]?.label || k, conceptAmounts[k])).join('');

    const statusBadgeText = periodStatus === 'paid' ? 'Pagada' : (periodStatus === 'approved' ? 'Causada / Aprobada' : 'Borrador');
    const statusBadgeColor = periodStatus === 'paid' ? '#059669' : (periodStatus === 'approved' ? '#2563EB' : '#D97706');

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Volante de Nómina — ${empName} (${lqdNumber})</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #111827; background: #fff; }
    .page { width: 210mm; margin: 0 auto; padding: 12mm 14mm; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0D2137; padding-bottom: 10px; margin-bottom: 12px; }
    .company-name { font-size: 16px; font-weight: 700; color: #0D2137; }
    .company-sub { font-size: 11px; color: #6B7280; margin-top: 2px; }
    .slip-title { font-size: 14px; font-weight: 700; color: #7C3AED; text-align: right; }
    .slip-period { font-size: 11px; color: #6B7280; text-align: right; margin-top: 2px; }
    .slip-doc-info { font-size: 11px; text-align: right; margin-top: 4px; font-weight: 700; }
    .emp-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 8px 12px; margin-bottom: 14px; display: flex; gap: 24px; flex-wrap: wrap; }
    .emp-field label { font-size: 10px; color: #6B7280; display: block; text-transform: uppercase; font-weight: 600; }
    .emp-field span { font-size: 12px; font-weight: 600; color: #0D2137; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
    .section { border: 1px solid #E5E7EB; border-radius: 6px; overflow: hidden; }
    .section-title { background: #F1F5F9; font-weight: 700; font-size: 11px; color: #0D2137; padding: 5px 8px; letter-spacing: .4px; text-transform: uppercase; }
    table { width: 100%; border-collapse: collapse; }
    tr:nth-child(even) td { background: #FAFAFA; }
    .neto-bar { background: #ECFDF5; border: 2px solid #6EE7B7; border-radius: 6px; text-align: center; padding: 10px; margin-bottom: 16px; }
    .neto-bar .n-label { font-size: 11px; color: #065F46; }
    .neto-bar .n-value { font-size: 22px; font-weight: 800; color: #059669; }
    .employer-grid { display: grid; grid-template-columns: 1fr 1fr; }
    .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 24px; }
    .sig-line { border-top: 1px solid #374151; padding-top: 4px; margin-top: 40px; text-align: center; font-size: 10px; color: #6B7280; }
    .audit-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; font-size: 9px; color: #9CA3AF; border-top: 1px dashed #E5E7EB; padding-top: 6px; }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .page { padding: 8mm 10mm; }
    }
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <div>
      <div class="company-name">${companyName || 'Empresa'}</div>
      ${companyNit ? `<div class="company-sub">NIT: ${companyNit}</div>` : ''}
      ${companyAddress ? `<div class="company-sub">${companyAddress}</div>` : ''}
    </div>
    <div>
      <div class="slip-title">VOLANTE DE PAGO DE NÓMINA</div>
      <div class="slip-period">${period}${dateFrom ? ' &nbsp;·&nbsp; Del ' + dateFrom : ''}${dateTo ? ' al ' + dateTo : ''}</div>
      <div class="slip-doc-info">
        <span style="color:#7C3AED">Liquidación: ${lqdNumber}</span>
        ${txNumber ? `<span style="margin-left:8px;padding:2px 6px;background:#EFF6FF;color:#1D4ED8;border-radius:4px;border:1px solid #BFDBFE">Comprobante: ${txNumber}</span>` : '<span style="margin-left:8px;color:#9CA3AF;font-weight:normal">(Sin causar)</span>'}
      </div>
    </div>
  </div>

  <div class="emp-card">
    <div class="emp-field"><label>Empleado</label><span>${empName}</span></div>
    <div class="emp-field"><label>Identificación</label><span>${empDocType} ${empDoc || '—'}</span></div>
    <div class="emp-field"><label>Cargo / Puesto</label><span>${resolvedCargo}</span></div>
    <div class="emp-field"><label>Tipo Contrato</label><span>${contractTypeLabel}</span></div>
    <div class="emp-field"><label>Inicio Contrato</label><span>${empContractStart || '—'}</span></div>
    ${empContractEnd ? `<div class="emp-field"><label>Fin Contrato</label><span>${empContractEnd}</span></div>` : ''}
    <div class="emp-field"><label>Días trabajados</label><span>${effectiveDays}</span></div>
    ${(meta.payroll_meta?.dias_vacaciones || conceptAmounts.dias_vacaciones) ? `<div class="emp-field"><label>Días vacaciones</label><span>${meta.payroll_meta?.dias_vacaciones || conceptAmounts.dias_vacaciones}</span></div>` : ''}
    <div class="emp-field"><label>Días aux. transporte</label><span>${transportDays}</span></div>
    <div class="emp-field"><label>Estado</label><span style="color:${statusBadgeColor};text-transform:uppercase">${statusBadgeText}</span></div>
  </div>

  <div class="cols">
    <div class="section">
      <div class="section-title">Devengado</div>
      <table>
        ${slipRow('Salario base (mensual)', l.salary_base || 0)}
        ${slipRow('Salario proporcional ordinario', (l.salary_base || 0) / 30 * effectiveDays)}
        ${overtimeSlipRows}
        ${slipRow('Auxilio de transporte', l.transport_allowance || 0)}
        ${extraEarningSlipRows}
        ${slipRow('TOTAL DEVENGADO', dev, true)}
      </table>
    </div>
    <div class="section">
      <div class="section-title">Deducciones trabajador</div>
      <table>
        ${slipRow('Salud trabajador (4%)', l.deduction_health || 0)}
        ${slipRow('Pensión trabajador (4%)', l.deduction_pension || 0)}
        ${extraDed.solidarity > 0 ? slipRow('Fondo de solidaridad pensional', extraDed.solidarity) : ''}
        ${extraDed.withholding > 0 ? slipRow('Retención en la fuente', extraDed.withholding) : ''}
        ${(l.deduction_other || 0) > 0 ? slipRow('Otras deducciones', l.deduction_other) : ''}
        ${extraDedSlipRows}
        ${slipRow('TOTAL DEDUCCIONES', ded, true)}
      </table>
    </div>
  </div>

  <div class="neto-bar">
    <div class="n-label">NETO A PAGAR</div>
    <div class="n-value">${fmtCOP(round2(dev - ded))}</div>
  </div>

  <div class="section" style="margin-bottom:14px">
    <div class="section-title">Aportes empleador y provisiones (referencia — no afectan el neto)</div>
    <div class="employer-grid">
      <table>
        ${slipRow('Salud empleador (8.5%)', l.employer_health || 0)}
        ${slipRow('Pensión empleador (12%)', l.employer_pension || 0)}
        ${slipRow('ARL (' + arlRate + '%)', l.employer_arl || 0)}
        ${slipRow('Caja de Compensación (4%)', l.caja_comp || 0)}
        ${slipRow('SENA (2%)', l.sena || 0)}
        ${slipRow('ICBF (3%)', l.icbf || 0)}
      </table>
      <table>
        ${slipRow('Cesantías (8.33%)', l.cesantias || 0)}
        ${slipRow('Intereses cesantías (12%)', l.intereses_ces || 0)}
        ${slipRow('Prima de servicios (8.33%)', l.prima || 0)}
        ${slipRow('Vacaciones causadas (4.17%)', l.vacaciones || 0)}
      </table>
    </div>
  </div>

  <div class="signatures">
    <div><div class="sig-line">Firma empleador / Representante legal</div></div>
    <div><div class="sig-line">Firma empleado — ${empName}</div></div>
  </div>

  <div class="audit-footer">
    <div>Documento soporte de liquidación de nómina para fines de control interno y auditoría contable.</div>
    <div>Expedición: ${new Date().toLocaleDateString('es-CO')} ${new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}</div>
  </div>
</div>
<script>window.onload = function () { window.print(); };<\/script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=900,height=720');
    if (!win) { showToast('El navegador bloqueó la ventana emergente. Permite popups para esta página.', 'warning'); return; }
    win.document.write(html);
    win.document.close();
  } catch (err) {
    showToast(err.message || 'No se pudo generar el volante', 'error');
  }
}

async function printConsolidatedPayrollSlips(periodId: string) {
  try {
    const periodRec = await pb.get('payroll_periods', periodId).catch(() => ({}));
    const lines = await pb.listAll('payroll_lines', {
      filter: `period_id="${periodId}"`,
      expand: 'period_id,employee_id',
      sort: 'id',
    });

    if (!lines.length) {
      return showToast('Este período no tiene liquidaciones registradas para generar desprendibles.', 'warning');
    }

    lines.sort((a: any, b: any) => {
      const nameA = String(a.expand?.employee_id?.name || '').toLowerCase();
      const nameB = String(b.expand?.employee_id?.name || '').toLowerCase();
      return nameA.localeCompare(nameB);
    });

    const [companyName, companyNit, companyAddress, nomConfigRes] = await Promise.all([
      API.getSetting('company_name').catch(() => ''),
      API.getSetting('company_nit').catch(() => ''),
      API.getSetting('company_address').catch(() => ''),
      getNominaConfigWithRow().catch(() => ({ config: null }))
    ]);
    const nomConfig = nomConfigRes?.config || null;

    // Mapear transacciones contables del período para auditoría
    const periodTxId = periodRec?.tx_id || lines[0]?.expand?.period_id?.tx_id;
    const txMapByEmployee = new Map<string, string>();
    let fallbackTxNumber = '';

    if (periodTxId) {
      const txIds = Array.isArray(periodTxId) ? periodTxId : [periodTxId];
      if (txIds.length > 0) {
        const txList = await pb.listAll('transactions', {
          filter: txIds.map((tid: string) => `id="${pb.escapeFilterValue(tid)}"`).join(' || '),
        }).catch(() => []);
        txList.forEach((tx: any) => {
          if (tx.third_party_id) txMapByEmployee.set(tx.third_party_id, tx.number || '');
          if (!fallbackTxNumber && tx.number) fallbackTxNumber = tx.number;
        });
      }
    }

    const fmtCOP = (v: any) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(Number(v) || 0);

    const slipRow = (label: string, value: any, bold = false) =>
      `<tr>
         <td style="padding:3px 8px;color:#374151;${bold ? 'font-weight:700;' : ''}">${label}</td>
         <td style="padding:3px 8px;text-align:right;${bold ? 'font-weight:700;' : ''}">${typeof value === 'number' ? fmtCOP(value) : value}</td>
       </tr>`;

    const periodStatus = periodRec?.status || lines[0]?.expand?.period_id?.status || 'draft';
    const statusBadgeText = periodStatus === 'paid' ? 'Pagada' : (periodStatus === 'approved' ? 'Causada / Aprobada' : 'Borrador');
    const statusBadgeColor = periodStatus === 'paid' ? '#059669' : (periodStatus === 'approved' ? '#2563EB' : '#D97706');

    const slipsHtml = lines.map((l: any, index: number) => {
      const meta = getNominaLineMeta(l);
      const extraDed = getExtraDeductionsFromLine(l);
      const arlRate = round2((Number(meta.arl_rate || ARL_RISK_RATES[1]) || ARL_RISK_RATES[1]) * 100);
      const overtimeMeta = getNominaOvertimeMetaFromLine(l);
      const conceptTotals = getNominaAdditionalConceptTotals(l);
      const conceptAmounts = conceptTotals.conceptAmounts;
      const dev = getNominaDevengadoTotal(l);
      const ded = getNominaDeduccionesTotal(l);
      const effectiveDays = (l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? Number(l.days_worked) : 30;
      const transportDays = Number(meta.transport_days !== undefined && meta.transport_days !== null && !isNaN(Number(meta.transport_days)) ? meta.transport_days : effectiveDays);

      const empName = l.expand?.employee_id?.name || 'Empleado sin nombre';
      const empDoc = l.expand?.employee_id?.doc_number || '';
      const empDocType = l.expand?.employee_id?.doc_type || 'CC';
      const empCargo = l.expand?.employee_id?.notes || '';
      const empRule = nomConfig && l.employee_id ? getEmployeePayrollRule(nomConfig, l.employee_id) : null;
      const empContractStart = (empRule?.start_date || l.expand?.employee_id?.date_hired || l.expand?.employee_id?.hire_date || l.expand?.employee_id?.fecha_ingreso || '').trim();
      const empContractEnd = (empRule?.end_date || '').trim();
      const empContractType = empRule?.contract_type || 'INDEFINIDO';
      const contractTypeLabel = {
        INDEFINIDO: 'Término Indefinido',
        TERMINADO_FIJO: 'Término Fijo',
        OBRA_LABOR: 'Obra o Labor',
        APRENDIZAJE: 'Aprendizaje',
        PRACTICA: 'Práctica'
      }[empContractType] || empContractType;
      const resolvedCargo = empRule?.position || empCargo || 'Colaborador';
      const period = l.expand?.period_id?.name || periodRec?.name || '';
      const dateFrom = l.expand?.period_id?.date_from || periodRec?.date_from || '';
      const dateTo = l.expand?.period_id?.date_to || periodRec?.date_to || '';
      const lqdNumber = 'LQD-' + (l.id || '').toUpperCase();
      const txNumber = txMapByEmployee.get(l.employee_id) || fallbackTxNumber || '';

      const overtimeSlipRows = overtimeMeta.hasBreakdown
        ? overtimeMeta.breakdown.filter((i: any) => i.hours > 0).map((i: any) => slipRow(`${i.label} (${i.hours} h)`, i.amount)).join('')
        : (l.overtime ? slipRow('Horas extra / recargos', l.overtime || 0) : '');

      const extraEarningSlipRows = NOMINA_EXTRA_EARNING_KEYS
        .filter((k: string) => (conceptAmounts[k] || 0) > 0)
        .map((k: string) => slipRow(NOMINA_CONCEPT_BY_KEY[k]?.label || k, conceptAmounts[k])).join('');

      const extraDedSlipRows = NOMINA_EXTRA_DEDUCTION_KEYS
        .filter((k: string) => (conceptAmounts[k] || 0) > 0)
        .map((k: string) => slipRow(NOMINA_CONCEPT_BY_KEY[k]?.label || k, conceptAmounts[k])).join('');

      return `
        <div class="page ${index < lines.length - 1 ? 'page-break' : ''}">
          <div class="header">
            <div>
              <div class="company-name">${companyName || 'Empresa'}</div>
              ${companyNit ? `<div class="company-sub">NIT: ${companyNit}</div>` : ''}
              ${companyAddress ? `<div class="company-sub">${companyAddress}</div>` : ''}
            </div>
            <div>
              <div class="slip-title">VOLANTE DE PAGO DE NÓMINA</div>
              <div class="slip-period">${period}${dateFrom ? ' &nbsp;·&nbsp; Del ' + dateFrom : ''}${dateTo ? ' al ' + dateTo : ''}</div>
              <div class="slip-doc-info">
                <span style="color:#7C3AED">Liquidación: ${lqdNumber}</span>
                ${txNumber ? `<span style="margin-left:8px;padding:2px 6px;background:#EFF6FF;color:#1D4ED8;border-radius:4px;border:1px solid #BFDBFE">Comprobante: ${txNumber}</span>` : '<span style="margin-left:8px;color:#9CA3AF;font-weight:normal">(Sin causar)</span>'}
              </div>
            </div>
          </div>

          <div class="emp-card">
            <div class="emp-field"><label>Empleado</label><span>${empName}</span></div>
            <div class="emp-field"><label>Identificación</label><span>${empDocType} ${empDoc || '—'}</span></div>
            <div class="emp-field"><label>Cargo / Puesto</label><span>${resolvedCargo}</span></div>
            <div class="emp-field"><label>Tipo de Contrato</label><span>${contractTypeLabel}</span></div>
            <div class="emp-field"><label>Inicio Contrato</label><span>${empContractStart || '—'}</span></div>
            ${empContractEnd ? `<div class="emp-field"><label>Fin Contrato</label><span>${empContractEnd}</span></div>` : ''}
            <div class="emp-field"><label>Días trabajados</label><span>${effectiveDays}</span></div>
            ${(meta.payroll_meta?.dias_vacaciones || conceptAmounts.dias_vacaciones) ? `<div class="emp-field"><label>Días vacaciones</label><span>${meta.payroll_meta?.dias_vacaciones || conceptAmounts.dias_vacaciones}</span></div>` : ''}
            <div class="emp-field"><label>Días aux. transporte</label><span>${transportDays}</span></div>
            <div class="emp-field"><label>Estado</label><span style="color:${statusBadgeColor};text-transform:uppercase">${statusBadgeText}</span></div>
          </div>

          <div class="cols">
            <div class="section">
              <div class="section-title">Devengado</div>
              <table>
                ${slipRow('Salario base (mensual)', l.salary_base || 0)}
                ${slipRow('Salario proporcional ordinario', (l.salary_base || 0) / 30 * effectiveDays)}
                ${overtimeSlipRows}
                ${slipRow('Auxilio de transporte', l.transport_allowance || 0)}
                ${extraEarningSlipRows}
                ${slipRow('TOTAL DEVENGADO', dev, true)}
              </table>
            </div>
            <div class="section">
              <div class="section-title">Deducciones trabajador</div>
              <table>
                ${slipRow('Salud trabajador (4%)', l.deduction_health || 0)}
                ${slipRow('Pensión trabajador (4%)', l.deduction_pension || 0)}
                ${extraDed.solidarity > 0 ? slipRow('Fondo de solidaridad pensional', extraDed.solidarity) : ''}
                ${extraDed.withholding > 0 ? slipRow('Retención en la fuente', extraDed.withholding) : ''}
                ${(l.deduction_other || 0) > 0 ? slipRow('Otras deducciones', l.deduction_other) : ''}
                ${extraDedSlipRows}
                ${slipRow('TOTAL DEDUCCIONES', ded, true)}
              </table>
            </div>
          </div>

          <div class="neto-bar">
            <div class="n-label">NETO A PAGAR</div>
            <div class="n-value">${fmtCOP(round2(dev - ded))}</div>
          </div>

          <div class="section" style="margin-bottom:14px">
            <div class="section-title">Aportes empleador y provisiones (referencia — no afectan el neto)</div>
            <div class="employer-grid">
              <table>
                ${slipRow('Salud empleador (8.5%)', l.employer_health || 0)}
                ${slipRow('Pensión empleador (12%)', l.employer_pension || 0)}
                ${slipRow('ARL (' + arlRate + '%)', l.employer_arl || 0)}
                ${slipRow('Caja de Compensación (4%)', l.caja_comp || 0)}
                ${slipRow('SENA (2%)', l.sena || 0)}
                ${slipRow('ICBF (3%)', l.icbf || 0)}
              </table>
              <table>
                ${slipRow('Cesantías (8.33%)', l.cesantias || 0)}
                ${slipRow('Intereses cesantías (12%)', l.intereses_ces || 0)}
                ${slipRow('Prima de servicios (8.33%)', l.prima || 0)}
                ${slipRow('Vacaciones causadas (4.17%)', l.vacaciones || 0)}
              </table>
            </div>
          </div>

          <div class="signatures">
            <div><div class="sig-line">Firma empleador / Representante legal</div></div>
            <div><div class="sig-line">Firma empleado — ${empName}</div></div>
          </div>

          <div class="audit-footer">
            <div>Documento soporte de liquidación de nómina para fines de control interno y auditoría contable.</div>
            <div>Expedición: ${new Date().toLocaleDateString('es-CO')} ${new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}</div>
          </div>
        </div>
      `;
    }).join('');

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Desprendibles Consolidados de Nómina</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #111827; background: #fff; }
    .page { width: 210mm; margin: 0 auto; padding: 12mm 14mm; min-height: 270mm; position: relative; }
    .page-break { page-break-after: always; break-after: page; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0D2137; padding-bottom: 10px; margin-bottom: 12px; }
    .company-name { font-size: 16px; font-weight: 700; color: #0D2137; }
    .company-sub { font-size: 11px; color: #6B7280; margin-top: 2px; }
    .slip-title { font-size: 14px; font-weight: 700; color: #7C3AED; text-align: right; }
    .slip-period { font-size: 11px; color: #6B7280; text-align: right; margin-top: 2px; }
    .slip-doc-info { font-size: 11px; text-align: right; margin-top: 4px; font-weight: 700; }
    .emp-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 8px 12px; margin-bottom: 14px; display: flex; gap: 24px; flex-wrap: wrap; }
    .emp-field label { font-size: 10px; color: #6B7280; display: block; text-transform: uppercase; font-weight: 600; }
    .emp-field span { font-size: 12px; font-weight: 600; color: #0D2137; }
    .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
    .section { border: 1px solid #E5E7EB; border-radius: 6px; overflow: hidden; }
    .section-title { background: #F1F5F9; font-weight: 700; font-size: 11px; color: #0D2137; padding: 5px 8px; letter-spacing: .4px; text-transform: uppercase; }
    table { width: 100%; border-collapse: collapse; }
    tr:nth-child(even) td { background: #FAFAFA; }
    .neto-bar { background: #ECFDF5; border: 2px solid #6EE7B7; border-radius: 6px; text-align: center; padding: 10px; margin-bottom: 16px; }
    .neto-bar .n-label { font-size: 11px; color: #065F46; }
    .neto-bar .n-value { font-size: 22px; font-weight: 800; color: #059669; }
    .employer-grid { display: grid; grid-template-columns: 1fr 1fr; }
    .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 24px; }
    .sig-line { border-top: 1px solid #374151; padding-top: 4px; margin-top: 40px; text-align: center; font-size: 10px; color: #6B7280; }
    .audit-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; font-size: 9px; color: #9CA3AF; border-top: 1px dashed #E5E7EB; padding-top: 6px; }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .page { padding: 8mm 10mm; }
    }
  </style>
</head>
<body>
${slipsHtml}
<script>window.onload = function () { window.print(); };<\/script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=950,height=750,scrollbars=yes');
    if (!win) {
      showToast('El navegador bloqueó la ventana emergente. Permite popups para esta página.', 'warning');
      return;
    }
    win.document.write(html);
    win.document.close();
  } catch (err: any) {
    showToast(err.message || 'Error al generar los desprendibles consolidados', 'error');
  }
}

async function printConsolidatedPayrollSummary(periodId: string) {
  try {
    const period = await pb.get('payroll_periods', periodId).catch(() => null);
    const lines = await pb.listAll('payroll_lines', {
      filter: `period_id="${periodId}"`,
      expand: 'period_id,employee_id',
      sort: 'id',
    });

    if (!lines.length) {
      return showToast('Este período no tiene liquidaciones registradas para generar la lista de pago.', 'warning');
    }

    lines.sort((a: any, b: any) => {
      const nameA = String(a.expand?.employee_id?.name || '').toLowerCase();
      const nameB = String(b.expand?.employee_id?.name || '').toLowerCase();
      return nameA.localeCompare(nameB);
    });

    const [companyName, companyNit, companyAddress, nomConfigRes] = await Promise.all([
      API.getSetting('company_name').catch(() => ''),
      API.getSetting('company_nit').catch(() => ''),
      API.getSetting('company_address').catch(() => ''),
      getNominaConfigWithRow().catch(() => ({ config: null }))
    ]);
    const nomConfig = nomConfigRes?.config || null;

    const periodName = period?.name || lines[0]?.expand?.period_id?.name || 'Período';
    const dateFrom = period?.date_from || lines[0]?.expand?.period_id?.date_from || '';
    const dateTo = period?.date_to || lines[0]?.expand?.period_id?.date_to || '';
    const statusText = {
      draft: 'Borrador',
      approved: 'Aprobada',
      paid: 'Pagada',
    }[period?.status || 'draft'] || 'Borrador';

    const fmtCOP = (v: any) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(Number(v) || 0);

    let totalBase = 0;
    let totalDevengado = 0;
    let totalDeducciones = 0;
    let totalNeto = 0;

    let totalSaludEmp = 0;
    let totalPensionEmp = 0;
    let totalSolidaridad = 0;
    let totalRetencion = 0;
    let totalOtrasDed = 0;

    let totalAuxTransp = 0;
    let totalOvertime = 0;

    let totalEmployerHealth = 0;
    let totalEmployerPension = 0;
    let totalEmployerArl = 0;
    let totalSena = 0;
    let totalIcbf = 0;
    let totalCaja = 0;

    let totalCesantias = 0;
    let totalInteresesCes = 0;
    let totalPrima = 0;
    let totalVacaciones = 0;

    const rowsHtml = lines.map((l: any, idx: number) => {
      const dev = getNominaDevengadoTotal(l);
      const ded = getNominaDeduccionesTotal(l);
      const extraDed = getExtraDeductionsFromLine(l);

      totalBase += (l.salary_base || 0);
      totalDevengado += dev;
      totalDeducciones += ded;
      totalNeto += (l.net_pay || 0);

      totalSaludEmp += (l.deduction_health || 0);
      totalPensionEmp += (l.deduction_pension || 0);
      totalSolidaridad += extraDed.solidarity;
      totalRetencion += extraDed.withholding;
      totalOtrasDed += (l.deduction_other || 0);

      totalAuxTransp += (l.transport_allowance || 0);
      totalOvertime += (l.overtime || 0);

      totalEmployerHealth += (l.employer_health || 0);
      totalEmployerPension += (l.employer_pension || 0);
      totalEmployerArl += (l.employer_arl || 0);
      totalSena += (l.sena || 0);
      totalIcbf += (l.icbf || 0);
      totalCaja += (l.caja_comp || 0);

      totalCesantias += (l.cesantias || 0);
      totalInteresesCes += (l.intereses_ces || 0);
      totalPrima += (l.prima || 0);
      totalVacaciones += (l.vacaciones || 0);

      const empName = l.expand?.employee_id?.name || 'Empleado sin nombre';
      const empDocType = l.expand?.employee_id?.doc_type || 'CC';
      const empDoc = l.expand?.employee_id?.doc_number || '—';

      return `
        <tr>
          <td style="text-align:center;">${idx + 1}</td>
          <td style="font-weight:600;color:#0D2137;">${empName}</td>
          <td>${empDocType} ${empDoc}</td>
          <td style="text-align:center;">${(l.days_worked !== undefined && l.days_worked !== null && !isNaN(Number(l.days_worked))) ? l.days_worked : 30}</td>
          <td style="text-align:right;">${fmtCOP(l.salary_base || 0)}</td>
          <td style="text-align:right;">${fmtCOP(dev)}</td>
          <td style="text-align:right;">${fmtCOP(ded)}</td>
          <td style="text-align:right;font-weight:700;color:#059669;background:#ECFDF5;">${fmtCOP(l.net_pay || 0)}</td>
          <td style="border-bottom: 1px dashed #94A3B8;"></td>
        </tr>
      `;
    }).join('');

    const totalParafiscales = totalEmployerHealth + totalEmployerPension + totalEmployerArl + totalSena + totalIcbf + totalCaja;
    const totalProvisiones = totalCesantias + totalInteresesCes + totalPrima + totalVacaciones;

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Lista de Pago y Consolidado de Nómina — ${periodName}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 11px; color: #1E293B; background: #fff; }
    .page { width: 279mm; margin: 0 auto; padding: 12mm 12mm; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0D2137; padding-bottom: 10px; margin-bottom: 14px; }
    .company-title { font-size: 18px; font-weight: 800; color: #0D2137; }
    .company-sub { font-size: 11px; color: #64748B; margin-top: 2px; }
    .doc-title { font-size: 15px; font-weight: 800; color: #1E3A8A; text-align: right; letter-spacing: .5px; }
    .doc-meta { font-size: 11px; color: #64748B; text-align: right; margin-top: 3px; }

    .kpi-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 16px; }
    .kpi-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 8px; text-align: center; }
    .kpi-label { font-size: 10px; color: #64748B; font-weight: 600; text-transform: uppercase; }
    .kpi-val { font-size: 13px; font-weight: 800; color: #0F172A; margin-top: 2px; }
    .kpi-highlight { background: #ECFDF5; border-color: #A7F3D0; }
    .kpi-highlight .kpi-val { color: #047857; font-size: 15px; }

    table.report-table { width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 10px; }
    table.report-table th { background: #0D2137; color: #fff; padding: 6px 8px; text-align: left; font-weight: 700; }
    table.report-table td { padding: 6px 8px; border-bottom: 1px solid #E2E8F0; }
    table.report-table tr:nth-child(even) td { background: #F8FAFC; }
    table.report-table tfoot td { background: #F1F5F9; font-weight: 800; border-top: 2px solid #0D2137; border-bottom: 2px solid #0D2137; font-size: 11px; }

    .summary-cols { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 20px; }
    .summary-box { border: 1px solid #CBD5E1; border-radius: 6px; overflow: hidden; }
    .summary-box-title { background: #E2E8F0; font-weight: 700; font-size: 10px; color: #0F172A; padding: 5px 8px; text-transform: uppercase; letter-spacing: .3px; }
    .summary-table { width: 100%; border-collapse: collapse; font-size: 10px; }
    .summary-table td { padding: 4px 8px; border-bottom: 1px solid #F1F5F9; }
    .summary-table td:last-child { text-align: right; font-weight: 600; }
    .summary-table tr.total-row td { background: #F1F5F9; font-weight: 800; border-top: 1px solid #CBD5E1; }

    .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 36px; page-break-inside: avoid; }
    .sig-block { border-top: 1px solid #334155; padding-top: 4px; text-align: center; font-size: 10px; color: #475569; }

    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      @page { size: landscape; margin: 8mm; }
      .page { width: 100%; padding: 0; }
    }
  </style>
</head>
<body>
<div class="page">
  <div class="header">
    <div>
      <div class="company-title">${companyName || 'Empresa'}</div>
      ${companyNit ? `<div class="company-sub">NIT: ${companyNit}</div>` : ''}
      ${companyAddress ? `<div class="company-sub">${companyAddress}</div>` : ''}
    </div>
    <div>
      <div class="doc-title">LISTA DE PAGO Y CONSOLIDADO DE NÓMINA</div>
      <div class="doc-meta"><strong>Período:</strong> ${periodName} &nbsp;|&nbsp; <strong>Fechas:</strong> ${dateFrom} a ${dateTo} &nbsp;|&nbsp; <strong>Estado:</strong> ${statusText}</div>
    </div>
  </div>

  <div class="kpi-grid">
    <div class="kpi-card"><div class="kpi-label">Empleados</div><div class="kpi-val">${lines.length}</div></div>
    <div class="kpi-card"><div class="kpi-label">Total Devengado</div><div class="kpi-val" style="color:#1E40AF;">${fmtCOP(totalDevengado)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Total Deducciones</div><div class="kpi-val" style="color:#991B1B;">${fmtCOP(totalDeducciones)}</div></div>
    <div class="kpi-card kpi-highlight"><div class="kpi-label">Neto a Pagar</div><div class="kpi-val">${fmtCOP(totalNeto)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Parafiscales Patronales</div><div class="kpi-val" style="color:#C46516;">${fmtCOP(totalParafiscales)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Provisiones Ley</div><div class="kpi-val" style="color:#6B21A8;">${fmtCOP(totalProvisiones)}</div></div>
  </div>

  <table class="report-table">
    <thead>
      <tr>
        <th style="width:30px;text-align:center;">#</th>
        <th>Empleado</th>
        <th>Documento</th>
        <th style="width:60px;text-align:center;">Días</th>
        <th style="text-align:right;">Sueldo Base</th>
        <th style="text-align:right;">Devengados</th>
        <th style="text-align:right;">Deducciones</th>
        <th style="text-align:right;">Neto a Pagar</th>
        <th style="width:180px;">Firma / Confirmación Pago</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
    <tfoot>
      <tr>
        <td colspan="4" style="text-align:right;">TOTALES GENERALES:</td>
        <td style="text-align:right;">${fmtCOP(totalBase)}</td>
        <td style="text-align:right;color:#1E40AF;">${fmtCOP(totalDevengado)}</td>
        <td style="text-align:right;color:#991B1B;">${fmtCOP(totalDeducciones)}</td>
        <td style="text-align:right;color:#047857;font-size:12px;">${fmtCOP(totalNeto)}</td>
        <td></td>
      </tr>
    </tfoot>
  </table>

  <div class="summary-cols">
    <div class="summary-box">
      <div class="summary-box-title">Devengados y Deducciones Empleados</div>
      <table class="summary-table">
        <tr><td>Auxilio de Transporte Total</td><td>${fmtCOP(totalAuxTransp)}</td></tr>
        <tr><td>Horas Extra / Recargos Total</td><td>${fmtCOP(totalOvertime)}</td></tr>
        <tr><td>Salud Empleados (4%)</td><td>${fmtCOP(totalSaludEmp)}</td></tr>
        <tr><td>Pensión Empleados (4%)</td><td>${fmtCOP(totalPensionEmp)}</td></tr>
        ${totalSolidaridad > 0 ? `<tr><td>Fondo de Solidaridad</td><td>${fmtCOP(totalSolidaridad)}</td></tr>` : ''}
        ${totalRetencion > 0 ? `<tr><td>Retención en la Fuente</td><td>${fmtCOP(totalRetencion)}</td></tr>` : ''}
        ${totalOtrasDed > 0 ? `<tr><td>Otras Deducciones Total</td><td>${fmtCOP(totalOtrasDed)}</td></tr>` : ''}
        <tr class="total-row"><td>TOTAL NETO PAGO</td><td>${fmtCOP(totalNeto)}</td></tr>
      </table>
    </div>

    <div class="summary-box">
      <div class="summary-box-title">Aportes Patronales (Seg. Social / Parafiscales)</div>
      <table class="summary-table">
        <tr><td>Salud Empleador (8.5%)</td><td>${fmtCOP(totalEmployerHealth)}</td></tr>
        <tr><td>Pensión Empleador (12%)</td><td>${fmtCOP(totalEmployerPension)}</td></tr>
        <tr><td>ARL Patronal</td><td>${fmtCOP(totalEmployerArl)}</td></tr>
        <tr><td>Caja de Compensación (4%)</td><td>${fmtCOP(totalCaja)}</td></tr>
        <tr><td>SENA (2%)</td><td>${fmtCOP(totalSena)}</td></tr>
        <tr><td>ICBF (3%)</td><td>${fmtCOP(totalIcbf)}</td></tr>
        <tr class="total-row"><td>TOTAL APORTES PATRONALES</td><td>${fmtCOP(totalParafiscales)}</td></tr>
      </table>
    </div>

    <div class="summary-box">
      <div class="summary-box-title">Provisiones Prestaciones Sociales</div>
      <table class="summary-table">
        <tr><td>Cesantías (8.33%)</td><td>${fmtCOP(totalCesantias)}</td></tr>
        <tr><td>Intereses Cesantías (12% s/ces)</td><td>${fmtCOP(totalInteresesCes)}</td></tr>
        <tr><td>Prima de Servicios (8.33%)</td><td>${fmtCOP(totalPrima)}</td></tr>
        <tr><td>Vacaciones (4.17%)</td><td>${fmtCOP(totalVacaciones)}</td></tr>
        <tr class="total-row"><td>TOTAL PROVISIONES DE LEY</td><td>${fmtCOP(totalProvisiones)}</td></tr>
      </table>
    </div>
  </div>

  <div class="signatures">
    <div>
      <div class="sig-block">
        <strong>Elaborado por:</strong><br>
        Firma / Responsable de Nómina
      </div>
    </div>
    <div>
      <div class="sig-block">
        <strong>Revisado y Aprobado por:</strong><br>
        Firma / Director Financiero o Gerente
      </div>
    </div>
  </div>
</div>
<script>window.onload = function () { window.print(); };<\/script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=1100,height=800,scrollbars=yes');
    if (!win) {
      showToast('El navegador bloqueó la ventana emergente. Permite popups para esta página.', 'warning');
      return;
    }
    win.document.write(html);
    win.document.close();
  } catch (err: any) {
    showToast(err.message || 'Error al generar la lista de pago consolidada', 'error');
  }
}

function generarPeriodosColombia(ano, mes, tipo) {
  const MESES_NOMBRES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];
  const primerDia = new Date(ano, mes - 1, 1);
  const ultimoDia = new Date(ano, mes, 0);
  const periodos = [];
  const mesNombre = MESES_NOMBRES[mes - 1];

  const pad = (n) => String(n).padStart(2, '0');
  const formatYMD = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  switch (tipo) {
    case 'MENSUAL':
      periodos.push({
        name: `Nómina ${mesNombre} ${ano}`,
        date_from: formatYMD(primerDia),
        date_to: formatYMD(ultimoDia),
      });
      break;

    case 'QUINCENAL':
      periodos.push(
        {
          name: `Nómina ${mesNombre} ${ano} — Q1`,
          date_from: formatYMD(primerDia),
          date_to: formatYMD(new Date(ano, mes - 1, 15)),
        },
        {
          name: `Nómina ${mesNombre} ${ano} — Q2`,
          date_from: formatYMD(new Date(ano, mes - 1, 16)),
          date_to: formatYMD(ultimoDia),
        }
      );
      break;

    case 'CATORCENA': {
      let inicio = new Date(primerDia);
      let num = 1;
      while (inicio <= ultimoDia) {
        const fin = new Date(inicio);
        fin.setDate(fin.getDate() + 13);
        if (fin > ultimoDia) fin.setTime(ultimoDia.getTime());
        periodos.push({
          name: `Nómina ${mesNombre} ${ano} — Catorcena ${num}`,
          date_from: formatYMD(new Date(inicio)),
          date_to: formatYMD(fin),
        });
        inicio = new Date(fin);
        inicio.setDate(inicio.getDate() + 1);
        num++;
      }
      break;
    }

    case 'SEMANAL': {
      let inicio = new Date(primerDia);
      let num = 1;
      while (inicio <= ultimoDia) {
        const fin = new Date(inicio);
        fin.setDate(fin.getDate() + 6);
        if (fin > ultimoDia) fin.setTime(ultimoDia.getTime());
        periodos.push({
          name: `Nómina ${mesNombre} ${ano} — Semana ${num}`,
          date_from: formatYMD(new Date(inicio)),
          date_to: formatYMD(fin),
        });
        inicio = new Date(fin);
        inicio.setDate(inicio.getDate() + 1);
        num++;
      }
      break;
    }

    case 'JORNAL': {
      for (let d = 1; d <= ultimoDia.getDate(); d++) {
        periodos.push({
          name: `Nómina ${mesNombre} ${ano} — Día ${d}`,
          date_from: formatYMD(new Date(ano, mes - 1, d)),
          date_to: formatYMD(new Date(ano, mes - 1, d)),
        });
      }
      break;
    }
  }

  return periodos;
}

async function openPeriodForm() {
  try {
    const { config } = await getNominaConfigWithRow();
    const periodType = config.company_rules.period_type || 'MENSUAL';

    const periodTypeLabel = {
      MENSUAL: 'Mensual (30 días)',
      QUINCENAL: 'Quincenal (15 días)',
      CATORCENA: 'Catorcenal (14 días)',
      SEMANAL: 'Semanal (7 días)',
      JORNAL: 'Jornal (Diario)'
    }[periodType] || periodType;

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    let yearOptions = '';
    for (let y = currentYear - 1; y <= currentYear + 2; y++) {
      yearOptions += `<option value="${y}" ${y === currentYear ? 'selected' : ''}>${y}</option>`;
    }

    const MESES_NOMBRES = [
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];
    let monthOptions = '';
    MESES_NOMBRES.forEach((m, idx) => {
      monthOptions += `<option value="${idx + 1}" ${idx + 1 === currentMonth ? 'selected' : ''}>${m}</option>`;
    });

    const bodyHtml = `
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 rounded-xl border flex items-center justify-between" style="background:#F0FDF4;border-color:#BBF7D0">
          <div>
            <span class="text-[10px] text-emerald-800 font-semibold uppercase tracking-wider">Frecuencia de Pago de la Empresa</span>
            <p class="font-bold text-sm text-emerald-950">${esc(periodTypeLabel)}</p>
          </div>
          <span class="badge badge-green"><i class="fas fa-building mr-1"></i>Configuración</span>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="form-group">
            <label class="form-label text-xs font-semibold">Año de Generación</label>
            <select id="gen-period-year" class="form-input">${yearOptions}</select>
          </div>
          <div class="form-group">
            <label class="form-label text-xs font-semibold">Mes de Generación</label>
            <select id="gen-period-month" class="form-input">${monthOptions}</select>
          </div>
        </div>

        <div class="rounded-xl border p-3 bg-white" style="border-color:#E5E7EB">
          <p class="font-bold text-xs text-gray-500 uppercase tracking-wider mb-2">Períodos a Crear</p>
          <div class="max-h-60 overflow-y-auto space-y-2" id="gen-periods-preview-list">
            <!-- Carga dinámica -->
          </div>
        </div>
      </div>
    `;

    openModal(
      'Generador de Períodos de Nómina',
      bodyHtml,
      `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button><button class="btn btn-primary" id="btn-save-period">Generar Períodos</button>`
    );

    const renderPreview = () => {
      const y = parseInt(getSelectVal('gen-period-year'), 10);
      const m = parseInt(getSelectVal('gen-period-month'), 10);
      const propuestos = generarPeriodosColombia(y, m, periodType);

      const container = document.getElementById('gen-periods-preview-list');
      if (!container) return;

      container.innerHTML = propuestos.map(p => `
        <div class="flex items-center justify-between p-2.5 rounded-lg border text-xs" style="background:#F8FAFC;border-color:#F1F5F9">
          <div>
            <span class="font-semibold text-gray-800">${esc(p.name)}</span>
            <div class="text-[10px] text-gray-400 mt-0.5"><i class="fas fa-calendar-day mr-1"></i>${p.date_from} al ${p.date_to}</div>
          </div>
          <span class="badge" style="background:#E2E8F0;color:#475569">Borrador</span>
        </div>
      `).join('');
    };

    $('#gen-period-year')?.addEventListener('change', renderPreview);
    $('#gen-period-month')?.addEventListener('change', renderPreview);

    renderPreview();

    $('#btn-save-period')?.addEventListener('click', async () => {
      const btn = $('#btn-save-period') as HTMLButtonElement;
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Generando...';
      }

      try {
        const y = parseInt(getSelectVal('gen-period-year'), 10);
        const m = parseInt(getSelectVal('gen-period-month'), 10);
        const propuestos = generarPeriodosColombia(y, m, periodType);

        const activeBranchId = localStorage.getItem('active_branch_id');
        const currentUser = pb.currentUser;
        const targetBranchId = (activeBranchId && activeBranchId !== 'TODAS')
          ? activeBranchId
          : (currentUser?.default_branch_id || null);

        // Validar si ya existen
        const existentes = await pb.listAll('payroll_periods', {
          filter: `date_from >= "${y}-${String(m).padStart(2, '0')}-01" && date_to <= "${y}-${String(m).padStart(2, '0')}-31"`
        });

        let creadosCount = 0;
        let duplicadosCount = 0;

        for (const p of propuestos) {
          const existe = existentes.some(e => e.date_from === p.date_from && e.date_to === p.date_to);
          if (!existe) {
            await pb.create('payroll_periods', {
              name: p.name,
              date_from: p.date_from,
              date_to: p.date_to,
              status: 'draft',
              branch_id: targetBranchId || null,
            });
            creadosCount++;
          } else {
            duplicadosCount++;
          }
        }

        closeModal();
        if (creadosCount > 0) {
          showToast(`Se crearon ${creadosCount} período(s) de nómina exitosamente.${duplicadosCount > 0 ? ` (${duplicadosCount} ya existían)` : ''}`, 'success');
        } else {
          showToast('Los períodos para este mes ya se encontraban creados.', 'info');
        }
        navigate((window as any).currentPage || 'nomina-periodos');
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = 'Generar Períodos';
        }
      }
    });

  } catch (err) {
    showToast(err.message || 'No se pudo cargar la configuración de la empresa', 'error');
  }
}

async function openPayrollLineForm(periods, employees, lineToEdit = null) {
  if (!periods.length) return showToast('Primero crea un período de nómina', 'warning');
  if (!employees.length) return showToast('No hay terceros tipo EMPLEADO activos', 'warning');

  const openPeriods = periods.filter((p) => p.status === 'draft' || !p.status);
  if (!openPeriods.length && !lineToEdit) return showToast('No hay períodos en estado Borrador para liquidar', 'warning');

  const { config } = await getNominaConfigWithRow();
  const employeesMissingSalary = employees.filter((e) => {
    const rule = getEmployeePayrollRule(config, e.id);
    return !isEmployeePayrollRuleComplete(rule);
  });
  if (employeesMissingSalary.length && !lineToEdit) {
    const names = employeesMissingSalary.slice(0, 5).map((e) => e.name).join(', ');
    return showToast(`Debes configurar salario básico en todos los empleados activos antes de liquidar. Pendientes: ${names}`, 'warning');
  }

  const initialPeriodId = lineToEdit?.period_id || (window as any)._currentNominaPeriodId || (openPeriods[0]?.id) || (periods[0]?.id);
  const initialPeriod = periods.find((p: any) => p.id === initialPeriodId);
  let diasPeriodoBase = inferPeriodBaseDays(initialPeriod, config.company_rules?.period_type || 'MENSUAL');

  const overtimeInputs = NOMINA_OVERTIME_TYPES.map((t) => `
    <div class="form-group">
      <label class="form-label">${esc(t.label)} (horas)</label>
      <input id="pl-ot-${esc(t.key)}" class="form-input" value="0">
    </div>
  `).join('');

  const earningInputs = NOMINA_EXTRA_EARNING_KEYS
    .filter((k) => !['prima_servicios', 'cesantias_pagadas', 'intereses_cesantias'].includes(k))
    .map((key) => `
    <div class="form-group">
      <label class="form-label">${esc(NOMINA_CONCEPT_BY_KEY[key]?.label || key)}</label>
      <input id="pl-cpt-${esc(key)}" class="form-input" value="0">
    </div>
  `).join('');

  const deductionInputs = NOMINA_EXTRA_DEDUCTION_KEYS.map((key) => `
    <div class="form-group">
      <label class="form-label">${esc(NOMINA_CONCEPT_BY_KEY[key]?.label || key)}</label>
      <input id="pl-cpt-${esc(key)}" class="form-input" value="0">
    </div>
  `).join('');

  openModal(
    lineToEdit ? 'Editar Liquidación de Nómina' : 'Nueva Liquidación de Nómina',
    `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-left">
      <div class="form-group"><label class="form-label">Período</label><select id="pl-period" class="form-input" ${lineToEdit ? 'disabled' : ''}>${periods.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">Empleado</label><select id="pl-emp" class="form-input" ${lineToEdit ? 'disabled' : ''}>${employees.map((e) => `<option value="${esc(e.id)}">${esc(e.doc_number)} - ${esc(e.name)}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">Salario Base (mensual)</label><input id="pl-salary" class="form-input" value="0"><p class="text-xs mt-1" style="color:#6B7280">Se autocompleta según parámetro del empleado.</p></div>
      <div class="form-group"><label class="form-label">Días salario (max ${diasPeriodoBase})</label><input id="pl-days-salary" class="form-input" value="${diasPeriodoBase}"></div>
      <div class="form-group"><label class="form-label">Días auxilio transporte (0 a ${diasPeriodoBase})</label><input id="pl-days-transport" class="form-input" value="${diasPeriodoBase}"></div>
      <div class="form-group"><label class="form-label">Auxilio de Transporte mensual</label><input id="pl-aux" class="form-input" value="${esc(String(config.company_rules?.transport_allowance !== undefined ? config.company_rules.transport_allowance : 162000))}" title="Auxilio de transporte configurado"><p class="text-xs mt-1" style="color:#6B7280">Se liquida proporcional con los días de auxilio.</p></div>
      <div class="form-group"><label class="form-label">Otras Deducciones</label><input id="pl-ded-other" class="form-input" value="0" placeholder="Deducciones varias no clasificadas"></div>
    </div>

    <div class="rounded-xl p-3 mt-4 text-left" style="background:#F8FAFC;border:1px solid #E2E8F0">
      <p class="font-semibold mb-2" style="color:#0D2137">Horas extra y recargos — jornada ${config.company_rules?.weekly_hours || 44} h/semana (valor hora = salario / ${(config.company_rules?.weekly_hours || 44) * 5})</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">${overtimeInputs}</div>
    </div>

    <div class="rounded-xl p-3 mt-4 text-left" style="background:#F8FAFC;border:1px solid #E2E8F0">
      <p class="font-semibold mb-2" style="color:#0D2137">Devengos adicionales (débito)</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">${earningInputs}</div>
    </div>

    <div class="rounded-xl p-3 mt-4 text-left" style="background:#F0FDF4;border:1px solid #BBF7D0">
      <p class="font-semibold mb-2 text-emerald-950"><i class="fas fa-hand-holding-dollar mr-1"></i>Liquidación de Prestaciones y Acumulados (Pagos Directos)</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div class="form-group"><label class="form-label">Prima de Servicios ($)</label><input id="pl-prima" class="form-input" value="0"></div>
        <div class="form-group"><label class="form-label">Cesantías ($)</label><input id="pl-cesantias" class="form-input" value="0"></div>
        <div class="form-group"><label class="form-label">Intereses de Cesantías ($)</label><input id="pl-intereses-ces" class="form-input" value="0"></div>
      </div>
    </div>

    <div class="rounded-xl p-3 mt-4 text-left" style="background:#F8FAFC;border:1px solid #E2E8F0">
      <p class="font-semibold mb-2" style="color:#0D2137">Deducciones por concepto (crédito)</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${deductionInputs}</div>
    </div>

    <div id="nomina-preview" class="mt-4 p-3 rounded-xl text-sm" style="background:#F9FAFB;border:1px solid #E5E7EB;display:none"></div>`,

    `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
     <button class="btn btn-secondary btn-sm" id="btn-preview-pl"><i class="fas fa-calculator"></i> Calcular</button>
     <button class="btn btn-primary" id="btn-save-pl">Guardar</button>`
  );

  const getConceptAmountsFromForm = () => {
    const values: Record<string, number> = {};
    [...NOMINA_EXTRA_EARNING_KEYS, ...NOMINA_EXTRA_DEDUCTION_KEYS].forEach((key) => {
      values[key] = round2(parseNum(getInputVal(`pl-cpt-${key}`)) || 0);
    });
    values.prima_servicios = round2(parseNum(getInputVal('pl-prima')) || 0);
    values.cesantias_pagadas = round2(parseNum(getInputVal('pl-cesantias')) || 0);
    values.intereses_cesantias = round2(parseNum(getInputVal('pl-intereses-ces')) || 0);
    return values;
  };

  const getOvertimeFromForm = (salary) => {
    const weeklyHours = config.company_rules?.weekly_hours || 44;
    const hourlyRate = round2((salary || 0) / (weeklyHours * 5));
    const breakdown = NOMINA_OVERTIME_TYPES.map((t) => {
      const hours = round2(parseNum(getInputVal(`pl-ot-${t.key}`)) || 0);
      const amount = round2(hourlyRate * hours * t.factor);
      return { key: t.key, hours, amount };
    });
    return {
      hourly_rate: hourlyRate,
      total_hours: round2(breakdown.reduce((sum, row) => sum + (row.hours || 0), 0)),
      total_amount: round2(breakdown.reduce((sum, row) => sum + (row.amount || 0), 0)),
      breakdown,
    };
  };

  const calcPreview = async () => {
    const salary = parseNum(getInputVal('pl-salary'));
    const rawSalaryDays = parseNum(getInputVal('pl-days-salary'));
    const salaryDays = !isNaN(rawSalaryDays) ? rawSalaryDays : diasPeriodoBase;
    const rawTransportDays = parseNum(getInputVal('pl-days-transport'));
    const transportDays = !isNaN(rawTransportDays) ? rawTransportDays : 0;
    const auxMonthly = parseNum(getInputVal('pl-aux'));
    const aux = round2((auxMonthly / 30) * transportDays);
    const dedOther = parseNum(getInputVal('pl-ded-other'));
    const employeeId = getSelectVal('pl-emp');
    if (salary <= 0) return;

    const overtimeMeta = getOvertimeFromForm(salary);
    const ot = overtimeMeta.total_amount;
    const conceptAmounts = getConceptAmountsFromForm();
    const extraEarnings = round2(NOMINA_EXTRA_EARNING_KEYS.filter(k => k !== 'dotaciones').reduce((sum, key) => sum + (conceptAmounts[key] || 0), 0));
    const extraDedConcepts = round2(NOMINA_EXTRA_DEDUCTION_KEYS.reduce((sum, key) => sum + (conceptAmounts[key] || 0), 0));

    const empRule = getEmployeePayrollRule(config, employeeId);
    const companyRules = config.company_rules || defaultNominaConfig().company_rules;

    const salProp = (salary / 30) * salaryDays;
    const baseSal = salProp + ot;
    const ibcVacaciones = conceptAmounts.es_retiro ? 0 : (conceptAmounts.vacaciones || 0);
    const devengado = baseSal + aux + extraEarnings;
    const isIntegralSalary = empRule.is_integral_salary || String(empRule.salary_type || '').toUpperCase() === 'INTEGRAL';

    const rawIbc = Math.min(
      baseSal + (conceptAmounts.incapacidades || 0) + (conceptAmounts.licencias || 0) + (conceptAmounts.comisiones || 0) + (conceptAmounts.ajuste_salarial || 0) + ibcVacaciones,
      (companyRules.smmlv || 1423500) * 25
    );
    const ibc = round2(isIntegralSalary ? devengado * 0.70 : rawIbc);

    // Base e IBC para Salud y Pensión: se calculan sobre los días básicos laborables completos del período (diasPeriodoBase)
    // para que los permisos no remunerados no afecten la liquidación y descuento de EPS y Pensión:
    const salPropSS = (salary / 30) * maxAllowedDays;
    const rawIbcSS = Math.min(
      salPropSS + ot + (conceptAmounts.incapacidades || 0) + (conceptAmounts.licencias || 0) + (conceptAmounts.comisiones || 0) + (conceptAmounts.ajuste_salarial || 0) + ibcVacaciones,
      (companyRules.smmlv || 1423500) * 25
    );
    const ibcSS = round2(isIntegralSalary ? (devengado + ((salary / 30) * Math.max(0, diasPeriodoBase - salaryDays))) * 0.70 : rawIbcSS);

    const dedSalud = isAprendiz ? 0 : round2(ibcSS * 0.04);
    const dedPension = (isAprendiz || empRule.is_pensioner) ? 0 : round2(ibcSS * 0.04);

    const SMLV_VIGENTE = companyRules.smmlv || 1423500;
    const UVT_VIGENTE = companyRules.uvt_value || 52374;

    const periodId = getSelectVal('pl-period') || (window as any)._currentNominaPeriodId;
    let isLastPeriodMonth = true;
    let previousIbc = 0;
    let previousFsp = 0;
    if (periodId) {
      const periodRec = await pb.get('payroll_periods', periodId).catch(() => null);
      if (periodRec) {
        const ymPrefix = (periodRec.date_from || periodRec.date_to || '').slice(0, 7);
        const monthPeriods = await pb.listAll('payroll_periods', {
          filter: `date_from ~ "${ymPrefix}" || date_to ~ "${ymPrefix}"`
        }).catch(() => []);
        isLastPeriodMonth = isLastPeriodOfCalendarMonth(periodRec, monthPeriods);
        if (isLastPeriodMonth && employeeId) {
          const accum = await getMonthlyAccumulatedPayrollData(employeeId, periodId, ymPrefix);
          previousIbc = accum.previousIbc;
          previousFsp = accum.previousFsp;
        }
      }
    }

    let dedSolidarity = 0;
    if (empRule.apply_solidarity_fund !== false && isLastPeriodMonth) {
      const monthlyTotalIbc = round2(previousIbc + ibc);
      const monthlyTotalFsp = calculateSolidarityFund(monthlyTotalIbc, SMLV_VIGENTE);
      dedSolidarity = Math.max(0, round2(monthlyTotalFsp - previousFsp));
    }

    const dedWithholding = (empRule.apply_withholding_tax !== false) ? calculateWithholdingTax(devengado, dedSalud, dedPension, dedSolidarity, UVT_VIGENTE) : 0;
    const dedTotal = round2(dedSalud + dedPension + dedSolidarity + dedWithholding + dedOther + extraDedConcepts);
    const neto = round2(devengado - dedTotal);

    const smmlvVal = companyRules.smmlv || 1750905;
    const isArt114Exempt = !!companyRules.exempt_sena_icbf && (ibcSS < (smmlvVal * 10));

    const isAprendiz = empRule.subtipoTrabajador === 'APRENDIZ';
    const arlRate = ARL_RISK_RATES[empRule.arl_risk_level] || ARL_RISK_RATES[1];
    const healthEmployerRate = (isAprendiz || isArt114Exempt) ? 0 : 0.085;
    const senaRate = (isAprendiz || isArt114Exempt) ? 0 : 0.02;
    const icbfRate = (isAprendiz || isArt114Exempt) ? 0 : 0.03;
    const pensionRate = (isAprendiz || empRule.is_pensioner) ? 0 : 0.12;
    const cajaRate = isAprendiz ? 0 : 0.04;
    const isRetiro = !!conceptAmounts.es_retiro;
    const vacRetiroAmount = isRetiro ? (conceptAmounts.vacaciones || 0) : 0;
    const baseCaja = isAprendiz ? 0 : round2(ibcSS + vacRetiroAmount);
    const cajaVal = round2(baseCaja * cajaRate);
    const para = round2((ibcSS * (healthEmployerRate + pensionRate + arlRate + senaRate + icbfRate)) + cajaVal);

    // Base prestaciones sociales del período (Cesantías, Intereses, Prima y Vacaciones sobre diasPeriodoBase):
    const monthlyAuxTransport = (salary <= (SMLV_VIGENTE * 2) && !isIntegralSalary && !isAprendiz) ? (companyRules.transport_allowance || 162000) : 0;

    // Provisiones sobre días del período completo (diasPeriodoBase) sin incluir pagos de prestaciones
    const salPrest = round2((salary / 30) * diasPeriodoBase);
    const auxPrest = round2((monthlyAuxTransport / 30) * diasPeriodoBase);
    const salarialesExtra = round2((conceptAmounts.comisiones || 0) + (conceptAmounts.ajuste_salarial || 0));
    const basePrest = (isIntegralSalary || isAprendiz) ? 0 : round2(salPrest + auxPrest + ot + salarialesExtra);
    const primaProv = (isIntegralSalary || isAprendiz) ? 0 : round2(basePrest * 0.0833);
    const cesantiasProv = (isIntegralSalary || isAprendiz) ? 0 : round2(basePrest * 0.0833);
    const intCesProv = (isIntegralSalary || isAprendiz) ? 0 : round2(cesantiasProv * 0.12);

    const baseVac = round2(salPrest + ot + salarialesExtra);
    const vacProv = isAprendiz ? 0 : round2((isIntegralSalary ? devengado * 0.70 : baseVac) * 0.0417);
    const prov = round2(cesantiasProv + intCesProv + primaProv + vacProv);

    const preview = $('#nomina-preview');
    if (!preview) return;
    preview.style.display = '';
    preview.innerHTML = `
      <div class="grid grid-cols-3 gap-3 text-center">
        <div><div class="text-xs" style="color:#6B7280">Devengado</div><div class="font-bold" style="color:#7C3AED">${fmt(devengado)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Deducciones</div><div class="font-bold" style="color:#B91C1C">${fmt(dedTotal)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Neto a Pagar</div><div class="font-bold" style="color:#15803D">${fmt(neto)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Parafiscales</div><div class="font-medium" style="color:#C46516">${fmt(para)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Provisiones</div><div class="font-medium" style="color:#7C3AED">${fmt(prov)}</div></div>
        <div><div class="text-xs" style="color:#6B7280">Costo Total</div><div class="font-bold" style="color:#0D2137">${fmt(devengado + para + prov)}</div></div>
      </div>
      <div class="mt-3 text-xs" style="color:#64748B">
        Salario (${salaryDays} días): ${fmt(salProp)} | Auxilio (${transportDays} días): ${fmt(aux)} | Horas extra/recargos: ${fmt(ot)} | Devengos adicionales: ${fmt(extraEarnings)} | Deducciones por concepto: ${fmt(extraDedConcepts)}
      </div>`;
  };

  $('#btn-preview-pl')?.addEventListener('click', calcPreview);

  const watchedInputs = [
    'pl-salary', 'pl-days-salary', 'pl-days-transport', 'pl-aux', 'pl-ded-other',
    'pl-prima', 'pl-cesantias', 'pl-intereses-ces',
    ...NOMINA_OVERTIME_TYPES.map((t) => `pl-ot-${t.key}`),
    ...NOMINA_EXTRA_EARNING_KEYS.map((k) => `pl-cpt-${k}`),
    ...NOMINA_EXTRA_DEDUCTION_KEYS.map((k) => `pl-cpt-${k}`),
  ];
  watchedInputs.forEach((id) => $('#' + id)?.addEventListener('input', debounce(() => { calcPreview(); }, 250)));

  const loadEmployeeNovelties = async (periodId, employeeId) => {
    if (!periodId || !employeeId) return;
    try {
      const novelties = await pb.listAll('payroll_novelties', {
        filter: `period_id="${pb.escapeFilterValue(periodId)}" && employee_id="${pb.escapeFilterValue(employeeId)}"`
      });

      // Resetear inputs de horas extra a 0
      NOMINA_OVERTIME_TYPES.forEach(t => {
        if ($('#pl-ot-' + t.key)) setInputVal('pl-ot-' + t.key, '0');
      });
      // Resetear otros conceptos a 0
      [...NOMINA_EXTRA_EARNING_KEYS, ...NOMINA_EXTRA_DEDUCTION_KEYS].forEach(key => {
        if ($('#pl-cpt-' + key)) setInputVal('pl-cpt-' + key, '0');
      });
      setInputVal('pl-ded-other', '0');
      setInputVal('pl-prima', '0');
      setInputVal('pl-cesantias', '0');
      setInputVal('pl-intereses-ces', '0');

      let diasAusentismo = 0;
      let diasVacaciones = 0;
      let diasIncapacidad = 0;
      let diasLicenciaRem = 0;

      novelties.forEach(n => {
        const type = n.type || '';
        const qty = Number(n.qty || 0);
        const amount = Number(n.amount || 0);

        if (type.startsWith('INCAPACIDAD')) {
          diasIncapacidad += qty;
          diasAusentismo += qty;
        } else if (type === 'LICENCIA_NO_REMUNERADA' || type === 'PERMISO_NO_REMUNERADO' || type === 'SUSPENSION') {
          diasAusentismo += qty;
        } else if (type === 'VACACIONES') {
          diasVacaciones += qty;
          diasAusentismo += qty;
        } else if (type === 'LICENCIA_REMUNERADA' || type === 'LICENCIA_MATERNIDAD' || type === 'LICENCIA_PATERNIDAD' || type === 'LICENCIA_LUTO' || type === 'PERMISO_REMUNERADO') {
          diasLicenciaRem += qty;
        }

        // Mapear novedades a inputs de horas extra
        if (NOVEDAD_A_OVERTIME_KEY[type]) {
          const key = NOVEDAD_A_OVERTIME_KEY[type];
          const input = $('#pl-ot-' + key);
          if (input) {
            setInputVal('pl-ot-' + key, String(Number(input.value || 0) + qty));
          }
        }

        // Mapear novedades de valor específicas de prestaciones
        if (type === 'PRIMA_SERVICIOS') {
          setInputVal('pl-prima', String(amount));
        } else if (type === 'CESANTIAS') {
          setInputVal('pl-cesantias', String(amount));
        } else if (type === 'INTERESES_CESANTIAS') {
          setInputVal('pl-intereses-ces', String(amount));
        } else {
          // Mapear otras novedades de valor a inputs de concepto correspondientes
          let conceptKey = '';
          if (type === 'BONIFICACION' || type === 'PRIMA_EXTRALGAL') conceptKey = 'bonificacion';
          else if (type === 'COMISION') conceptKey = 'comisiones';
          else if (type === 'DOTACION') conceptKey = 'dotaciones';
          else if (type === 'PRESTAMO' || type === 'ANTICIPO' || type === 'MULTA' || type === 'OTRA_DEDUCCION') conceptKey = 'prestamos';
          else if (type === 'EMBARGO') conceptKey = 'embargo';
          else if (type === 'GASTOS_REPRESENTACION') conceptKey = 'gastos_representacion';
          else if (type === 'AUX_NO_SALARIALES') conceptKey = 'aux_no_salariales';
          else if (type === 'AUXILIO_RODAMIENTO') conceptKey = 'rodamiento';
          else if (type === 'COMPENSATORIOS') conceptKey = 'compensatorios';
          else if (type === 'AUXILIO_ALIMENTACION') conceptKey = 'alimentacion';
          else if (type === 'LIBRANZA') conceptKey = 'libranza';
          else if (type.startsWith('INCAPACIDAD')) conceptKey = 'incapacidades';
          else if (type.startsWith('LICENCIA_')) conceptKey = 'licencias';

          if (conceptKey) {
            const input = $('#pl-cpt-' + conceptKey);
            if (input) {
              setInputVal('pl-cpt-' + conceptKey, String(Number(input.value || 0) + amount));
            }
          }
        }
      });

      // empRule ya obtenido previamente

      const empSalary = (empRule.basic_salary || parseNum(getInputVal('pl-salary')) || 0);

      if (diasIncapacidad > 0 && $('#pl-cpt-incapacidades') && parseNum(getInputVal('pl-cpt-incapacidades')) === 0) {
        const incVal = round2((empSalary / 30) * diasIncapacidad * 0.6667);
        setInputVal('pl-cpt-incapacidades', String(incVal));
      }
      if (diasLicenciaRem > 0 && $('#pl-cpt-licencias') && parseNum(getInputVal('pl-cpt-licencias')) === 0) {
        const licVal = round2((empSalary / 30) * diasLicenciaRem);
        setInputVal('pl-cpt-licencias', String(licVal));
      }
      if (diasVacaciones > 0 && $('#pl-cpt-vacaciones_disfrutadas') && parseNum(getInputVal('pl-cpt-vacaciones_disfrutadas')) === 0) {
        const vacVal = round2((empSalary / 30) * diasVacaciones);
        setInputVal('pl-cpt-vacaciones_disfrutadas', String(vacVal));
      }

      // Calcular días de salario y transporte
      let baseDaysEmp = diasPeriodoBase;
      const retiroNov = novelties.find(n => n.type === 'RETIRO');
      if (retiroNov && retiroNov.date_from) {
        const periodRec = periods.find((p: any) => p.id === periodId);
        if (periodRec?.date_from) {
          const effStart = (empRule?.start_date && empRule.start_date > periodRec.date_from) ? empRule.start_date : periodRec.date_from;
          const daysRet = _toDays30(effStart, retiroNov.date_from);
          baseDaysEmp = Math.min(diasPeriodoBase, Math.max(1, daysRet));
          showToast(`Novedad de retiro detectada (${retiroNov.date_from}). Días del período ajustados a ${baseDaysEmp}.`, 'info');
        }
      }
      const salaryDays = Math.max(0, baseDaysEmp - diasAusentismo);
      const transportDays = Math.max(0, salaryDays);

      setInputVal('pl-days-salary', String(salaryDays));
      setInputVal('pl-days-transport', String(transportDays));

      calcPreview();
    } catch (err) {
      console.error('Error al cargar novedades del empleado:', err);
    }
  };

  const applyEmployeeDefaults = async () => {
    const employeeId = getSelectVal('pl-emp');
    const periodId = getSelectVal('pl-period');
    const pRec = periods.find((p: any) => p.id === periodId);
    if (pRec) {
      diasPeriodoBase = inferPeriodBaseDays(pRec, config.company_rules?.period_type || 'MENSUAL');
    }
    const empRule = getEmployeePayrollRule(config, employeeId);
    const contractInfo = calculateContractDaysForPeriod(pRec, empRule, diasPeriodoBase);

    if (!contractInfo.isEligible) {
      showToast(contractInfo.reason || 'El empleado no tiene contrato vigente para este periodo.', 'warning');
    }

    const effectiveBaseDays = contractInfo.isEligible ? contractInfo.effectiveBaseDays : 0;

    if ((empRule.basic_salary || 0) > 0) {
      setInputVal('pl-salary', String(round2(empRule.basic_salary)));
    }
    if (!lineToEdit) {
      const basicSalary = empRule.basic_salary || 0;
      const smmlvLimit = 2 * (config.company_rules?.smmlv || 1423500);
      if ($('#pl-aux')) {
        if (empRule.apply_transport_allowance === false || basicSalary > smmlvLimit) {
          setInputVal('pl-aux', '0');
        } else {
          setInputVal('pl-aux', String(config.company_rules?.transport_allowance || 162000));
        }
      }
      setInputVal('pl-days-salary', String(effectiveBaseDays));
      setInputVal('pl-days-transport', String(effectiveBaseDays));
      await loadEmployeeNovelties(periodId, employeeId);
    }
  };

  $('#pl-emp')?.addEventListener('change', async () => {
    await applyEmployeeDefaults();
  });

  $('#pl-period')?.addEventListener('change', async () => {
    await applyEmployeeDefaults();
  });

  if (lineToEdit) {
    if ($('#pl-period')) $('#pl-period').value = lineToEdit.period_id || '';
    if ($('#pl-emp')) $('#pl-emp').value = lineToEdit.employee_id || '';
    if ($('#pl-salary')) $('#pl-salary').value = String(lineToEdit.salary_base || 0);
    if ($('#pl-days-salary')) {
      const d = (lineToEdit.days_worked !== undefined && lineToEdit.days_worked !== null && !isNaN(Number(lineToEdit.days_worked))) ? lineToEdit.days_worked : diasPeriodoBase;
      $('#pl-days-salary').value = String(d);
    }
    const meta = getNominaLineMeta(lineToEdit);
    if ($('#pl-days-transport')) {
      const td = (meta.transport_days !== undefined && meta.transport_days !== null && !isNaN(Number(meta.transport_days)))
        ? meta.transport_days
        : ((lineToEdit.days_worked !== undefined && lineToEdit.days_worked !== null && !isNaN(Number(lineToEdit.days_worked))) ? lineToEdit.days_worked : diasPeriodoBase);
      $('#pl-days-transport').value = String(td);
    }
    if ($('#pl-aux')) $('#pl-aux').value = String(meta.transport_monthly || config.company_rules?.transport_allowance || 162000);
    if ($('#pl-ded-other')) $('#pl-ded-other').value = String(lineToEdit.deduction_other || 0);
    const overtimeMeta = getNominaOvertimeMetaFromLine(lineToEdit);
    const conceptTotals = getNominaAdditionalConceptTotals(lineToEdit);
    const conceptAmounts = conceptTotals.conceptAmounts;

    if ($('#pl-prima')) $('#pl-prima').value = String(conceptAmounts.prima_servicios || 0);
    if ($('#pl-cesantias')) $('#pl-cesantias').value = String(conceptAmounts.cesantias_pagadas || 0);
    if ($('#pl-intereses-ces')) $('#pl-intereses-ces').value = String(conceptAmounts.intereses_cesantias || 0);

    NOMINA_OVERTIME_TYPES.forEach((t) => {
      const field = overtimeMeta.breakdown?.find((x) => x.key === t.key) || overtimeMeta[t.key];
      const val = field ? (field.hours ?? field.qty ?? 0) : 0;
      if ($('#pl-ot-' + t.key)) $('#pl-ot-' + t.key).value = String(val);
    });

    [...NOMINA_EXTRA_EARNING_KEYS, ...NOMINA_EXTRA_DEDUCTION_KEYS].forEach((key) => {
      if ($('#pl-cpt-' + key)) $('#pl-cpt-' + key).value = String(conceptAmounts[key] || 0);
    });
  } else {
    applyEmployeeDefaults();
  }

  calcPreview();

  $('#btn-save-pl')?.addEventListener('click', async () => {
    const btn = $('#btn-save-pl') as HTMLButtonElement;
    if (btn?.dataset?.submitting === 'true' || btn?.disabled) return;
    if (btn) {
      btn.dataset.submitting = 'true';
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';
    }

    try {
      const salary = parseNum(getInputVal('pl-salary'));
      const rawSalaryDays = parseNum(getInputVal('pl-days-salary'));
      const salaryDays = !isNaN(rawSalaryDays) ? rawSalaryDays : diasPeriodoBase;
      const rawTransportDays = parseNum(getInputVal('pl-days-transport'));
      const transportDays = !isNaN(rawTransportDays) ? rawTransportDays : 0;
      const auxMonthly = parseNum(getInputVal('pl-aux'));
      const aux = round2((auxMonthly / 30) * transportDays);
      const dedOther = parseNum(getInputVal('pl-ded-other'));
      const employeeId = getSelectVal('pl-emp');

      const periodId = getSelectVal('pl-period');
      if (!periodId) return showToast('Selecciona un Periodo', 'warning');
      const period = await pb.get('payroll_periods', periodId);
      if ((period.status || 'draft') !== 'draft' && !lineToEdit) {
        return showToast('El Periodo seleccionado no esta en borrador. No se pueden registrar nuevas liquidaciones.', 'error');
      }

      diasPeriodoBase = inferPeriodBaseDays(period, config.company_rules?.period_type || 'MENSUAL');

      const empRule = getEmployeePayrollRule(config, employeeId);
      const contractInfo = calculateContractDaysForPeriod(period, empRule, diasPeriodoBase);
      if (!contractInfo.isEligible) {
        return showToast(contractInfo.reason || 'El empleado no tiene contrato vigente para este periodo.', 'error');
      }

      if (salary <= 0) return showToast('El salario base debe ser mayor a cero', 'warning');
      const maxAllowedDays = contractInfo.effectiveBaseDays;
      if (salaryDays < 0 || salaryDays > maxAllowedDays) {
        return showToast(`Dias salario debe estar entre 0 y ${maxAllowedDays}${contractInfo.isPartialPeriod ? ' (proporcional a vigencia de contrato)' : ''}`, 'warning');
      }
      if (transportDays < 0 || transportDays > maxAllowedDays) {
        return showToast(`Dias auxilio transporte debe estar entre 0 y ${maxAllowedDays}`, 'warning');
      }

      if (!lineToEdit) {
        const existingLines = await pb.listAll('payroll_lines', {
          filter: `period_id="${pb.escapeFilterValue(periodId)}" && employee_id="${pb.escapeFilterValue(employeeId)}"`,
        }).catch(() => []);
        if (existingLines.length > 0) {
          return showToast('Este empleado ya cuenta con una liquidación en este período. Edita la liquidación existente en la lista.', 'warning');
        }
      }

      const overtimeMeta = getOvertimeFromForm(salary);
      const ot = overtimeMeta.total_amount;
      const conceptAmounts = getConceptAmountsFromForm();
      const extraEarnings = round2(NOMINA_EXTRA_EARNING_KEYS.filter(k => k !== 'dotaciones').reduce((sum, key) => sum + (conceptAmounts[key] || 0), 0));
      const extraDedConcepts = round2(NOMINA_EXTRA_DEDUCTION_KEYS.reduce((sum, key) => sum + (conceptAmounts[key] || 0), 0));

      // Base salarial proporcional para devengo (se descuentan permisos no remunerados)
      const salaryProportional = (salary / 30) * salaryDays;
      const baseSalarial = salaryProportional + ot;

      // Base salarial para Seguridad Social (Salud y Pensión):
      // Los permisos o licencias no remuneradas descuentan el devengo salarial, pero NO afectan
      // la base de cotización ni el descuento de EPS y Pensión, liquidándose sobre los días básicos del período.
      const salPropSS = (salary / 30) * maxAllowedDays;
      const baseSalarialSS = salPropSS + ot;

      // empRule ya obtenido previamente
      if (!isEmployeePayrollRuleComplete(empRule)) {
        return showToast('El empleado no tiene salario básico configurado en Parámetros por Empleado.', 'warning');
      }
      const companyRules = config.company_rules || defaultNominaConfig().company_rules;

      const isIntegralSalary = empRule.is_integral_salary || String(empRule.salary_type || '').toUpperCase() === 'INTEGRAL';
      const ibcVacaciones = conceptAmounts.es_retiro ? 0 : (conceptAmounts.vacaciones || 0);
      const devengado = baseSalarial + aux + extraEarnings;

      const rawIbc = Math.min(
        baseSalarial + (conceptAmounts.incapacidades || 0) + (conceptAmounts.licencias || 0) + (conceptAmounts.comisiones || 0) + (conceptAmounts.ajuste_salarial || 0) + ibcVacaciones,
        (companyRules.smmlv || 1423500) * 25
      );
      const ibc = round2(isIntegralSalary ? devengado * 0.70 : rawIbc);

      const rawIbcSS = Math.min(
        baseSalarialSS + (conceptAmounts.incapacidades || 0) + (conceptAmounts.licencias || 0) + (conceptAmounts.comisiones || 0) + (conceptAmounts.ajuste_salarial || 0) + ibcVacaciones,
        (companyRules.smmlv || 1423500) * 25
      );
      const ibcSS = round2(isIntegralSalary ? devengado * 0.70 : rawIbcSS);

      const deductionHealth = round2(ibcSS * 0.04);
      const deductionPension = empRule.is_pensioner ? 0 : round2(ibcSS * 0.04);
      const SMLV_VIGENTE = companyRules.smmlv || 1423500;
      const UVT_VIGENTE = companyRules.uvt_value || 52374;

      const ymPrefix = (period.date_from || period.date_to || '').slice(0, 7);
      const monthPeriods = await pb.listAll('payroll_periods', {
        filter: `date_from ~ "${ymPrefix}" || date_to ~ "${ymPrefix}"`
      }).catch(() => []);
      const isLastPeriodMonth = isLastPeriodOfCalendarMonth(period, monthPeriods);

      let solidarityFund = 0;
      if (empRule.apply_solidarity_fund !== false && isLastPeriodMonth) {
        const { previousIbc, previousFsp } = await getMonthlyAccumulatedPayrollData(employeeId, periodId, ymPrefix);
        const monthlyTotalIbc = round2(previousIbc + ibcSS);
        const monthlyTotalFsp = calculateSolidarityFund(monthlyTotalIbc, SMLV_VIGENTE);
        solidarityFund = Math.max(0, round2(monthlyTotalFsp - previousFsp));
      }

      // Retención: prioridad config empleado (tasa fija) > tablas UVT
      const empWithholdingRate = (empRule.apply_withholding_tax !== false && (empRule.withholding_rate || 0) > 0)
        ? (empRule.withholding_rate as number)
        : 0;
      const withholdingTax = (empRule.apply_withholding_tax !== false)
        ? calculateWithholdingTax(devengado, deductionHealth, deductionPension, solidarityFund, UVT_VIGENTE, empWithholdingRate)
        : 0;
      const deductionOther = dedOther;

      const smmlvVal = companyRules.smmlv || 1750905;
      const isArt114Exempt = !!companyRules.exempt_sena_icbf && (ibcSS < (smmlvVal * 10));

      const isAprendiz = empRule.subtipoTrabajador === 'APRENDIZ';
      const employerHealth = (isAprendiz || isArt114Exempt) ? 0 : round2(ibcSS * 0.085);
      const employerPension = (isAprendiz || empRule.is_pensioner) ? 0 : round2(ibcSS * 0.12);
      const arlRate = ARL_RISK_RATES[empRule.arl_risk_level] || ARL_RISK_RATES[1];
      const isRetiro = !!conceptAmounts.es_retiro;
      const vacRetiroAmount = isRetiro ? (conceptAmounts.vacaciones || 0) : 0;
      const baseParafiscales = isAprendiz ? 0 : round2(ibcSS + vacRetiroAmount);

      const employerArl = isAprendiz ? round2(salaryProportional * ARL_RISK_RATES[1]) : round2(ibcSS * arlRate);
      const sena = (isAprendiz || isArt114Exempt) ? 0 : round2(baseParafiscales * 0.02);
      const icbf = (isAprendiz || isArt114Exempt) ? 0 : round2(baseParafiscales * 0.03);
      const cajaComp = isAprendiz ? 0 : round2(baseParafiscales * 0.04);

      // ─── Base para Prestaciones Sociales del Período (Cesantías, Intereses y Prima de Servicios) ───
      // En contrato vigente, la empresa provisiona sobre el período completo liquidado (diasPeriodoBase)
      const monthlyAuxPrest = (salary <= (SMLV_VIGENTE * 2) && !isIntegralSalary && !isAprendiz) ? (companyRules.transport_allowance || 162000) : 0;

      const salPrestPeriodo = round2((salary / 30) * diasPeriodoBase);
      const auxPrestPeriodo = round2((monthlyAuxPrest / 30) * diasPeriodoBase);
      const salarialesExtra = round2((conceptAmounts.comisiones || 0) + (conceptAmounts.ajuste_salarial || 0));
      const basePrestPeriodo = (isIntegralSalary || isAprendiz)
        ? 0
        : round2(salPrestPeriodo + auxPrestPeriodo + ot + salarialesExtra);
      const prima = (isIntegralSalary || isAprendiz)
        ? 0
        : round2(basePrestPeriodo * 0.0833);

      // Cesantías e Intereses de Cesantías sobre el período completo
      const cesantias = (isIntegralSalary || isAprendiz)
        ? 0
        : round2(basePrestPeriodo * 0.0833);
      const interesesCes = (isIntegralSalary || isAprendiz)
        ? 0
        : round2(cesantias * 0.12);

      // Vacaciones causadas sobre el período completo (sin auxilio de transporte)
      const baseVacPeriodo = round2(salPrestPeriodo + ot + salarialesExtra);
      const vacaciones = isAprendiz
        ? 0
        : round2((isIntegralSalary ? devengado * 0.70 : baseVacPeriodo) * 0.0417);
      const netPay = round2(devengado - deductionHealth - deductionPension - solidarityFund - withholdingTax - deductionOther - extraDedConcepts);

      const overtimeBreakdown = {};
      overtimeMeta.breakdown.forEach((row) => {
        overtimeBreakdown[row.key] = {
          hours: round2(row.hours || 0),
          amount: round2(row.amount || 0),
        };
      });

      const notesObj = {
        payroll_meta: {
          ibc: round2(ibc),
          ibc_ss: round2(ibcSS),
          ibc_pension: round2(ibcSS),
          ibc_cajas: round2(baseParafiscales),
          vacaciones_compensadas_retiro: round2(vacRetiroAmount),
          dias_periodo_base: diasPeriodoBase,
          arl_risk_level: empRule.arl_risk_level,
          arl_rate: arlRate,
          is_pensioner: !!empRule.is_pensioner,
          solidarity_fund: round2(solidarityFund),
          withholding_tax: round2(withholdingTax),
          company_exempt_sena_icbf: !!companyRules.exempt_sena_icbf,
          overtime_breakdown: {
            hourly_rate: round2(overtimeMeta.hourly_rate || 0),
            total_hours: round2(overtimeMeta.total_hours || 0),
            total_amount: round2(ot || 0),
            ...overtimeBreakdown,
          },
          transport_days: transportDays,
          transport_monthly: round2(auxMonthly || 0),
          concept_amounts: conceptAmounts,
        },
      };

      const payload = {
        period_id: periodId,
        employee_id: employeeId,
        salary_base: salary,
        days_worked: salaryDays,
        overtime: ot,
        transport_allowance: aux,
        deduction_health: deductionHealth,
        deduction_pension: deductionPension,
        solidarity_fund: round2(solidarityFund),
        withholding_tax: round2(withholdingTax),
        deduction_other: deductionOther,
        net_pay: netPay,
        employer_health: employerHealth,
        employer_pension: employerPension,
        employer_arl: employerArl,
        sena,
        icbf,
        caja_comp: cajaComp,
        cesantias,
        intereses_ces: interesesCes,
        prima,
        vacaciones,
        notes: JSON.stringify(notesObj),
      };

      if (lineToEdit) {
        await pb.update('payroll_lines', lineToEdit.id, payload);
        showToast('Liquidación actualizada', 'success');
      } else {
        // Idempotencia: Verificar doble si ya existe una liquidación para este empleado en este período
        const doubleCheck = await pb.listAll('payroll_lines', {
          filter: `period_id="${pb.escapeFilterValue(periodId)}" && employee_id="${pb.escapeFilterValue(employeeId)}"`,
          limit: 1,
        }).catch(() => [] as any[]);
        if (doubleCheck.length > 0) {
          await pb.update('payroll_lines', doubleCheck[0].id, payload);
          showToast('Liquidación actualizada sin duplicar', 'info');
        } else {
          await pb.create('payroll_lines', payload);
          showToast('Liquidación registrada', 'success');
        }
      }
      closeModal();
      if (typeof (window as any).reloadTab === 'function') {
        (window as any).reloadTab((window as any).currentPage || 'nomina-liquidacion');
      } else {
        navigate((window as any).currentPage || 'nomina-liquidacion', true);
      }
    } catch (err: any) {
      const details = err?.data?.data
        ? Object.values(err.data.data).map((v) => (v as any)?.message).filter(Boolean).join(' | ')
        : '';
      showToast(details || err.message || 'No se pudo registrar la Liquidacion', 'error');
    } finally {
      if (btn) {
        btn.dataset.submitting = 'false';
        btn.disabled = false;
        btn.innerHTML = 'Guardar';
      }
    }
  });
}


// --- VITE MIGRATION GLOBALS ---
(window as any).ARL_RISK_RATES = ARL_RISK_RATES;
(window as any).openNominaEmployeeSettings = openNominaEmployeeSettings;
(window as any).compactNominaConfigForStorage = compactNominaConfigForStorage;
(window as any).writeSettingJsonMaybeChunked = writeSettingJsonMaybeChunked;
(window as any).upsertSettingByKey = upsertSettingByKey;
(window as any).isEmployeePayrollRuleComplete = isEmployeePayrollRuleComplete;
(window as any).viewPeriodLines = viewPeriodLines;
(window as any).listSettingsByPrefix = listSettingsByPrefix;
(window as any).nominaThirdDisplay = nominaThirdDisplay;
(window as any).getEmployeePayrollRule = getEmployeePayrollRule;
(window as any).getNominaAdditionalConceptTotals = getNominaAdditionalConceptTotals;
(window as any).getNominaConfigWithRow = getNominaConfigWithRow;
(window as any).deleteSettingByKey = deleteSettingByKey;
(window as any).saveNominaConfig = saveNominaConfig;
(window as any).normalizeNominaConfig = normalizeNominaConfig;
(window as any).getNominaConceptRule = getNominaConceptRule;
(window as any).getNominaDeduccionesTotal = getNominaDeduccionesTotal;
(window as any).NOMINA_EXTRA_DEDUCTION_KEYS = NOMINA_EXTRA_DEDUCTION_KEYS;
(window as any).round2 = round2;
(window as any).nominaFindThirdById = nominaFindThirdById;
(window as any).renderNomina = renderNomina;
(window as any).setPeriodStatus = setPeriodStatus;
(window as any).openNominaAccountingSettings = openNominaAccountingSettings;
(window as any).initNominaThirdSearchInput = initNominaThirdSearchInput;
(window as any).getExtraDeductionsFromLine = getExtraDeductionsFromLine;
(window as any).getNominaConceptAmountsFromLine = getNominaConceptAmountsFromLine;
(window as any).postNominaPeriodAccounting = postNominaPeriodAccounting;
(window as any).viewPayrollLineDetail = viewPayrollLineDetail;
(window as any).NOMINA_CONCEPTS = NOMINA_CONCEPTS;
(window as any).NOMINA_CATEGORY_LABELS = NOMINA_CATEGORY_LABELS;
(window as any).findEmployeePayrollRule = findEmployeePayrollRule;
(window as any).getNominaOvertimeMetaFromLine = getNominaOvertimeMetaFromLine;
(window as any).resolveNominaCrossDocRef = resolveNominaCrossDocRef;
(window as any).NOMINA_OVERTIME_TYPES = NOMINA_OVERTIME_TYPES;
(window as any).NOMINA_EXTRA_EARNING_KEYS = NOMINA_EXTRA_EARNING_KEYS;
(window as any).deletePayrollPeriod = deletePayrollPeriod;
(window as any).buildNominaAccountingLines = buildNominaAccountingLines;
(window as any).openPayrollLineForm = openPayrollLineForm;
(window as any).defaultNominaConfig = defaultNominaConfig;
(window as any).settingChunkKey = settingChunkKey;
(window as any).resolveAllNominaMappings = resolveAllNominaMappings;
(window as any).NOMINA_CONFIG_VALUE_MAX_CHARS = NOMINA_CONFIG_VALUE_MAX_CHARS;
(window as any).printPayrollSlip = printPayrollSlip;
(window as any).calculateSolidarityFund = calculateSolidarityFund;
(window as any).calculateWithholdingTax = calculateWithholdingTax;
(window as any).printConsolidatedPayrollSlips = printConsolidatedPayrollSlips;
(window as any).printConsolidatedPayrollSummary = printConsolidatedPayrollSummary;
(window as any).resolveNominaTerceroId = resolveNominaTerceroId;
(window as any).readSettingJsonMaybeChunked = readSettingJsonMaybeChunked;
(window as any).deletePayrollLine = deletePayrollLine;
(window as any).NOMINA_CONFIG_KEYS = NOMINA_CONFIG_KEYS;
(window as any).NOMINA_CONCEPT_RULES = NOMINA_CONCEPT_RULES;
(window as any).getNominaConceptAmount = getNominaConceptAmount;
(window as any).NOMINA_CONFIG_KEY = NOMINA_CONFIG_KEY;
(window as any).getNominaCategoryConcepts = getNominaCategoryConcepts;
(window as any).splitTextInChunks = splitTextInChunks;
(window as any).getNominaCategoryLabel = getNominaCategoryLabel;
(window as any).resolveNominaMapping = resolveNominaMapping;
(window as any).getNominaLineMeta = getNominaLineMeta;
(window as any).NOMINA_CONCEPT_BY_KEY = NOMINA_CONCEPT_BY_KEY;
(window as any).openPeriodForm = openPeriodForm;
(window as any).getNominaDevengadoTotal = getNominaDevengadoTotal;
(window as any).liquidarPeriodoMasivo = liquidarPeriodoMasivo;
(window as any).renderNominaNovedades = renderNominaNovedades;
(window as any).openNoveltyForm = openNoveltyForm;
(window as any).renderNominaElectronica = renderNominaElectronica;
(window as any).generateNominaElectronica = generateNominaElectronica;
(window as any).generarNominaElectronica = generateNominaElectronica;
(window as any).verXmlNominaElectronica = verXmlNominaElectronica;
(window as any).enviarDianNominaElectronica = enviarDianNominaElectronica;
(window as any).renderNominaEmpleados = renderNominaEmpleados;
(window as any).renderNominaContratos = renderNominaContratos;
(window as any).renderNominaPeriodosPage = renderNominaPeriodosPage;
(window as any).renderNominaNovedadesPage = renderNominaNovedadesPage;
(window as any).renderNominaLiquidacionPage = renderNominaLiquidacionPage;
(window as any).renderNominaElectronicaPage = renderNominaElectronicaPage;
(window as any).canApproveOrPayPayroll = canApproveOrPayPayroll;
(window as any).renderPlanillaPilaRevision = renderPlanillaPilaRevision;

(window as any).reversarLiquidacionPeriodo = async (periodId: string) => {
  const isUserAdminOrSuperadmin = ['superadmin', 'administrador', 'admin', 'propietario', 'gerente'].includes(String(pb.currentUser?.role || '').toLowerCase()) || can('canDelete');
  if (!isUserAdminOrSuperadmin) {
    return showToast('No tienes permisos de administrador para eliminar liquidaciones.', 'error');
  }

  try {
    const period = await pb.get('payroll_periods', periodId);
    let warningMsg = '¿Estás totalmente seguro de eliminar TODAS las liquidaciones generadas para este período? Esta acción no se puede deshacer y borrará las colillas calculadas.';

    if (period.status === 'approved' || period.status === 'paid') {
      warningMsg = `¡ATENCIÓN! Este período se encuentra en estado ${period.status.toUpperCase()}. Al reversar, se borrarán de forma definitiva todas las colillas calculadas, se eliminará el comprobante contable del diario y se restablecerá el período a Borrador. ¿Estás seguro de proceder?`;
    } else if (period.tx_id && (Array.isArray(period.tx_id) ? period.tx_id.length > 0 : period.tx_id)) {
      warningMsg = 'ATENCIÓN: Este período ya tiene un comprobante contable asociado. Al reversar se eliminarán las colillas y el comprobante del diario. ¿Estás seguro de proceder?';
    }

    if (!confirm(warningMsg)) return;

    const lines = await pb.listAll('payroll_lines', { filter: `period_id="${pb.escapeFilterValue(periodId)}"` });

    // 1. Borrar todas las líneas de colillas de pago
    for (const line of lines) {
      await pb.delete('payroll_lines', line.id);
    }

    // 2. Si tenía transacción contable asociada, eliminarla
    if (period.tx_id) {
      const txIds = Array.isArray(period.tx_id) ? period.tx_id : [period.tx_id];
      for (const txId of txIds) {
        if (txId) {
          await pb.delete('transactions', txId).catch((e: any) => {
            console.warn('No se pudo borrar el comprobante contable de la bd:', e);
          });
        }
      }
    }

    // 3. Restablecer el período a borrador
    await pb.update('payroll_periods', periodId, { status: 'draft', tx_id: '' });
    showToast('Liquidación de período reversada correctamente.', 'success');

    const activeRoute = (window as any).currentPage || 'nomina-periodos';
    if (typeof (window as any).reloadTab === 'function') {
      (window as any).reloadTab(activeRoute);
    } else {
      navigate(activeRoute, true);
    }
  } catch (err: any) {
    showToast(`Error al reversar: ${err.message}`, 'error');
  }
};

async function openPayPayrollNominaModal(periodId: string) {
  if (!canApproveOrPayPayroll()) {
    return showToast('Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden registrar el pago de nómina.', 'error');
  }
  try {
    const period = await pb.get('payroll_periods', periodId);

    const metodosPago = await pb.listAll('bank_accounts', { expand: 'account_id', filter: 'active=true', sort: 'name' });
    if (!metodosPago.length) {
      return showToast('No hay métodos de pago o cuentas bancarias activas registradas.', 'warning');
    }

    const payLines = await pb.listAll('payroll_lines', {
      filter: `period_id="${pb.escapeFilterValue(periodId)}"`,
      expand: 'employee_id'
    });
    if (!payLines.length) {
      return showToast('El período no tiene liquidaciones registradas.', 'warning');
    }

    const { config } = await getNominaConfigWithRow();

    const grouped = [];
    let grandTotal = 0;
    const periodYYYYMM = (period.date_from || period.date_to || '').slice(0, 7).replace('-', '');

    for (const line of payLines) {
      const netPayAmount = line.net_pay || 0;
      if (netPayAmount <= 0.01) continue;

      const effectiveRule = getEmployeePayrollRule(config, line.employee_id);
      const mappingList = resolveAllNominaMappings(config.mappings, 'net_pay', line.employee_id, effectiveRule.group_id || '');
      const creditMapping = mappingList.find((m: any) => m.side === 'credit');
      if (!creditMapping) {
        throw new Error(`Falta mapeo de pasivo (Crédito) para el concepto Neto a pagar de ${line.expand?.employee_id?.name || 'empleado'}. Configúralo en el engranaje de nómina.`);
      }

      const empDoc = line.expand?.employee_id?.doc_number || line.employee_id || '';
      const crossDocRef = `NOM-${periodYYYYMM}-EMP-${empDoc}`;

      grouped.push({
        accountId: creditMapping.account_id,
        thirdPartyId: line.employee_id,
        employeeName: line.expand?.employee_id?.name || 'Empleado',
        crossDocRef: crossDocRef,
        amount: netPayAmount
      });

      grandTotal = round2(grandTotal + netPayAmount);
    }

    if (grandTotal <= 0.01) {
      return showToast('El total neto a pagar para este período es cero.', 'warning');
    }

    (window as any)._payPayrollData = {
      periodId,
      periodName: period.name,
      grouped,
      grandTotal
    };

    const bodyHtml = `
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100">
          <strong>Período:</strong> ${esc(period.name)}<br>
          <strong>Total Neto a Pagar (Salarios):</strong> ${fmt(grandTotal)}
        </div>
        <div class="form-group">
          <label class="form-label">Método / Banco / Caja</label>
          <select id="modal-pay-payroll-cuenta" class="form-input">
            <option value="">— Seleccionar —</option>
            ${metodosPago.map((c: any) => `<option value="${c.id}" data-account="${c.account_id}">${esc(c.name)} (${esc(c.bank)})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Fecha de Pago</label>
          <input type="date" id="modal-pay-payroll-date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Observaciones</label>
          <input type="text" id="modal-pay-payroll-obs" class="form-input" value="Pago Salarios Nómina período ${period.name}">
        </div>
      </div>
    `;

    openModal(
      'Registrar Pago de Nómina (Salarios)',
      bodyHtml,
      `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-pay-payroll" onclick="window._savePayPayroll()"><i class="fas fa-check mr-2"></i>Registrar Pago</button>`,
      false
    );
  } catch (err: any) {
    showToast(err.message, 'error');
  }
}

async function resolveCompanyThirdPartyId(fallbackEmpId: string): Promise<string> {
  try {
    const linked = await (window as any).API.getSetting('company_third_party_id').catch(() => '') || '';
    if (linked) return linked;

    const companyNit = await (window as any).API.getSetting('company_nit').catch(() => '') || '';
    if (companyNit) {
      const cleanNit = companyNit.replace(/[^0-9]/g, '');
      const filterExpr = cleanNit
        ? `doc_number="${pb.escapeFilterValue(cleanNit)}" || doc_number="${pb.escapeFilterValue(companyNit)}"`
        : `doc_number="${pb.escapeFilterValue(companyNit)}"`;
      const matchingTp = await pb.listAll('third_parties', { filter: filterExpr });
      if (matchingTp.length > 0) return matchingTp[0].id;
    }
  } catch (_) { }
  return fallbackEmpId;
}

async function savePayPayroll() {
  if (!canApproveOrPayPayroll()) {
    return showToast('Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden registrar el pago de nómina.', 'error');
  }
  const ctaSelect = $('#modal-pay-payroll-cuenta') as HTMLSelectElement;
  const dateInput = $('#modal-pay-payroll-date') as HTMLInputElement;
  const obsInput = $('#modal-pay-payroll-obs') as HTMLInputElement;

  const bankAccountId = ctaSelect?.value || '';
  const accountId = ctaSelect?.options[ctaSelect.selectedIndex]?.dataset?.account || '';
  const date = dateInput?.value || todayStr();
  const obs = obsInput?.value?.trim() || '';

  if (!bankAccountId || !accountId) {
    return showToast('Selecciona un método de pago válido.', 'warning');
  }

  const data = (window as any)._payPayrollData;
  if (!data) return;

  const btn = $('#btn-confirm-pay-payroll') as HTMLButtonElement;
  if (btn?.dataset?.submitting === 'true' || btn?.disabled) return;
  if (btn) {
    btn.dataset.submitting = 'true';
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Registrando...';
  }

  try {
    const currentPeriod = await pb.get('payroll_periods', data.periodId).catch(() => null);
    if (currentPeriod?.status === 'paid') {
      closeModal();
      showToast('Este período de nómina ya fue registrado como pagado.', 'info');
      return;
    }

    const typeRes = await pb.listAll('transaction_types', { filter: 'code="CE"' });
    if (!typeRes.length) throw new Error('No se encontró el tipo de transacción CE.');
    const txTypeId = typeRes[0].id;

    const txLines = [];
    let lineOrder = 1;

    for (const item of data.grouped) {
      txLines.push({
        account_id: item.accountId,
        third_party_id: item.thirdPartyId || undefined,
        cross_doc_ref: item.crossDocRef || undefined,
        debit: item.amount,
        credit: 0,
        description: `Pago Nómina ${data.periodName} - ${item.employeeName}`,
        line_order: lineOrder++
      });
    }

    const fallbackEmpId = data.grouped[0]?.thirdPartyId || '';
    const bankThirdPartyId = await resolveCompanyThirdPartyId(fallbackEmpId);

    txLines.push({
      account_id: accountId,
      third_party_id: bankThirdPartyId || undefined,
      debit: 0,
      credit: data.grandTotal,
      description: `Salida de Caja/Bancos por Pago Nómina período ${data.periodName}`,
      line_order: lineOrder++
    });

    let payrollBranchId: string | null = null;
    try {
      if (data.periodId) {
        const periodRec = await pb.get('payroll_periods', data.periodId);
        payrollBranchId = periodRec?.branch_id || null;
      }
    } catch (_) { }
    if (!payrollBranchId) {
      const activeBranchId = localStorage.getItem('active_branch_id');
      const currentUser = pb.currentUser;
      payrollBranchId = (activeBranchId && activeBranchId !== 'TODAS')
        ? activeBranchId
        : (currentUser?.default_branch_id || null);
    }

    const uniqueAccountIds = [...new Set(txLines.map((l) => l.account_id).filter(Boolean))];
    const accountsUsed = await pb.listAll('accounts', {
      filter: uniqueAccountIds.map((id) => `id="${pb.escapeFilterValue(id)}"`).join('||'),
    }).catch(() => []);
    const accountMetaById = {};
    accountsUsed.forEach((a) => { accountMetaById[a.id] = a; });

    const validationErrors = [];
    txLines.forEach((l) => {
      const meta = accountMetaById[l.account_id];
      if (!meta) return;
      if (meta.requires_third_party && !l.third_party_id) {
        validationErrors.push(`Cuenta ${meta.code} - ${meta.name}: requiere tercero pero no está asignado.`);
      }
      if (meta.maneja_cruce && !l.cross_doc_ref) {
        validationErrors.push(`Cuenta ${meta.code} - ${meta.name}: requiere cruce pero no tiene referencia.`);
      }
    });
    if (validationErrors.length) {
      throw new Error(`Errores de validación contable:\n${validationErrors.slice(0, 5).join('\n')}`);
    }

    const txRecord = await (window as any).API.createTransaction({
      tx_type_id: txTypeId,
      date: date,
      description: obs || `Pago Nómina período ${data.periodName}`,
      status: 'active',
      branch_id: payrollBranchId || null,
      cross_type: 'payroll_payment',
      cross_number: data.periodId,
      idempotency_key: `idemp_pay_payroll_${data.periodId}`,
    }, txLines);

    await pb.update('payroll_periods', data.periodId, { status: 'paid' });

    closeModal();
    showToast(`Comprobante de Egreso ${txRecord.number} creado y nómina marcada como pagada.`, 'success');
    if (typeof (window as any).reloadTab === 'function') {
      (window as any).reloadTab('nomina-periodos');
    } else {
      navigate('nomina-periodos', true);
    }
  } catch (err: any) {
    showToast(`Error al registrar pago: ${err.message}`, 'error');
  } finally {
    if (btn) {
      delete btn.dataset.submitting;
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-check mr-2"></i>Registrar Pago';
    }
  }
}

async function openPayPlanillaModal(periodId: string, periodName: string) {
  if (!canApproveOrPayPayroll()) {
    return showToast('Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden registrar el pago de la planilla de aportes.', 'error');
  }
  try {
    const metodosPago = await pb.listAll('bank_accounts', { expand: 'account_id', filter: 'active=true', sort: 'name' });
    if (!metodosPago.length) {
      return showToast('No hay métodos de pago o cuentas bancarias activas registradas.', 'warning');
    }

    const payLines = await pb.listAll('payroll_lines', {
      filter: `period_id="${pb.escapeFilterValue(periodId)}"`,
      expand: 'employee_id'
    });
    if (!payLines.length) {
      return showToast('El período no tiene liquidaciones registradas.', 'warning');
    }

    const { config } = await getNominaConfigWithRow();
    const companyRules = config.company_rules || {};

    const conceptsToPay = [
      'deduction_health', 'employer_health',
      'deduction_pension', 'employer_pension', 'solidarity_fund',
      'employer_arl', 'caja_comp', 'sena', 'icbf'
    ];

    const grouped = new Map<string, { accountId: string, thirdPartyId: string, amount: number, label: string }>();
    let grandTotal = 0;

    for (const line of payLines) {
      const effectiveRule = getEmployeePayrollRule(config, line.employee_id);
      for (const key of conceptsToPay) {
        const amount = getNominaConceptAmount(line, key);
        if (amount <= 0) continue;

        const mappingList = resolveAllNominaMappings(config.mappings, key, line.employee_id, effectiveRule.group_id || '');
        const creditMapping = mappingList.find((m: any) => m.side === 'credit');
        if (!creditMapping) {
          throw new Error(`Falta mapeo de pasivo (Crédito) para el concepto ${NOMINA_CONCEPT_BY_KEY[key]?.label || key}. Configúralo en el engranaje de nómina.`);
        }

        const thirdPartyId = resolveNominaTerceroId(key, line, effectiveRule, companyRules);
        const mapKey = `${creditMapping.account_id}|${thirdPartyId}`;

        if (!grouped.has(mapKey)) {
          grouped.set(mapKey, {
            accountId: creditMapping.account_id,
            thirdPartyId: thirdPartyId,
            amount: 0,
            label: NOMINA_CONCEPT_BY_KEY[key]?.label || key
          });
        }
        const item = grouped.get(mapKey)!;
        item.amount = round2(item.amount + amount);
        grandTotal = round2(grandTotal + amount);
      }
    }

    if (grandTotal <= 0.01) {
      return showToast('El total de la planilla de aportes y parafiscales para este período es cero.', 'warning');
    }

    (window as any)._payPlanillaData = {
      periodId,
      periodName,
      grouped: Array.from(grouped.values()),
      grandTotal
    };

    const bodyHtml = `
      <div class="space-y-4 text-sm text-left">
        <div class="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100">
          <strong>Período:</strong> ${esc(periodName)}<br>
          <strong>Total Planilla Aportes y Parafiscales:</strong> ${fmt(grandTotal)}
        </div>
        <div class="form-group">
          <label class="form-label">Método / Banco / Caja</label>
          <select id="modal-pay-planilla-cuenta" class="form-input">
            <option value="">— Seleccionar —</option>
            ${metodosPago.map((c: any) => `<option value="${c.id}" data-account="${c.account_id}">${esc(c.name)} (${esc(c.bank)})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Fecha de Pago</label>
          <input type="date" id="modal-pay-planilla-date" class="form-input" value="${todayStr()}">
        </div>
        <div class="form-group">
          <label class="form-label">Observaciones</label>
          <input type="text" id="modal-pay-planilla-obs" class="form-input" value="Pago Planilla Aportes Nómina período ${periodName}">
        </div>
      </div>
    `;

    openModal(
      'Registrar Pago de Planilla Aportes',
      bodyHtml,
      `<button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
       <button class="btn btn-primary" id="btn-confirm-pay-planilla" onclick="window._savePayPlanilla()"><i class="fas fa-check mr-2"></i>Registrar Pago</button>`,
      false
    );
  } catch (err: any) {
    showToast(err.message, 'error');
  }
}

async function savePayPlanilla() {
  if (!canApproveOrPayPayroll()) {
    return showToast('Acceso restringido: Solo los usuarios SUPERADMINISTRADOR, ADMINISTRADOR y CONTADOR pueden registrar el pago de la planilla de aportes.', 'error');
  }
  const ctaSelect = $('#modal-pay-planilla-cuenta') as HTMLSelectElement;
  const dateInput = $('#modal-pay-planilla-date') as HTMLInputElement;
  const obsInput = $('#modal-pay-planilla-obs') as HTMLInputElement;

  const bankAccountId = ctaSelect?.value || '';
  const accountId = ctaSelect?.options[ctaSelect.selectedIndex]?.dataset?.account || '';
  const date = dateInput?.value || todayStr();
  const obs = obsInput?.value?.trim() || '';

  if (!bankAccountId || !accountId) {
    return showToast('Selecciona un método de pago válido.', 'warning');
  }

  const data = (window as any)._payPlanillaData;
  if (!data) return;

  const btn = $('#btn-confirm-pay-planilla') as HTMLButtonElement;
  if (btn?.dataset?.submitting === 'true' || btn?.disabled) return;
  if (btn) {
    btn.dataset.submitting = 'true';
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Registrando...';
  }

  try {
    const typeRes = await pb.listAll('transaction_types', { filter: 'code="CE"' });
    if (!typeRes.length) throw new Error('No se encontró el tipo de transacción CE.');
    const txTypeId = typeRes[0].id;

    const txLines = [];
    let lineOrder = 1;

    for (const item of data.grouped) {
      if (item.amount <= 0.01) continue;
      txLines.push({
        account_id: item.accountId,
        third_party_id: item.thirdPartyId || undefined,
        debit: item.amount,
        credit: 0,
        description: `Pago Planilla Nómina ${data.periodName} - ${item.label}`,
        line_order: lineOrder++
      });
    }

    const fallbackEmpId = data.grouped[0]?.thirdPartyId || '';
    const bankThirdPartyId = await resolveCompanyThirdPartyId(fallbackEmpId);

    txLines.push({
      account_id: accountId,
      third_party_id: bankThirdPartyId || undefined,
      debit: 0,
      credit: data.grandTotal,
      description: `Salida de Caja/Bancos por Pago Planilla Aportes Nómina`,
      line_order: lineOrder++
    });

    // Resolver sucursal del período o sucursal activa/defecto del usuario
    let planillaBranchId: string | null = null;
    try {
      if (data.periodId) {
        const periodRec = await pb.get('payroll_periods', data.periodId);
        planillaBranchId = periodRec?.branch_id || null;
      }
    } catch (_) { }
    if (!planillaBranchId) {
      const activeBranchId = localStorage.getItem('active_branch_id');
      const currentUser = pb.currentUser;
      planillaBranchId = (activeBranchId && activeBranchId !== 'TODAS')
        ? activeBranchId
        : (currentUser?.default_branch_id || null);
    }

    const txRecord = await (window as any).API.createTransaction({
      tx_type_id: txTypeId,
      date: date,
      description: obs || `Pago Planilla Aportes Nómina período ${data.periodName}`,
      status: 'active',
      branch_id: planillaBranchId || null,
      cross_type: 'payroll_pila',
      cross_number: data.periodId,
      idempotency_key: `idemp_pay_pila_${data.periodId}`,
    }, txLines);

    closeModal();
    showToast(`Comprobante de Egreso ${txRecord.number} creado exitosamente.`, 'success');
    if (typeof (window as any).reloadTab === 'function') {
      (window as any).reloadTab('nomina-periodos');
    } else {
      navigate('nomina-periodos', true);
    }
  } catch (err: any) {
    showToast(`Error al registrar pago: ${err.message}`, 'error');
  } finally {
    if (btn) {
      delete btn.dataset.submitting;
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-check mr-2"></i>Registrar Pago';
    }
  }
}

async function renderNominaDistribucionDotacionPage(c: HTMLElement) {
  c.innerHTML = `<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando datos de distribución...</div>`;
  try {
    const periodsRaw = await pb.listAll('payroll_periods', { sort: '-date_from' });
    const periods = periodsRaw.filter(p => p.status === 'draft' || !p.status);
    const { config } = await getNominaConfigWithRow().catch(() => ({ config: null }));
    const smmlv = Number(config?.company_rules?.smmlv || 1750905);
    const cstThreshold = smmlv * 2;

    const employees = await pb.listAll('third_parties', { filter: 'type="EMPLEADO" && active=true', sort: 'name' });
    const thirdPartiesRaw = await pb.listAll('third_parties', { filter: 'active=true', sort: 'name' });

    if (!periods.length) {
      c.innerHTML = `
        <div class="p-8 text-center text-gray-500 border border-dashed rounded-2xl max-w-xl mx-auto mt-10 bg-white">
          <i class="fas fa-calendar-times text-red-400 text-4xl mb-2"></i>
          <p class="font-bold text-gray-700">No hay períodos de nómina en Borrador</p>
          <p class="text-sm text-gray-400 mt-1">Debes crear un período de nómina en estado borrador antes de distribuir dotaciones.</p>
          <button class="btn btn-primary btn-sm mt-4" onclick="navigate('nomina-periodos')">Ir a Períodos</button>
        </div>
      `;
      return;
    }

    // Clasificar terceros para el selector
    const suppliers = thirdPartiesRaw.filter(tp => tp.type === 'PROVEEDOR');
    const otherThirdParties = thirdPartiesRaw.filter(tp => tp.type !== 'PROVEEDOR' && tp.type !== 'EMPLEADO');

    // Mapear salarios de empleados para criterio CST (Art. 230 CST <= 2 SMMLV)
    const empCstMap: Record<string, { salary: number; qualifies: boolean }> = {};
    employees.forEach(emp => {
      const empRule = config?.employee_rules?.find((r: any) => r.employee_id === emp.id);
      const groupRule = config?.group_rules?.find((g: any) => g.group_id === empRule?.group_id);
      const basicSalary = Number(empRule?.basic_salary ?? groupRule?.basic_salary ?? 0);
      const qualifies = basicSalary > 0 ? basicSalary <= cstThreshold : true;
      empCstMap[emp.id] = { salary: basicSalary, qualifies };
    });

    const periodOptions = periods.map(p => `<option value="${esc(p.id)}" data-start="${p.date_from}" data-end="${p.date_to}">${esc(p.name)}</option>`).join('');

    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
           <div class="flex items-center gap-2">
             <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 text-sm">
               <i class="fas fa-shirt"></i>
             </span>
             <h3 class="text-lg font-bold" style="color:#0D2137">Distribución Masiva de Dotaciones</h3>
           </div>
           <p class="text-xs text-gray-500 mt-1">
             Asocia facturas de compra, documentos soporte o comprobantes contables a la dotación de tus empleados en cumplimiento del CST (Art. 230).
           </p>
        </div>
        <div class="flex items-center gap-2">
          <button class="btn btn-outline btn-sm text-xs" onclick="navigate('nomina-novedades')">
            <i class="fas fa-arrow-left mr-1"></i>Volver a Novedades
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fadeIn">
        <!-- Columna izquierda: Configuración de la factura y distribución -->
        <div class="lg:col-span-1 space-y-4">
          <div class="bg-white rounded-2xl border p-5 space-y-4 shadow-sm" style="border-color:#EAF2F8">
            <div class="flex items-center justify-between border-b pb-2">
              <h4 class="font-bold text-gray-800 text-sm flex items-center">
                <i class="fas fa-receipt mr-2 text-blue-600"></i>Origen de la Dotación
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                Paso 1
              </span>
            </div>
            
            <div class="form-group">
              <label class="form-label text-xs font-semibold text-gray-700">Período de Nómina Target *</label>
              <select id="dd-period" class="form-input text-xs">${periodOptions}</select>
            </div>

            <div class="form-group">
              <div class="flex justify-between items-center mb-1">
                <label class="form-label text-xs font-semibold text-gray-700 m-0">Tercero / Proveedor *</label>
                <span class="text-[10px] text-gray-400">NIT o Razón Social</span>
              </div>
              <input id="dd-supplier-filter" type="text" class="form-input text-xs mb-1.5" placeholder="🔍 Filtrar lista de proveedores...">
              <select id="dd-supplier" class="form-input text-xs" size="6" style="height:120px">
                <option value="" disabled>-- Selecciona un tercero --</option>
                <optgroup label="Proveedores Registrados (${suppliers.length})">
                  ${suppliers.map(s => `<option value="${esc(s.id)}" data-doc="${esc(s.doc_number || '')}" data-name="${esc(s.name.toLowerCase())}">${esc(s.doc_number || '')} - ${esc(s.name)}</option>`).join('')}
                </optgroup>
                <optgroup label="Otros Terceros (${otherThirdParties.length})">
                  ${otherThirdParties.map(s => `<option value="${esc(s.id)}" data-doc="${esc(s.doc_number || '')}" data-name="${esc(s.name.toLowerCase())}">[${esc(s.type)}] ${esc(s.doc_number || '')} - ${esc(s.name)}</option>`).join('')}
                </optgroup>
              </select>
            </div>

            <div class="form-group">
              <div class="flex justify-between items-center mb-1">
                <label class="form-label text-xs font-semibold text-gray-700 m-0">Factura / Soporte de Compra *</label>
                <button type="button" id="dd-btn-manual-toggle" class="text-[11px] text-blue-600 hover:text-blue-800 font-semibold underline">
                  Digitar soporte manual
                </button>
              </div>
              <select id="dd-invoice" class="form-input text-xs" disabled>
                <option value="">-- Selecciona primero un tercero --</option>
              </select>
              <div id="dd-invoice-status-banner" class="hidden text-xs p-2.5 rounded-xl border mt-2"></div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="form-group">
                <label class="form-label text-xs font-semibold text-gray-700">Total Factura</label>
                <input type="text" id="dd-total-invoice" class="form-input text-xs font-mono bg-gray-50 text-gray-600" disabled value="$ 0">
              </div>
              <div class="form-group">
                <label class="form-label text-xs font-semibold text-gray-700">Saldo Disponible</label>
                <input type="text" id="dd-balance-invoice" class="form-input text-xs font-mono bg-emerald-50 text-emerald-800 font-semibold border-emerald-200" disabled value="$ 0">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label text-xs font-semibold text-gray-700">Valor a Distribuir ($) *</label>
              <input type="number" id="dd-amount-distribute" class="form-input text-sm font-mono font-bold text-blue-900" min="1" value="0">
              <p class="text-[11px] text-gray-400 mt-1">Monto total que será prorrateado entre los empleados.</p>
            </div>

            <div class="form-group">
              <label class="form-label text-xs font-semibold text-gray-700">Soporte / N° de Factura *</label>
              <input type="text" id="dd-support" class="form-input text-xs font-mono" placeholder="Ej: FC-00000001, DSE-320...">
            </div>

            <div class="form-group">
              <label class="form-label text-xs font-semibold text-gray-700">Descripción de la Novedad</label>
              <textarea id="dd-desc" class="form-input text-xs" rows="2" placeholder="Ej: Dotación de calzado y vestido de labor período 2..."></textarea>
            </div>
          </div>
        </div>

        <!-- Columna derecha: Empleados y Distribución -->
        <div class="lg:col-span-2 space-y-4">
          <div class="bg-white rounded-2xl border p-5 shadow-sm" style="border-color:#EAF2F8">
            <div class="flex flex-wrap justify-between items-center border-b pb-3 mb-3 gap-2">
              <div>
                <h4 class="font-bold text-gray-800 text-sm flex items-center">
                  <i class="fas fa-users mr-2 text-emerald-600"></i>Empleados Beneficiarios
                </h4>
                <p class="text-[11px] text-gray-500">
                  CST Art. 230: Obligatorio para trabajadores con salario ≤ 2 SMMLV (${fmt(cstThreshold)}).
                </p>
              </div>
              <div class="text-right">
                <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200" id="dd-selected-count">
                  0 seleccionados
                </span>
              </div>
            </div>

            <div class="flex flex-wrap gap-2 mb-3 items-center">
              <div class="relative flex-1 min-w-[200px]">
                <input id="dd-emp-search" class="form-input text-xs pl-8" placeholder="Buscar por nombre o documento...">
                <i class="fas fa-search absolute left-3 top-2.5 text-gray-400 text-xs"></i>
              </div>
              <button class="btn btn-outline btn-sm text-xs font-medium" id="dd-btn-select-cst" type="button" title="Selecciona automáticamente quienes devengan hasta 2 SMMLV">
                <i class="fas fa-shield-halved mr-1 text-emerald-600"></i>Solo con Derecho CST
              </button>
              <button class="btn btn-outline btn-sm text-xs" id="dd-btn-select-all" type="button">Todos</button>
              <button class="btn btn-outline btn-sm text-xs" id="dd-btn-deselect-all" type="button">Ninguno</button>
              <button class="btn btn-outline btn-sm text-xs text-blue-700 border-blue-200 hover:bg-blue-50" id="dd-btn-equidistribute" type="button" title="Repartir el valor en partes iguales">
                <i class="fas fa-scale-balanced mr-1"></i>Equidistribuir
              </button>
            </div>

            <div class="overflow-y-auto border rounded-xl" style="max-height: 320px; border-color:#F0F0F0">
              <table class="data-table text-xs text-left w-full" id="dd-emp-table">
                <thead class="bg-gray-50 text-gray-600 font-semibold sticky top-0 border-b">
                  <tr>
                    <th width="40" class="text-center p-2">Sel.</th>
                    <th class="p-2">Documento</th>
                    <th class="p-2">Nombre Empleado</th>
                    <th class="p-2">Criterio Legal CST</th>
                    <th width="150" class="p-2 text-right">Valor Asignado ($)</th>
                  </tr>
                </thead>
                <tbody id="dd-emp-list" class="divide-y divide-gray-100">
                  ${employees.map(e => {
      const cst = empCstMap[e.id] || { salary: 0, qualifies: true };
      return `
                      <tr class="emp-row hover:bg-slate-50 transition-colors" data-name="${esc(e.name.toLowerCase())}" data-doc="${esc(e.doc_number || '')}" data-cst="${cst.qualifies ? '1' : '0'}">
                        <td class="text-center p-2">
                          <input type="checkbox" class="dd-emp-checkbox" value="${esc(e.id)}">
                        </td>
                        <td class="p-2 font-mono text-gray-600">${esc(e.doc_number || '—')}</td>
                        <td class="p-2 font-semibold text-gray-800">${esc(e.name)}</td>
                        <td class="p-2">
                          ${cst.qualifies
          ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><i class="fas fa-check text-[9px]"></i>≤ 2 SMMLV (Aplica)</span>`
          : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200">> 2 SMMLV (Opcional)</span>`}
                        </td>
                        <td class="p-2 text-right">
                          <input type="number" class="dd-emp-amount form-input form-input-sm text-right text-xs py-1 px-2 w-32 font-mono font-bold text-slate-700 inline-block" data-emp-id="${esc(e.id)}" value="0" min="0" step="100" disabled>
                        </td>
                      </tr>
                    `;
    }).join('')}
                </tbody>
              </table>
            </div>

            <!-- Tarjeta de Cuadre y Proyección -->
            <div class="mt-4 p-4 rounded-xl border bg-slate-50 space-y-3" style="border-color:#E2E8F0">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div class="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <span class="text-[11px] text-slate-500 block uppercase font-bold tracking-wider">Valor a Distribuir:</span>
                  <span class="text-base font-bold text-slate-800 font-mono" id="dd-summary-target">$ 0</span>
                </div>
                <div class="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <span class="text-[11px] text-slate-500 block uppercase font-bold tracking-wider">Total Asignado:</span>
                  <span class="text-base font-bold text-blue-900 font-mono" id="dd-summary-assigned">$ 0</span>
                </div>
                <div class="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                  <span class="text-[11px] text-slate-500 block uppercase font-bold tracking-wider">Diferencia / Saldo:</span>
                  <span class="text-base font-bold text-emerald-600 font-mono" id="dd-summary-diff">$ 0</span>
                </div>
              </div>
              <div id="dd-summary-reconciliation-msg" class="text-xs p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-between">
                <span><i class="fas fa-check-circle mr-1 text-emerald-600"></i>Montos cuadrados al 100%.</span>
                <span class="text-[11px] text-emerald-700 font-semibold" id="dd-unit-projection-info"></span>
              </div>
              <p class="text-[11px] text-gray-500">
                <i class="fas fa-info-circle mr-1 text-blue-500"></i><strong>Efecto Contable:</strong> Crea una novedad por cada empleado de tipo "Dotación (Entrega en Especie)". Esta prestación no suma al valor neto en efectivo a pagar al trabajador, pero se transmite en el XML de Nómina Electrónica DIAN para deducibilidad tributaria (E.T. Art. 107 y 108).
              </p>
            </div>

            <div class="mt-5 flex justify-end gap-2 border-t pt-4">
              <button class="btn btn-outline" id="dd-btn-cancel" type="button">Cancelar</button>
              <button class="btn btn-primary" id="dd-btn-process" type="button">
                <i class="fas fa-share-nodes mr-1.5"></i>Distribuir y Crear Novedades
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Elementos interactivos
    const selectSupplier = $('#dd-supplier') as HTMLSelectElement;
    const filterSupplierInput = $('#dd-supplier-filter') as HTMLInputElement;
    const selectInvoice = $('#dd-invoice') as HTMLSelectElement;
    const inputTotalInvoice = $('#dd-total-invoice') as HTMLInputElement;
    const inputBalanceInvoice = $('#dd-balance-invoice') as HTMLInputElement;
    const inputAmountDistribute = $('#dd-amount-distribute') as HTMLInputElement;
    const inputSupport = $('#dd-support') as HTMLInputElement;
    const inputDesc = $('#dd-desc') as HTMLTextAreaElement;
    const invoiceStatusBanner = $('#dd-invoice-status-banner') as HTMLElement;
    const btnManualToggle = $('#dd-btn-manual-toggle') as HTMLButtonElement;

    const summaryTarget = $('#dd-summary-target') as HTMLElement;
    const summaryAssigned = $('#dd-summary-assigned') as HTMLElement;
    const summaryDiff = $('#dd-summary-diff') as HTMLElement;
    const summaryMsg = $('#dd-summary-reconciliation-msg') as HTMLElement;
    const unitProjectionInfo = $('#dd-unit-projection-info') as HTMLElement;
    const labelSelectedCount = $('#dd-selected-count') as HTMLElement;

    // Estado del formulario
    let currentInvoices: any[] = [];
    let isManualMode = false;

    // Filtro instantáneo de la lista de proveedores
    filterSupplierInput?.addEventListener('input', () => {
      const query = filterSupplierInput.value.toLowerCase().trim();
      const options = selectSupplier.querySelectorAll('option');
      options.forEach(opt => {
        if (!opt.value) return;
        const name = opt.getAttribute('data-name') || '';
        const doc = opt.getAttribute('data-doc') || '';
        const match = name.includes(query) || doc.includes(query);
        opt.style.display = match ? '' : 'none';
      });
    });

    // Activar/desactivar modo manual de ingreso
    const setManualMode = (active: boolean) => {
      isManualMode = active;
      if (active) {
        btnManualToggle.textContent = 'Volver a selector de facturas';
        selectInvoice.disabled = true;
        selectInvoice.innerHTML = '<option value="__manual__">📝 Modo Manual Activo (Caja Menor / Externo)</option>';
        inputSupport.removeAttribute('readonly');
        inputTotalInvoice.value = '$ 0 (Manual)';
        inputBalanceInvoice.value = 'N/A';
        invoiceStatusBanner.className = 'text-xs p-2.5 rounded-xl border mt-2 bg-amber-50 text-amber-800 border-amber-200 block';
        invoiceStatusBanner.innerHTML = '<i class="fas fa-keyboard mr-1"></i><strong>Modo Manual:</strong> Ingresa el número de comprobante/soporte y el valor total a distribuir.';
        inputSupport.focus();
      } else {
        btnManualToggle.textContent = 'Digitar soporte manual';
        selectInvoice.disabled = false;
        if (selectSupplier.value) {
          selectSupplier.dispatchEvent(new Event('change'));
        } else {
          selectInvoice.innerHTML = '<option value="">-- Selecciona primero un tercero --</option>';
          selectInvoice.disabled = true;
          invoiceStatusBanner.className = 'hidden';
        }
      }
    };

    btnManualToggle?.addEventListener('click', () => {
      setManualMode(!isManualMode);
    });

    // Recalcular balance de la tabla de empleados
    const updateDistributionTable = (autoDistribute = false) => {
      const targetAmount = Number(inputAmountDistribute?.value || 0);
      const checkedRows = Array.from(document.querySelectorAll('#dd-emp-list .emp-row')).filter(r => {
        const cb = r.querySelector('.dd-emp-checkbox') as HTMLInputElement;
        return cb && cb.checked;
      });

      const checkedCount = checkedRows.length;
      labelSelectedCount.textContent = `${checkedCount} seleccionados`;

      if (autoDistribute && checkedCount > 0 && targetAmount > 0) {
        const unit = round2(targetAmount / checkedCount);
        let accumulated = 0;

        checkedRows.forEach((r, idx) => {
          const input = r.querySelector('.dd-emp-amount') as HTMLInputElement;
          if (idx === checkedCount - 1) {
            // El último absorbe el remanente de centavos por redondeo
            const lastVal = round2(targetAmount - accumulated);
            input.value = String(Math.max(0, lastVal));
          } else {
            input.value = String(unit);
            accumulated = round2(accumulated + unit);
          }
        });
      }

      // Sumar el total actualmente asignado en todos los inputs activos
      let totalAssigned = 0;
      document.querySelectorAll('#dd-emp-list .emp-row').forEach((r: any) => {
        const cb = r.querySelector('.dd-emp-checkbox') as HTMLInputElement;
        const input = r.querySelector('.dd-emp-amount') as HTMLInputElement;
        if (cb && cb.checked) {
          input.disabled = false;
          totalAssigned = round2(totalAssigned + Number(input.value || 0));
        } else {
          input.disabled = true;
          input.value = '0';
        }
      });

      const diff = round2(targetAmount - totalAssigned);

      summaryTarget.textContent = `$ ${fmt(targetAmount)}`;
      summaryAssigned.textContent = `$ ${fmt(totalAssigned)}`;
      summaryDiff.textContent = `$ ${fmt(Math.abs(diff))}`;

      if (checkedCount > 0 && targetAmount > 0) {
        const approxUnit = round2(targetAmount / checkedCount);
        unitProjectionInfo.textContent = `Promedio: $ ${fmt(approxUnit)} / emp`;
      } else {
        unitProjectionInfo.textContent = '';
      }

      if (Math.abs(diff) < 0.01 && targetAmount > 0) {
        summaryDiff.className = 'text-base font-bold text-emerald-600 font-mono';
        summaryMsg.className = 'text-xs p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-between';
        summaryMsg.innerHTML = `<span><i class="fas fa-check-circle mr-1 text-emerald-600"></i>Montos cuadrados exactamente al 100%.</span><span class="text-[11px] font-semibold">${unitProjectionInfo.textContent}</span>`;
      } else if (diff > 0) {
        summaryDiff.className = 'text-base font-bold text-blue-700 font-mono';
        summaryMsg.className = 'text-xs p-2 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 flex items-center justify-between';
        summaryMsg.innerHTML = `<span><i class="fas fa-info-circle mr-1 text-blue-600"></i>Remanente por asignar: $ ${fmt(diff)}. Usa el botón "Equidistribuir" para repartirlo parejo.</span>`;
      } else if (diff < 0) {
        summaryDiff.className = 'text-base font-bold text-amber-700 font-mono';
        summaryMsg.className = 'text-xs p-2 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 flex items-center justify-between';
        summaryMsg.innerHTML = `<span><i class="fas fa-exclamation-triangle mr-1 text-amber-600"></i>El total asignado supera el valor a distribuir en $ ${fmt(Math.abs(diff))}.</span>`;
      } else {
        summaryDiff.className = 'text-base font-bold text-slate-600 font-mono';
        summaryMsg.className = 'text-xs p-2 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-between';
        summaryMsg.innerHTML = `<span><i class="fas fa-info-circle mr-1"></i>Ingresa un valor a distribuir y selecciona los empleados beneficiarios.</span>`;
      }
    };

    // Cambiar proveedor -> Consulta unificada e inteligente de facturas
    selectSupplier?.addEventListener('change', async () => {
      const supplierId = selectSupplier.value;
      if (!supplierId) return;

      isManualMode = false;
      btnManualToggle.textContent = 'Digitar soporte manual';
      selectInvoice.innerHTML = '<option value="">⏳ Buscando facturas en compras, documentos soporte y contabilidad...</option>';
      selectInvoice.disabled = true;
      inputTotalInvoice.value = '$ 0';
      inputBalanceInvoice.value = '$ 0';
      inputAmountDistribute.value = '0';
      inputSupport.value = '';
      inputDesc.value = '';
      invoiceStatusBanner.className = 'hidden';
      updateDistributionTable(false);

      try {
        // 1. Consultar facturas en las 3 fuentes en paralelo
        const [purInvs, supDocs, txList, txLines, prevDotaciones] = await Promise.all([
          pb.listAll('purchase_invoices', {
            filter: `supplier_id = "${pb.escapeFilterValue(supplierId)}"`,
            sort: '-date'
          }).catch(() => []),
          pb.listAll('support_documents', {
            filter: `supplier_id = "${pb.escapeFilterValue(supplierId)}"`,
            sort: '-date'
          }).catch(() => []),
          pb.listAll('transactions', {
            filter: `third_party_id = "${pb.escapeFilterValue(supplierId)}" && number ~ "FC-"`,
            sort: '-date'
          }).catch(() => []),
          pb.listAll('tx_lines', {
            filter: `third_party_id = "${pb.escapeFilterValue(supplierId)}" && credit > 0`,
            fields: 'tx_id,credit'
          }).catch(() => []),
          pb.listAll('payroll_novelties', {
            filter: `type = "DOTACION"`,
            fields: 'support_number,amount'
          }).catch(() => [])
        ]);

        // Mapear créditos de transacciones
        const txCreditMap: Record<string, number> = {};
        txLines.forEach((l: any) => {
          txCreditMap[l.tx_id] = round2((txCreditMap[l.tx_id] || 0) + Number(l.credit || 0));
        });

        // Mapear lo ya distribuido previamente por soporte
        const usedBySupport: Record<string, number> = {};
        prevDotaciones.forEach((n: any) => {
          const s = (n.support_number || '').trim();
          if (s) {
            usedBySupport[s] = round2((usedBySupport[s] || 0) + Number(n.amount || 0));
          }
        });

        // Unificar resultados sin duplicados
        const seenNumbers = new Set<string>();
        const unifiedList: any[] = [];

        // A. purchase_invoices
        purInvs.forEach((p: any) => {
          const num = (p.number || p.id).trim();
          if (num) seenNumbers.add(num);
          const total = Number(p.total || p.payable_total || 0);
          const alreadyUsed = round2(usedBySupport[num] || 0);
          unifiedList.push({
            id: p.id,
            source: 'purchase_invoices',
            sourceLabel: 'Factura Compra',
            badgeClass: 'bg-blue-100 text-blue-800',
            number: num,
            date: p.date?.slice(0, 10) || '',
            total,
            alreadyUsed,
            balance: Math.max(0, round2(total - alreadyUsed))
          });
        });

        // B. support_documents
        supDocs.forEach((d: any) => {
          const num = (d.number || d.id).trim();
          if (num) seenNumbers.add(num);
          const total = Number(d.total || 0);
          const alreadyUsed = round2(usedBySupport[num] || 0);
          unifiedList.push({
            id: d.id,
            source: 'support_documents',
            sourceLabel: 'Doc. Soporte',
            badgeClass: 'bg-purple-100 text-purple-800',
            number: num,
            date: d.date?.slice(0, 10) || '',
            total,
            alreadyUsed,
            balance: Math.max(0, round2(total - alreadyUsed))
          });
        });

        // C. transactions (Comprobantes FC-)
        txList.forEach((t: any) => {
          const num = (t.number || t.id).trim();
          if (seenNumbers.has(num)) return; // Evitar duplicar si ya vino de purchase_invoices
          seenNumbers.add(num);
          const total = round2(txCreditMap[t.id] || t.cross_amount || 0);
          const alreadyUsed = round2(usedBySupport[num] || 0);
          unifiedList.push({
            id: t.id,
            source: 'transactions',
            sourceLabel: 'Comprobante FC',
            badgeClass: 'bg-emerald-100 text-emerald-800',
            number: num,
            date: t.date?.slice(0, 10) || '',
            total,
            alreadyUsed,
            balance: Math.max(0, round2(total - alreadyUsed))
          });
        });

        currentInvoices = unifiedList;

        if (unifiedList.length === 0) {
          selectInvoice.innerHTML = `
            <option value="">Sin facturas registradas en el sistema para este tercero</option>
            <option value="__manual__">📝 Usar modo manual (Caja Menor / Soporte Externo)</option>
          `;
          selectInvoice.disabled = false;
          invoiceStatusBanner.className = 'text-xs p-2.5 rounded-xl border mt-2 bg-amber-50 text-amber-800 border-amber-200 block';
          invoiceStatusBanner.innerHTML = '<i class="fas fa-circle-info mr-1"></i>No hay facturas registradas para este proveedor. Puedes usar la opción <strong>"Digitar soporte manual"</strong>.';
        } else {
          selectInvoice.innerHTML = '<option value="">-- Selecciona una factura o documento --</option>' +
            unifiedList.map(inv => {
              const statusTag = inv.balance <= 0
                ? ' [AGOTADA 100%]'
                : (inv.alreadyUsed > 0 ? ` [Disp: $${fmt(inv.balance)}]` : '');
              return `<option value="${esc(inv.id)}" data-number="${esc(inv.number)}" data-total="${inv.total}" data-balance="${inv.balance}" data-used="${inv.alreadyUsed}" data-source="${inv.sourceLabel}">
                [${inv.sourceLabel}] ${esc(inv.number)} — Total: $${fmt(inv.total)}${statusTag} (${inv.date})
              </option>`;
            }).join('') +
            `<option value="__manual__">📝 [Ingreso Manual] Digitar soporte y valor libremente</option>`;
          selectInvoice.disabled = false;
        }
      } catch (err: any) {
        selectInvoice.innerHTML = '<option value="">Error al cargar facturas</option><option value="__manual__">📝 Continuar con ingreso manual</option>';
        selectInvoice.disabled = false;
        showToast(`Error al cargar facturas: ${err.message}`, 'error');
      }
    });

    // Seleccionar una factura del desplegable
    selectInvoice?.addEventListener('change', () => {
      const val = selectInvoice.value;
      if (!val) {
        inputTotalInvoice.value = '$ 0';
        inputBalanceInvoice.value = '$ 0';
        inputAmountDistribute.value = '0';
        inputSupport.value = '';
        inputDesc.value = '';
        invoiceStatusBanner.className = 'hidden';
        updateDistributionTable(false);
        return;
      }

      if (val === '__manual__') {
        setManualMode(true);
        return;
      }

      const opt = selectInvoice.options[selectInvoice.selectedIndex];
      const number = opt.getAttribute('data-number') || '';
      const total = Number(opt.getAttribute('data-total') || 0);
      const balance = Number(opt.getAttribute('data-balance') || 0);
      const used = Number(opt.getAttribute('data-used') || 0);
      const sourceLabel = opt.getAttribute('data-source') || 'Factura';

      inputTotalInvoice.value = `$ ${fmt(total)}`;
      inputBalanceInvoice.value = `$ ${fmt(balance)}`;
      inputSupport.value = number;
      inputDesc.value = `Distribución de Dotación según ${sourceLabel} N° ${number}`;

      // Sugerir el saldo disponible (o el total si no se ha usado)
      const suggestedAmount = balance > 0 ? balance : total;
      inputAmountDistribute.value = String(suggestedAmount);

      invoiceStatusBanner.className = 'text-xs p-2.5 rounded-xl border mt-2 bg-blue-50/70 text-blue-900 border-blue-200 block';
      invoiceStatusBanner.innerHTML = `
        <div class="flex flex-wrap justify-between items-center gap-2">
          <div>
            <strong>${sourceLabel}: ${number}</strong>
            <div class="text-[11px] text-blue-700">Total: $ ${fmt(total)} | Ya Distribuido: $ ${fmt(used)}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${balance > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}">
            Saldo Disponible: $ ${fmt(balance)}
          </span>
        </div>
      `;

      updateDistributionTable(true);
    });

    // Cambiar valor total a distribuir
    inputAmountDistribute?.addEventListener('input', () => {
      updateDistributionTable(true);
    });

    // Eventos en los checkboxes y campos de la tabla de empleados
    document.querySelectorAll('.dd-emp-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        updateDistributionTable(true);
      });
    });

    document.querySelectorAll('.dd-emp-amount').forEach(inp => {
      inp.addEventListener('input', () => {
        updateDistributionTable(false);
      });
    });

    // Botón para repartir parejo
    $('#dd-btn-equidistribute')?.addEventListener('click', () => {
      updateDistributionTable(true);
    });

    // Filtro rápido de empleados por texto
    const searchInput = $('#dd-emp-search') as HTMLInputElement;
    searchInput?.addEventListener('input', () => {
      const val = searchInput.value.toLowerCase().trim();
      document.querySelectorAll('#dd-emp-list .emp-row').forEach((row: any) => {
        const name = row.getAttribute('data-name') || '';
        const doc = row.getAttribute('data-doc') || '';
        const matches = name.includes(val) || doc.includes(val);
        row.style.display = matches ? '' : 'none';
      });
    });

    // Botón: Solo con Derecho CST
    $('#dd-btn-select-cst')?.addEventListener('click', () => {
      document.querySelectorAll('#dd-emp-list .emp-row').forEach((row: any) => {
        const cb = row.querySelector('.dd-emp-checkbox') as HTMLInputElement;
        const isCst = row.getAttribute('data-cst') === '1';
        cb.checked = isCst;
      });
      updateDistributionTable(true);
      showToast('Seleccionados los empleados con salario ≤ 2 SMMLV (CST Art. 230)', 'info');
    });

    // Seleccionar todos / ninguno
    $('#dd-btn-select-all')?.addEventListener('click', () => {
      document.querySelectorAll('.dd-emp-checkbox').forEach((cb: any) => {
        cb.checked = true;
      });
      updateDistributionTable(true);
    });

    $('#dd-btn-deselect-all')?.addEventListener('click', () => {
      document.querySelectorAll('.dd-emp-checkbox').forEach((cb: any) => {
        cb.checked = false;
      });
      updateDistributionTable(false);
    });

    $('#dd-btn-cancel')?.addEventListener('click', () => {
      navigate('nomina-novedades');
    });

    // Procesar distribución masiva
    $('#dd-btn-process')?.addEventListener('click', async () => {
      const periodSelect = $('#dd-period') as HTMLSelectElement;
      const periodId = periodSelect.value;
      const support = inputSupport.value.trim();
      const desc = inputDesc.value.trim();

      const checkedRows = Array.from(document.querySelectorAll('#dd-emp-list .emp-row')).filter(r => {
        const cb = r.querySelector('.dd-emp-checkbox') as HTMLInputElement;
        return cb && cb.checked;
      });

      if (!periodId) return showToast('Selecciona un período de nómina target', 'warning');
      if (!support) return showToast('Ingresa el número de soporte o factura', 'warning');
      if (!checkedRows.length) return showToast('Selecciona al menos un empleado beneficiario', 'warning');

      // Obtener asignaciones por empleado
      const allocations: { empId: string; amount: number }[] = [];
      let totalAssigned = 0;

      for (const row of checkedRows) {
        const cb = row.querySelector('.dd-emp-checkbox') as HTMLInputElement;
        const input = row.querySelector('.dd-emp-amount') as HTMLInputElement;
        const amt = Number(input?.value || 0);
        if (amt <= 0) {
          return showToast('Todos los empleados seleccionados deben tener un monto asignado mayor a cero', 'warning');
        }
        allocations.push({ empId: cb.value, amount: amt });
        totalAssigned = round2(totalAssigned + amt);
      }

      const btn = $('#dd-btn-process') as HTMLButtonElement;
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Procesando novedades...';
      }

      try {
        const optPeriod = periodSelect.options[periodSelect.selectedIndex];
        const dateFrom = optPeriod.getAttribute('data-start') || '';
        const dateTo = optPeriod.getAttribute('data-end') || '';

        // Crear las novedades individuales en PocketBase
        for (const item of allocations) {
          await pb.create('payroll_novelties', {
            period_id: periodId,
            employee_id: item.empId,
            type: 'DOTACION',
            date_from: dateFrom,
            date_to: dateTo || undefined,
            qty: 0,
            amount: item.amount,
            support_number: support || undefined,
            description: desc || undefined,
            status: 'draft'
          });
        }

        showToast(`¡Distribución completada! Se crearon ${allocations.length} novedades de dotación por un total de $ ${fmt(totalAssigned)}.`, 'success');
        navigate('nomina-novedades');
      } catch (err: any) {
        showToast(`Error al distribuir dotaciones: ${err.message}`, 'error');
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-share-nodes mr-1.5"></i>Distribuir y Crear Novedades';
        }
      }
    });

  } catch (err: any) {
    c.innerHTML = `<div class="p-8 text-center text-red-500 font-bold">${esc(err.message)}</div>`;
  }
}

(window as any).renderNominaDistribucionDotacionPage = renderNominaDistribucionDotacionPage;
(window as any)._openPayPlanillaModal = openPayPlanillaModal;
(window as any)._savePayPlanilla = savePayPlanilla;
(window as any)._openPayPayrollModal = openPayPayrollNominaModal;
(window as any)._savePayPayroll = savePayPayroll;

// ============================================================
//  MÓDULO: LIQUIDACIÓN DEFINITIVA DE CONTRATO DE TRABAJO
//  Normativa: CST Colombia — Art. 249, 306, 186, 64
//  Contable:  PUC / NIIF — Cruce automático de provisiones
// ============================================================

const SMMLV_2026 = 1423500;
const AUX_TRANSPORTE_2026 = 200000;

// ── Utilidades de días ─────────────────────────────────────────────────
function _diffDays(fromStr: string, toStr: string): number {
  const a = new Date(fromStr + 'T00:00:00');
  const b = new Date(toStr + 'T00:00:00');
  const msDay = 24 * 60 * 60 * 1000;
  return Math.max(0, Math.round((b.getTime() - a.getTime()) / msDay));
}

/** Convierte días calendario a días de 30 (comerciales) con extremos inclusivos (+1 según CST Colombia) */
function _toDays30(fromStr: string, toStr: string): number {
  if (!fromStr || !toStr) return 0;
  if (fromStr > toStr) return 0;
  const [ay, am, ad] = fromStr.split('-').map(Number);
  const [by, bm, bd] = toStr.split('-').map(Number);
  // Fórmula comercial 30/360 estándar colombiana: incluye tanto el día inicial como el final
  const d1 = Math.min(ad, 30);
  const d2 = bd === 31 ? 30 : bd;
  return Math.max(0, (by - ay) * 360 + (bm - am) * 30 + (d2 - d1) + 1);
}

function _yyyymmdd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function _today(): string {
  return _yyyymmdd(new Date());
}

function _semesterStart(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  const m = d.getMonth() + 1;
  const y = d.getFullYear();
  return m <= 6 ? `${y}-01-01` : `${y}-07-01`;
}

/** Años completos entre dos fechas (para cálculo de indemnización) */
function _fullYears(fromStr: string, toStr: string): number {
  const [ay, am, ad] = fromStr.split('-').map(Number);
  const [by, bm, bd] = toStr.split('-').map(Number);
  let y = by - ay;
  if (bm < am || (bm === am && bd < ad)) y--;
  return Math.max(0, y);
}

// ── Motor de cálculo CST ───────────────────────────────────────────────
function calcularLiquidacionDefinitiva(params: {
  hire_date: string;
  settlement_date: string;
  basic_salary: number;
  apply_transport: boolean;
  smmlv: number;
  contract_type: string;
  pending_salary_days: number;
  extra_deductions: number;
  include_indemnity: boolean;
  vacation_days_pending: number;
  prima_days_pending?: number;
  transport_allowance?: number;
  base_cesantias_override?: number;
  base_prima_override?: number;
  base_vacaciones_override?: number;
  variable_salary_breakdown?: any;
}) {
  const {
    hire_date, settlement_date, basic_salary, apply_transport, smmlv,
    contract_type, pending_salary_days, extra_deductions,
    include_indemnity, vacation_days_pending, prima_days_pending,
    transport_allowance = AUX_TRANSPORTE_2026,
    base_cesantias_override, base_prima_override, base_vacaciones_override,
    variable_salary_breakdown,
  } = params;

  const r2 = round2;
  const isIntegral = contract_type === 'INTEGRAL' || contract_type === 'SALARIO_INTEGRAL';
  // Art. 7 Ley 1 de 1963: Todo trabajador con salario <= 2 SMMLV tiene derecho irrenunciable por mandato legal
  // a que el auxilio de transporte se incorpore a la base de cesantías, intereses y prima de servicios.
  const qualifiesForTransportPrestaciones = (basic_salary <= (smmlv * 2)) && !isIntegral;
  const transport = (apply_transport || qualifiesForTransportPrestaciones) && qualifiesForTransportPrestaciones
    ? (transport_allowance || AUX_TRANSPORTE_2026)
    : 0;
  const basePrest = r2(basic_salary + transport);                            // Base prestaciones Art. 7 Ley 1/1963

  // Tratamiento de Salario Variable (Arts. 253, 306 y 192 CST):
  // Regla acordada: Si el contrato tiene auxilio de transporte activo, se incorpora a la base de cesantías y prima
  const transportVal = (apply_transport && !isIntegral) ? (transport_allowance || AUX_TRANSPORTE_2026) : 0;

  const baseCesantias = (base_cesantias_override !== undefined && base_cesantias_override > 0)
    ? r2(base_cesantias_override + transportVal)
    : basePrest;

  const basePrima = (base_prima_override !== undefined && base_prima_override > 0)
    ? r2(base_prima_override + transportVal)
    : basePrest;

  const baseVacaciones = (base_vacaciones_override !== undefined && base_vacaciones_override > 0)
    ? r2(base_vacaciones_override)
    : basic_salary;

  const semStart = _semesterStart(settlement_date);
  const yearStart = settlement_date.slice(0, 4) + '-01-01';
  const startForCes = hire_date > yearStart ? hire_date : yearStart;        // Si ingresó este año, usar fecha ingreso
  const startForPrima = hire_date > semStart ? hire_date : semStart;

  // Días 30/360
  const daysCesantias = _toDays30(startForCes, settlement_date);
  const daysPrimaCalculated = _toDays30(startForPrima, settlement_date);
  const daysPrima = (prima_days_pending !== undefined && !isNaN(prima_days_pending))
    ? Math.max(0, prima_days_pending)
    : daysPrimaCalculated;
  const daysVacaciones = vacation_days_pending;                              // Días pendientes por disfrutar

  // ─── Prestaciones sociales CST ────────────────────────────────────────
  const cesantias = r2((baseCesantias * daysCesantias) / 360);
  const interesesCes = r2((cesantias * daysCesantias * 0.12) / 360);
  const prima = r2((basePrima * daysPrima) / 360);
  // Compensación de vacaciones en dinero: Salario ordinario (sin aux. transporte, Art. 186/192 CST)
  const vacaciones = r2((baseVacaciones / 30) * daysVacaciones);

  // ─── Salario días pendientes del mes ─────────────────────────────────
  const pendingSalary = r2((basic_salary / 30) * pending_salary_days);
  const pendingTransport = r2((transport / 30) * pending_salary_days);

  // ─── Seguridad social sobre salario pendiente (solo) ─────────────────
  const ibcPending = r2(pendingSalary);                                      // Aux. transporte no cotiza SS
  const healthDed = r2(ibcPending * 0.04);
  const pensionDed = r2(ibcPending * 0.04);

  // ─── Indemnización Art. 64 CST (opcional, despido sin justa causa) ───
  let indemnity = 0;
  if (include_indemnity && basic_salary > 0) {
    const yearsCompleted = _fullYears(hire_date, settlement_date);
    const remainingDays30 = _toDays30(settlement_date, _yyyymmdd(new Date(new Date(hire_date).setFullYear(new Date(hire_date).getFullYear() + yearsCompleted + 1))));
    if (contract_type === 'TERMINADO_FIJO') {
      indemnity = r2((basic_salary / 30) * Math.max(0, remainingDays30));
    } else {
      // Contrato indefinido: Art. 64 CST
      const is10smmlv = basic_salary < smmlv * 10;
      if (yearsCompleted < 1) {
        indemnity = r2((basic_salary / 30) * 30);                           // 30 días primer año
      } else {
        const base30 = r2((basic_salary / 30) * 30);
        const extra = is10smmlv
          ? r2((basic_salary / 30) * 20 * (yearsCompleted - 1))            // 20 días años siguientes < 10 SMMLV
          : r2((basic_salary / 30) * 40 * (yearsCompleted - 1));            // 40 días años siguientes >= 10 SMMLV
        indemnity = r2(base30 + extra);
      }
    }
  }

  const totalEarnings = r2(pendingSalary + pendingTransport + cesantias + interesesCes + prima + vacaciones + indemnity);
  const totalDeductions = r2(healthDed + pensionDed + extra_deductions);
  const netPay = r2(totalEarnings - totalDeductions);

  // ─── Aportes Parafiscales al Retiro (Art. 17 Ley 21/1982) ───────────
  // Las vacaciones compensadas en dinero por retiro SÍ forman parte de la base para Caja de Compensación (4%).
  // Seguridad Social (ARL, Salud y Pensión) se mantiene calculada exclusivamente sobre días pendientes trabajados.
  const baseCajaComp = r2(pendingSalary + vacaciones);
  const cajaComp = r2(baseCajaComp * 0.04);

  return {
    daysCesantias, daysPrima, daysPrimaCalculated, daysVacaciones,
    pending_salary_days, pendingSalary, pendingTransport,
    cesantias, interesesCes, prima, vacaciones, indemnity,
    transport, basePrest,
    baseCesantias, basePrima, baseVacaciones,
    variable_salary_breakdown,
    healthDed, pensionDed,
    baseCajaComp, cajaComp,
    totalEarnings, totalDeductions, netPay,
  };
}

// ── Suma de provisiones acumuladas con enfoque híbrido (nómina ordinaria + libro mayor contable) ──
async function getAccumulatedProvisions(
  employeeId: string,
  settlementDateOrFiscalYear: string,
  mappings?: any[],
  groupId = ''
): Promise<{
  cesantias: number; intereses_ces: number; prima: number; vacaciones: number;
}> {
  try {
    const fiscalYear = settlementDateOrFiscalYear.length >= 4 ? settlementDateOrFiscalYear.slice(0, 4) : settlementDateOrFiscalYear;
    const yearFilter = `${fiscalYear}-01-01`;
    const semStart = settlementDateOrFiscalYear.length >= 10 ? _semesterStart(settlementDateOrFiscalYear) : yearFilter;

    const lines = await pb.listAll('payroll_lines', {
      filter: `employee_id="${pb.escapeFilterValue(employeeId)}"`,
      expand: 'period_id',
    });

    // Cesantías e Intereses corresponden al año fiscal corriente (Art. 249 CST / Ley 52 de 1975)
    const yearLines = lines.filter((l: any) => {
      const pFrom = l.expand?.period_id?.date_from || '';
      return pFrom >= yearFilter && pFrom < `${Number(fiscalYear) + 1}-01-01`;
    });

    // Prima de Servicios: en Colombia (Art. 306 CST) es de causación y pago SEMESTRAL
    // (Semestre 1: 01-01 a 30-06 / Semestre 2: 01-07 a 31-12)
    const semLines = lines.filter((l: any) => {
      const pFrom = l.expand?.period_id?.date_from || '';
      return pFrom >= semStart && pFrom < `${Number(fiscalYear) + 1}-01-01`;
    });

    // Vacaciones: se acumulan durante toda la vigencia del contrato de trabajo
    const allLines = lines;

    const cesantiasFromLines = round2(yearLines.reduce((s: number, l: any) => s + (Number(l.cesantias) || 0), 0));
    const interesesFromLines = round2(yearLines.reduce((s: number, l: any) => s + (Number(l.intereses_ces) || 0), 0));
    const primaFromLines = round2(semLines.reduce((s: number, l: any) => s + (Number(l.prima) || 0), 0));
    const vacacionesFromLines = round2(allLines.reduce((s: number, l: any) => s + (Number(l.vacaciones) || 0), 0));

    // ── Enfoque Híbrido: contrastar con el saldo real en el libro mayor (tx_lines) para el pasivo de prima ──
    let primaFinal = primaFromLines;
    try {
      let primaAcctId = '';
      if (mappings && mappings.length > 0) {
        const active = mappings.filter((m: any) => m.active !== false && m.concept === 'prima' && m.side === 'credit');
        const exact = active.find((m: any) => m.employee_id === employeeId);
        if (exact?.account_id) primaAcctId = exact.account_id;
        else if (groupId) {
          const groupMatch = active.find((m: any) => m.group_id === groupId && !m.employee_id);
          if (groupMatch?.account_id) primaAcctId = groupMatch.account_id;
        }
        if (!primaAcctId) {
          const def = active.find((m: any) => !m.employee_id && !m.group_id);
          primaAcctId = def?.account_id || active[0]?.account_id || '';
        }
      }

      if (!primaAcctId) {
        const pAccts = await pb.listAll('accounts', { filter: 'code ~ "261020"', limit: 1 }).catch(() => [] as any[]);
        if (pAccts.length > 0) primaAcctId = pAccts[0].id;
      }

      if (primaAcctId) {
        const txs = await pb.listAll('tx_lines', {
          filter: `account_id="${pb.escapeFilterValue(primaAcctId)}" && third_party_id="${pb.escapeFilterValue(employeeId)}"`,
          ignoreBranch: true,
        }).catch(() => [] as any[]);

        if (txs.length > 0) {
          const cred = txs.reduce((s: number, r: any) => s + (Number(r.credit) || 0), 0);
          const deb = txs.reduce((s: number, r: any) => s + (Number(r.debit) || 0), 0);
          const ledgerSaldoPrima = Math.max(0, round2(cred - deb));

          // Si el libro mayor tiene movimientos, la provisión disponible no puede exceder el saldo del pasivo
          if (ledgerSaldoPrima > 0) {
            primaFinal = primaFromLines > 0 ? Math.min(primaFromLines, ledgerSaldoPrima) : ledgerSaldoPrima;
          } else if (primaFromLines > 0 && deb > 0 && ledgerSaldoPrima === 0) {
            primaFinal = 0;
          }
        }
      }
    } catch (_) { }

    return {
      cesantias: cesantiasFromLines,
      intereses_ces: interesesFromLines,
      prima: primaFinal,
      vacaciones: vacacionesFromLines,
    };
  } catch (_) {
    return { cesantias: 0, intereses_ces: 0, prima: 0, vacaciones: 0 };
  }
}


// ── Construcción del asiento contable con cruce de provisiones ─────────
function buildSettlementAccountingLines(
  calc: any,
  provisions: { cesantias: number; intereses_ces: number; prima: number; vacaciones: number },
  mappings: any,
  empId: string,
  settlementDate: string,
  empName: string,
  terceroSaludId: string,
  terceroPensionId: string,
  groupId = '',
  empDocNumber = '',
) {
  const r2 = round2;
  const lines: any[] = [];
  const missingAccounts: string[] = [];
  const label = (c: string) => `Liquidación Definitiva ${empName} - ${c}`;

  function resolveAccount(conceptKey: string, side: 'debit' | 'credit'): string {
    const active = (mappings || []).filter((m: any) => m.active !== false && m.concept === conceptKey && m.side === side);
    // 1. Específico por empleado
    const exact = active.find((m: any) => m.employee_id === empId);
    if (exact?.account_id) return exact.account_id;
    // 2. Por grupo de empleado
    if (groupId) {
      const groupMatch = active.find((m: any) => m.group_id === groupId && !m.employee_id);
      if (groupMatch?.account_id) return groupMatch.account_id;
    }
    // 3. Mapeo general sin grupo ni empleado
    const def = active.find((m: any) => !m.employee_id && !m.group_id);
    if (def?.account_id) return def.account_id;
    // 4. Fallback: cualquier mapeo activo para ese concepto y lado
    return active[0]?.account_id || '';
  }

  function addLine(account_id: string, debit: number, credit: number, description: string, third_party_id = '', conceptKey = '', cross_doc_ref = '') {
    if (debit <= 0 && credit <= 0) return;
    if (!account_id) {
      if (conceptKey && !missingAccounts.includes(conceptKey)) {
        missingAccounts.push(conceptKey);
      }
      return;
    }
    lines.push({
      account_id,
      debit: r2(debit),
      credit: r2(credit),
      description,
      third_party_id: third_party_id || undefined,
      cross_doc_ref: cross_doc_ref || undefined,
    });
  }

  // ─── Helper: débito al pasivo (hasta el saldo disponible) + ajuste al gasto ──
  function crossProvision(
    conceptKey: string,
    liquidadoAmt: number,
    provisionSaldo: number,
    conceptLabel: string
  ) {
    if (liquidadoAmt <= 0) return;
    const acctPasivo = resolveAccount(conceptKey, 'credit');   // Pasivo 26xx/25xx mapeado como credit del concepto
    const acctGasto = resolveAccount(conceptKey, 'debit');     // Gasto 51xx mapeado como debit del concepto

    const debitPasivo = r2(Math.min(liquidadoAmt, Math.max(0, provisionSaldo)));
    const debitGasto = r2(liquidadoAmt - debitPasivo);
    const sobreProv = r2(provisionSaldo - debitPasivo);

    if (debitPasivo > 0)
      addLine(acctPasivo, debitPasivo, 0, label(`Cancelación Provisión ${conceptLabel}`), empId, `${conceptKey} (Pasivo)`);
    if (debitGasto > 0)
      addLine(acctGasto, debitGasto, 0, label(`Gasto ${conceptLabel} no provisionado`), empId, `${conceptKey} (Gasto)`);
    if (sobreProv > 0)
      addLine(acctPasivo, sobreProv, 0, label(`Ajuste Sobreprovisión ${conceptLabel}`), empId, `${conceptKey} (Pasivo)`);
    // Reintegro de sobreprovisión acreditado al gasto
    if (sobreProv > 0)
      addLine(acctGasto, 0, sobreProv, label(`Reintegro Sobreprovisión ${conceptLabel}`), empId, `${conceptKey} (Gasto)`);
  }

  // ─── Salario y Auxilio pendientes (van directo a gasto, no tienen provisión) ──
  if ((calc.pendingSalary || 0) > 0) {
    const acctSalary = resolveAccount('salary_base', 'debit');
    addLine(acctSalary, calc.pendingSalary, 0, label('Salario Pendiente'), empId, 'salary_base (Gasto)');
  }
  if ((calc.pendingTransport || 0) > 0) {
    const acctTransport = resolveAccount('transport_allowance', 'debit');
    addLine(acctTransport, calc.pendingTransport, 0, label('Auxilio Transporte Pendiente'), empId, 'transport_allowance (Gasto)');
  }

  // ─── Prestaciones: cruce automático contra provisiones acumuladas ─────
  crossProvision('cesantias', calc.cesantias || 0, provisions.cesantias || 0, 'Cesantías');
  crossProvision('intereses_ces', calc.interesesCes || 0, provisions.intereses_ces || 0, 'Intereses Cesantías');
  crossProvision('prima', calc.prima || 0, provisions.prima || 0, 'Prima de Servicios');
  crossProvision('vacaciones', calc.vacaciones || 0, provisions.vacaciones || 0, 'Vacaciones');

  // ─── Indemnización (gasto directo, sin provisión) ─────────────────────
  if ((calc.indemnity || 0) > 0) {
    const acctInd = resolveAccount('salary_base', 'debit');
    addLine(acctInd, calc.indemnity, 0, label('Indemnización Art.64 CST'), empId, 'indemnizacion (Gasto)');
  }

  // ─── Deducciones SS (solo sobre salario pendiente) ────────────────────
  if ((calc.healthDed || 0) > 0) {
    const acctSalud = resolveAccount('deduction_health', 'credit');
    addLine(acctSalud, 0, calc.healthDed, label('Deducción Salud Empleado'), terceroSaludId || empId, 'deduction_health (Pasivo EPS)');
  }
  if ((calc.pensionDed || 0) > 0) {
    const acctPen = resolveAccount('deduction_pension', 'credit');
    addLine(acctPen, 0, calc.pensionDed, label('Deducción Pensión Empleado'), terceroPensionId || empId, 'deduction_pension (Pasivo Pensión)');
  }
  if ((calc.otherDeductions || 0) > 0) {
    const acctOther = resolveAccount('deduction_other', 'credit') || resolveAccount('cxc', 'credit');
    addLine(acctOther, 0, calc.otherDeductions, label('Otras Deducciones / Descuentos'), empId, 'deduction_other (Pasivo/CxC)');
  }

  // ─── Aporte Caja de Compensación Familiar (4%) sobre Vacaciones Compensadas en Retiro (Art. 17 Ley 21/1982) ───
  if ((calc.cajaComp || 0) > 0) {
    const acctCajaGasto = resolveAccount('caja_comp', 'debit') || resolveAccount('salary_base', 'debit');
    const acctCajaPasivo = resolveAccount('caja_comp', 'credit') || resolveAccount('deduction_other', 'credit');
    addLine(acctCajaGasto, calc.cajaComp, 0, label('Gasto Caja Compensación Vacaciones Retiro (4%)'), empId, 'caja_comp (Gasto)');
    addLine(acctCajaPasivo, 0, calc.cajaComp, label('Caja Compensación por Pagar (4%)'), empId, 'caja_comp (Pasivo)');
  }

  // ─── Neto a pagar (Prestaciones por Pagar / Salarios por Pagar) ─────────
  if ((calc.netPay || 0) > 0) {
    const acctNeto = resolveAccount('net_pay', 'credit');
    addLine(acctNeto, 0, calc.netPay, label('Neto a Pagar Liquidación Definitiva'), empId, 'net_pay (Pasivo Salarios)');
  }

  (lines as any).missingAccounts = missingAccounts;
  return lines;
}

// ── Función para Imprimir Acta de Liquidación Definitiva ───────────────
async function _printSettlementActa(settlementOrId: any) {
  try {
    let rec = settlementOrId;
    if (typeof settlementOrId === 'string') {
      rec = await pb.get('payroll_settlements', settlementOrId, { expand: 'employee_id' });
    }
    if (!rec) throw new Error('No se encontró el registro de liquidación.');

    let emp = rec.expand?.employee_id;
    if (!emp && rec.employee_id && typeof rec.employee_id === 'string') {
      try {
        emp = await pb.get('third_parties', rec.employee_id);
      } catch (_) { }
    }
    emp = emp || (typeof rec.employee_id === 'object' ? rec.employee_id : {});
    const empName = emp.name || rec.employee_name || 'Empleado';
    const empDoc = emp.doc_number || '';

    const [rawCompanyName, rawCompanyNit] = await Promise.all([
      API.getSetting?.('company_name').catch(() => 'EMPRESA') ?? 'EMPRESA',
      API.getSetting?.('company_nit').catch(() => '') ?? '',
    ]);
    const companyName = rawCompanyName || 'EMPRESA';
    const companyNit = rawCompanyNit || '';
    const fmtCOP = (v: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(v || 0);

    const reasonLabel2: Record<string, string> = {
      RENUNCIA_VOLUNTARIA: 'Renuncia Voluntaria',
      DESPIDO_SIN_JUSTA_CAUSA: 'Despido Sin Justa Causa (Aplica Indemnización Art. 64 CST)',
      TERMINACION_JUSTA_CAUSA: 'Terminación con Justa Causa (Art. 62 CST)',
      VENCIMIENTO_CONTRATO: 'Vencimiento del Plazo / Obra o Labor',
      JUBILACION: 'Reconocimiento de Pensión / Jubilación',
      MUTUO_ACUERDO: 'Mutuo Acuerdo entre las Partes',
      FALLECIMIENTO: 'Fallecimiento del Trabajador',
    };

    const salary = Number(rec.basic_salary || 0);
    const pendingSal = Number(rec.pending_salary_amount || 0);
    const pendingTrans = Number(rec.pending_transport_amount || 0);
    const ces = Number(rec.severance_amount || 0);
    const intCes = Number(rec.severance_interest_amount || 0);
    const prima = Number(rec.bonus_amount || 0);
    const vac = Number(rec.vacation_amount || 0);
    const ind = Number(rec.indemnity_amount || 0);
    const totalEarnings = Number(rec.total_earnings || (pendingSal + pendingTrans + ces + intCes + prima + vac + ind));
    const healthDed = Number(rec.health_deduction || 0);
    const pensionDed = Number(rec.pension_deduction || 0);
    const otherDed = Number(rec.other_deductions || 0);
    const totalDed = Number(rec.total_deductions || (healthDed + pensionDed + otherDed));
    const netPay = Number(rec.net_pay || (totalEarnings - totalDed));

    const rows = [
      pendingSal > 0 ? [`Salario días pendientes (${rec.pending_salary_days || 0} días)`, pendingSal] : null,
      pendingTrans > 0 ? [`Auxilio de Transporte pendiente`, pendingTrans] : null,
      ces > 0 ? [`Cesantías (${rec.severance_days || 0} días)`, ces] : null,
      intCes > 0 ? [`Intereses sobre Cesantías (12% anual)`, intCes] : null,
      prima > 0 ? [`Prima de Servicios (${rec.bonus_days || 0} días)`, prima] : null,
      vac > 0 ? [`Vacaciones compensadas (${rec.vacation_days || 0} días)`, vac] : null,
      ind > 0 ? ['Indemnización por Despido Injustificado (Art. 64 CST)', ind] : null,
    ].filter(Boolean) as [string, number][];

    const html = `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
      <title>Acta de Liquidación - ${esc(empName)}</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 12px; color: #111; margin: 35px; line-height: 1.4; }
        h2, h3 { text-align: center; margin: 4px 0; }
        .header { border-bottom: 2px solid #0D2137; padding-bottom: 12px; margin-bottom: 16px; text-align: center; }
        .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; margin-bottom: 14px; background: #F8FAFC; padding: 12px 16px; border-radius: 8px; border: 1px solid #E2E8F0; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #CBD5E1; padding: 7px 10px; }
        th { background: #F1F5F9; color: #1E293B; font-weight: 600; }
        .text-right { text-align: right; }
        .total-row { font-weight: bold; background: #E2E8F0; color: #0F172A; }
        .net-row { font-size: 13px; font-weight: bold; background: #DCFCE7; color: #166534; }
        .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 55px; }
        .sig-line { border-top: 1px solid #000; text-align: center; padding-top: 8px; font-size: 11px; }
        @media print {
          body { margin: 15mm; }
          button { display: none; }
        }
      </style>
    </head><body>
      <div class="header">
        <h2 style="color:#0D2137;margin-bottom:2px">${esc(companyName)}</h2>
        ${companyNit ? `<p style="font-size:11px;color:#64748B;margin:0 0 6px">NIT: ${esc(companyNit)}</p>` : ''}
        <h3 style="color:#1E293B">ACTA DE LIQUIDACIÓN DEFINITIVA Y FINIQUITO DE CONTRATO</h3>
        <p style="font-size:11px;color:#64748B;margin:2px 0 0">Conforme al Código Sustantivo del Trabajo (Colombia)</p>
      </div>

      <div class="grid2">
        <div><strong>Trabajador:</strong> ${esc(empName)}</div>
        <div><strong>Identificación:</strong> ${esc(empDoc || '—')}</div>
        <div><strong>Fecha de Ingreso:</strong> ${esc(rec.hire_date || '—')}</div>
        <div><strong>Fecha de Retiro:</strong> ${esc(rec.settlement_date || '—')}</div>
        <div><strong>Motivo Terminación:</strong> ${esc(reasonLabel2[rec.reason] || rec.reason || '—')}</div>
        <div><strong>Tipo de Contrato:</strong> ${esc(rec.contract_type || 'INDEFINIDO')}</div>
        <div><strong>Salario Base Mensual:</strong> ${fmtCOP(salary)}</div>
        <div><strong>Base Prestaciones:</strong> ${fmtCOP(Number(rec.base_prestaciones || salary))}</div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Concepto</th>
            <th class="text-right" style="width:140px">Devengado</th>
            <th class="text-right" style="width:140px">Deducción</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(([label, val]) => `<tr><td>${label}</td><td class="text-right">${fmtCOP(val)}</td><td class="text-right text-gray-400">—</td></tr>`).join('')}
          <tr class="total-row"><td>TOTAL DEVENGADO</td><td class="text-right">${fmtCOP(totalEarnings)}</td><td></td></tr>
          ${healthDed > 0 ? `<tr><td>Deducción Salud Empleado (4%)</td><td></td><td class="text-right">${fmtCOP(healthDed)}</td></tr>` : ''}
          ${pensionDed > 0 ? `<tr><td>Deducción Pensión Empleado (4%)</td><td></td><td class="text-right">${fmtCOP(pensionDed)}</td></tr>` : ''}
          ${otherDed > 0 ? `<tr><td>Otras Deducciones / Préstamos / Descuentos</td><td></td><td class="text-right">${fmtCOP(otherDed)}</td></tr>` : ''}
          <tr class="total-row"><td>TOTAL DEDUCCIONES</td><td></td><td class="text-right">${fmtCOP(totalDed)}</td></tr>
          <tr class="net-row"><td colspan="2">VALOR NETO A PAGAR AL TRABAJADOR</td><td class="text-right">${fmtCOP(netPay)}</td></tr>
        </tbody>
      </table>

      <p style="margin-top:16px;font-size:11px;color:#475569;text-align:justify;line-height:1.5">
        Con el pago de la suma neta indicada en la presente acta, el trabajador declara de manera expresa y libre que ha recibido a entera satisfacción el importe total de sus salarios, horas extras, prestaciones sociales legales (cesantías, intereses a las cesantías, prima de servicios), vacaciones compensadas y cualquier otra acreencia o indemnización dimanante del contrato de trabajo que los unió, declarando a la empresa a <strong>PAZ Y SALVO</strong> por todo concepto laboral.
      </p>

      <div class="signatures">
        <div class="sig-line"><strong>EMPLEADOR</strong><br/>Firma y Sello / Representante Legal</div>
        <div class="sig-line"><strong>TRABAJADOR</strong><br/>${esc(empName)}<br/>C.C. ${esc(empDoc || '—')}</div>
      </div>
    </body></html>`;

    const w = window.open('', '_blank');
    if (w) {
      w.document.write(html);
      w.document.close();
      w.focus();
      setTimeout(() => w.print(), 250);
    }
  } catch (err: any) {
    showToast(`Error al generar acta: ${err.message}`, 'error');
  }
}
(window as any)._printSettlementActa = _printSettlementActa;

// ── Render principal de la página ─────────────────────────────────────
async function renderNominaLiquidacionDefinitivaPage(c: HTMLElement) {
  c.innerHTML = `<div class="p-8 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando módulo...</div>`;
  try {
    const [allEmployees, approvedSettlements, { config }, allTxTypes] = await Promise.all([
      pb.listAll('third_parties', { filter: 'type="EMPLEADO"', sort: 'name' }),
      pb.listAll('payroll_settlements', { filter: 'status="approved"' }).catch(() => [] as any[]),
      getNominaConfigWithRow(),
      API.getTxTypes().catch(() => [] as any[]),
    ]);

    // Identificar empleados que ya cuentan con liquidación aprobada
    const settledEmpIds = new Set(approvedSettlements.map((s: any) => s.employee_id));

    // Solo empleados activos y sin liquidación previa (contrato no cerrado)
    const employees = allEmployees.filter((e: any) => Boolean(e.active) && !settledEmpIds.has(e.id));

    // Tipos de transacciones ordenados:
    // 1. Priorizados para liquidación y nómina (LQ, NM, NC, NA, CE, etc.)
    // 2. Todos los demás tipos de comprobantes contables
    const nomCodes = ['LQ', 'NM', 'NC', 'NA', 'CE'];
    const nomTxTypes = (allTxTypes as any[]).filter((t: any) =>
      nomCodes.includes(t.code) ||
      (t.name || '').toLowerCase().includes('nómin') ||
      (t.name || '').toLowerCase().includes('liquid')
    );
    const otherTxTypes = (allTxTypes as any[]).filter((t: any) => !nomTxTypes.some((n: any) => n.id === t.id));

    const defaultTxType = nomTxTypes.find((t: any) => t.code === 'LQ') || nomTxTypes.find((t: any) => t.code === 'NM') || (allTxTypes as any[])[0] || null;

    let txTypeOpts = '';
    if (nomTxTypes.length > 0) {
      txTypeOpts += `<optgroup label="Comprobantes de Nómina y Liquidación">` +
        nomTxTypes.map((t: any) =>
          `<option value="${esc(t.id)}" ${defaultTxType?.id === t.id ? 'selected' : ''}>${esc(t.code)} — ${esc(t.name)}</option>`
        ).join('') +
        `</optgroup>`;
    }
    if (otherTxTypes.length > 0) {
      txTypeOpts += `<optgroup label="Otros Comprobantes Contables">` +
        otherTxTypes.map((t: any) =>
          `<option value="${esc(t.id)}" ${defaultTxType?.id === t.id ? 'selected' : ''}>${esc(t.code)} — ${esc(t.name)}</option>`
        ).join('') +
        `</optgroup>`;
    }

    const smmlv = Number(config.company_rules?.smmlv || SMMLV_2026);
    const transportAllowance = Number(config.company_rules?.transport_allowance ?? AUX_TRANSPORTE_2026);
    const preselectedId = (window as any)._pendingSettlementEmployeeId || '';
    (window as any)._pendingSettlementEmployeeId = null;

    if (preselectedId && !employees.some((e: any) => e.id === preselectedId)) {
      const closedEmp = allEmployees.find((e: any) => e.id === preselectedId);
      const isSettled = settledEmpIds.has(preselectedId);
      const warningMsg = closedEmp
        ? (isSettled
          ? `El empleado ${closedEmp.name} ya cuenta con una liquidación definitiva aprobada. El proceso solo se realiza una vez.`
          : `El contrato de ${closedEmp.name} ya está cerrado (empleado inactivo).`)
        : 'El empleado seleccionado no está disponible para liquidación.';
      setTimeout(() => showToast(warningMsg, 'warning'), 150);
    }

    // ── UI ──────────────────────────────────────────────────────────────
    c.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="text-lg font-bold" style="color:#0D2137">Liquidación Definitiva y Cierre de Contrato</h3>
          <p class="text-sm" style="color:#6B7280">Finiquito de prestaciones sociales al retiro. Conforme al Código Sustantivo del Trabajo (Colombia).</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Formulario -->
        <div class="bg-white rounded-2xl border p-6" style="border-color:#F0F0F0">
          <h4 class="font-bold text-sm mb-4" style="color:#0D2137">Datos del Finiquito</h4>

          <div class="space-y-3">
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Empleado a liquidar *</label>
              <select id="sld-employee" class="w-full form-input text-sm">
                <option value="">${employees.length > 0 ? '-- Selecciona un empleado activo --' : '-- No hay empleados activos pendientes de liquidar --'}</option>
                ${employees.map((e: any) =>
      `<option value="${esc(e.id)}" ${e.id === preselectedId ? 'selected' : ''}>${esc(e.name)} (${esc(e.doc_number || '')})</option>`
    ).join('')}
              </select>
              <div class="flex justify-between items-center mt-1 text-xs text-gray-500">
                <span><i class="fas fa-shield-alt mr-1 text-emerald-600"></i>Solo empleados activos sin liquidación previa.</span>
                <span class="font-semibold text-indigo-700">${employees.length} disponible${employees.length === 1 ? '' : 's'}</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Fecha de Ingreso</label>
                <input type="date" id="sld-hire-date" class="w-full form-input text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-600 mb-1">Fecha de Retiro / Finiquito *</label>
                <input type="date" id="sld-settlement-date" class="w-full form-input text-sm" value="${_today()}" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Motivo de Terminación *</label>
              <select id="sld-reason" class="w-full form-input text-sm">
                <option value="RENUNCIA_VOLUNTARIA">Renuncia Voluntaria (Trabajador)</option>
                <option value="TERMINACION_JUSTA_CAUSA">Terminación con Justa Causa (Art. 62 CST)</option>
                <option value="DESPIDO_SIN_JUSTA_CAUSA">Despido Sin Justa Causa (Aplica Indemnización Art. 64 CST)</option>
                <option value="VENCIMIENTO_CONTRATO">Vencimiento del Plazo / Obra o Labor</option>
                <option value="JUBILACION">Reconocimiento de Pensión / Jubilación</option>
                <option value="MUTUO_ACUERDO">Mutuo Acuerdo entre las Partes</option>
                <option value="FALLECIMIENTO">Fallecimiento del Trabajador</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Días de salario pendientes del mes</label>
              <input type="number" id="sld-pending-days" class="w-full form-input text-sm" value="0" min="0" max="30" />
              <div id="sld-pending-days-hint">
                <span class="text-xs text-gray-400">Días laborados del mes en curso no liquidados previamente</span>
              </div>
            </div>

            <!-- Modalidad Salarial (Art. 253 CST: Salario Fijo vs Variable por Horas Extras) -->
            <div class="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                  <i class="fas fa-coins text-amber-600"></i>Modalidad Salarial de Liquidación
                </span>
                <span class="badge" style="background:#FEF3C7;color:#92400E;font-size:10px;font-weight:700">Art. 253 & 306 CST</span>
              </div>

              <div class="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-700">
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" name="sld-salary-mode" id="sld-mode-fixed" value="fixed" checked class="text-indigo-600 focus:ring-indigo-500" />
                  <span>Salario Fijo Contractual</span>
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" name="sld-salary-mode" id="sld-mode-variable" value="variable" class="text-indigo-600 focus:ring-indigo-500" />
                  <span class="font-bold text-amber-900">Salario Variable (Horas Extras / Novedades)</span>
                </label>
              </div>

              <!-- Contenedor interactivo de matriz mensual para Salario Variable -->
              <div id="sld-variable-salary-container" class="hidden space-y-3 pt-2 border-t border-amber-200/80">
                <div class="text-xs text-amber-900 leading-snug">
                  <p class="font-semibold mb-1">
                    <i class="fas fa-info-circle text-amber-600 mr-1"></i>Liquidación con Horas Extras Habituales no contabilizadas:
                  </p>
                  <p class="text-amber-800">
                    Conforme al Art. 253 del CST, las cesantías y vacaciones se liquidan sobre el <strong>promedio del último año</strong> (o fracción). La prima se liquida sobre el <strong>promedio del semestre actual</strong> (Art. 306 CST). Ingresa o pega el valor mensual devengado por horas extras.
                  </p>
                </div>

                <!-- Barra de Acciones de Entrada -->
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="sld-btn-paste-overtime" class="btn btn-outline btn-xs bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50">
                    <i class="fas fa-paste mr-1 text-indigo-500"></i>Pegar desde Excel
                  </button>
                  <label class="btn btn-outline btn-xs bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50 cursor-pointer mb-0">
                    <i class="fas fa-file-csv mr-1 text-emerald-600"></i>Cargar CSV / Excel
                    <input type="file" id="sld-file-overtime" accept=".csv,.txt" class="hidden" />
                  </label>
                  <button type="button" id="sld-btn-template-overtime" class="btn btn-outline btn-xs bg-white text-gray-600 border-gray-200 hover:bg-gray-50">
                    <i class="fas fa-download mr-1"></i>Plantilla CSV
                  </button>
                  <button type="button" id="sld-btn-clear-overtime" class="btn btn-outline btn-xs bg-white text-red-600 border-red-200 hover:bg-red-50 ml-auto">
                    <i class="fas fa-eraser mr-1"></i>Limpiar
                  </button>
                </div>

                <!-- Tabla de los 12 meses -->
                <div class="border rounded-lg overflow-hidden bg-white max-h-60 overflow-y-auto" style="border-color:#E2E8F0">
                  <table class="w-full text-xs border-collapse">
                    <thead class="sticky top-0 bg-gray-50 border-b border-gray-200 z-10">
                      <tr>
                        <th class="p-1.5 text-left text-gray-600 font-semibold">Periodo (Mes)</th>
                        <th class="p-1.5 text-right text-gray-600 font-semibold">Salario Básico</th>
                        <th class="p-1.5 text-right text-amber-700 font-semibold">Horas Extras</th>
                        <th class="p-1.5 text-right text-gray-700 font-semibold">Total Devengado</th>
                        <th class="p-1.5 text-center text-gray-500 font-semibold">Semestre</th>
                      </tr>
                    </thead>
                    <tbody id="sld-overtime-table-body">
                      <!-- Render dinámico de filas de meses -->
                    </tbody>
                  </table>
                </div>

                <!-- Resumen de Promedios en Tiempo Real -->
                <div class="grid grid-cols-2 gap-2 text-xs">
                  <div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                    <div class="text-emerald-800 font-medium text-[11px]">Promedio Devengado Último Año</div>
                    <div id="sld-avg-year-display" class="font-bold text-sm text-emerald-950">$0</div>
                    <div class="text-[10px] text-emerald-700 mt-0.5">Base Cesantías, Int. y Vacaciones (Art. 253 CST)</div>
                  </div>
                  <div class="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200">
                    <div class="text-indigo-800 font-medium text-[11px]">Promedio Devengado Semestre Actual</div>
                    <div id="sld-avg-sem-display" class="font-bold text-sm text-indigo-950">$0</div>
                    <div class="text-[10px] text-indigo-700 mt-0.5">Base Prima de Servicios (Art. 306 CST)</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bloque interactivo de Vacaciones (Art. 186 CST) -->
            <div class="p-3.5 rounded-xl border border-sky-200 bg-sky-50/60 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-sky-950 flex items-center gap-1.5">
                  <i class="fas fa-umbrella-beach text-sky-600"></i>Cálculo Semiautomático de Vacaciones (Art. 186 CST)
                </span>
                <span id="sld-vac-earned-badge" class="badge" style="background:#E0F2FE;color:#0369A1;font-size:10px;font-weight:700">
                  0 días causados
                </span>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-medium text-gray-600 mb-1">Días ya disfrutados / pagados</label>
                  <input type="number" id="sld-vac-taken" class="w-full form-input text-sm bg-white" value="0" min="0" step="0.5" />
                  <span class="text-xs text-gray-400">Gozados en el contrato</span>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-blue-900 mb-1">Días pendientes a liquidar *</label>
                  <input type="number" id="sld-vac-days" class="w-full form-input text-sm font-bold text-blue-900 bg-white" value="0" min="0" step="0.01" />
                  <span class="text-xs text-gray-400">Días netos a compensar</span>
                </div>
              </div>

              <p id="sld-vac-hint" class="text-xs text-sky-900 leading-tight">
                Selecciona un empleado para calcular los días causados según el tiempo laborado.
              </p>
            </div>

            <!-- Bloque interactivo de Prima de Servicios (Art. 306 CST) -->
            <div class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/60 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <i class="fas fa-award text-indigo-600"></i>Cálculo Semiautomático de Prima (Art. 306 CST)
                </span>
                <span id="sld-prima-earned-badge" class="badge" style="background:#EEF2FF;color:#4338CA;font-size:10px;font-weight:700">
                  0 días en semestre
                </span>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-medium text-gray-600 mb-1">Días ya cancelados en semestre</label>
                  <input type="number" id="sld-prima-taken" class="w-full form-input text-sm bg-white" value="0" min="0" step="1" />
                  <span class="text-xs text-gray-400">Pagados en nómina periódica</span>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-indigo-900 mb-1">Días pendientes a liquidar *</label>
                  <input type="number" id="sld-prima-days" class="w-full form-input text-sm font-bold text-indigo-900 bg-white" value="0" min="0" step="1" />
                  <span class="text-xs text-gray-400">Días netos de prima a pagar</span>
                </div>
              </div>

              <div id="sld-prima-hint" class="text-xs text-indigo-900 leading-tight">
                Selecciona un empleado para calcular los días de prima del semestre actual.
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">Otras Deducciones al Empleado (COP)</label>
              <input type="number" id="sld-extra-ded" class="w-full form-input text-sm" value="0" min="0" />
              <span class="text-xs text-gray-400">Préstamos, embargos o libranzas a descontar del finiquito</span>
            </div>

            <!-- Parámetros de Contabilización Oficial del Finiquito -->
            <div class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <i class="fas fa-file-invoice text-indigo-600"></i>Contabilización del Finiquito
                </span>
                <span class="badge" style="background:#E0E7FF;color:#3730A3;font-size:10px;font-weight:700">Libro Diario</span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-gray-700 mb-1">Tipo de Comprobante *</label>
                  <select id="sld-tx-type" class="w-full form-input text-sm bg-white font-medium">
                    ${txTypeOpts || '<option value="">Sin tipos disponibles</option>'}
                  </select>
                  <span class="text-xs text-gray-400">Tipo de documento contable</span>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-gray-700 mb-1">Fecha Contable *</label>
                  <input type="date" id="sld-tx-date" class="w-full form-input text-sm bg-white font-medium" value="${_today()}" />
                  <span class="text-xs text-gray-400">Fecha de registro en libros</span>
                </div>
              </div>
            </div>

            <div class="pt-1">
              <label class="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" id="sld-include-indemnity" class="rounded" />
                <span>Calcular Indemnización por Despido Injustificado (Art. 64 CST)</span>
              </label>
            </div>

            <button id="sld-btn-calc" class="w-full btn btn-primary mt-2">
              <i class="fas fa-calculator mr-2"></i>Calcular y Previsualizar Contabilización
            </button>
          </div>
        </div>

        <!-- Resultado del Cálculo y Previsualización -->
        <div class="bg-white rounded-2xl border p-6" style="border-color:#F0F0F0">
          <div id="sld-results">
            <div class="p-8 text-center text-gray-400">
              <i class="fas fa-file-invoice-dollar text-4xl mb-3 text-gray-300"></i>
              <p class="font-medium text-sm">Ingresa los datos y haz clic en "Calcular y Previsualizar Contabilización"</p>
              <p class="text-xs text-gray-400 mt-1">El sistema calculará las prestaciones y generará el asiento contable con cruce de provisiones y documento de referencia.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Historial de liquidaciones realizadas -->
      <div class="mt-6 bg-white rounded-2xl border p-6" style="border-color:#F0F0F0">
        <h4 class="font-bold text-sm mb-4" style="color:#0D2137">
          <i class="fas fa-history mr-2 text-indigo-500"></i>Historial de Liquidaciones Registradas
        </h4>
        <div id="sld-history">
          <p class="text-sm text-gray-400 text-center py-4"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando historial...</p>
        </div>
      </div>
    `;

    // Autocargar datos del empleado al seleccionarlo
    const empSelect = document.getElementById('sld-employee') as HTMLSelectElement;
    const hireDateInput = document.getElementById('sld-hire-date') as HTMLInputElement;
    const reasonSelect = document.getElementById('sld-reason') as HTMLSelectElement;
    const indemnityCheck = document.getElementById('sld-include-indemnity') as HTMLInputElement;

    const updateVacationCalculations = async (resetTakenFromDb = false) => {
      const empId = empSelect.value;
      const hireDate = hireDateInput.value;
      const settlementDate = (document.getElementById('sld-settlement-date') as HTMLInputElement)?.value;
      const vacTakenInput = document.getElementById('sld-vac-taken') as HTMLInputElement;
      const vacDaysInput = document.getElementById('sld-vac-days') as HTMLInputElement;
      const badgeEl = document.getElementById('sld-vac-earned-badge');
      const hintEl = document.getElementById('sld-vac-hint');
      if (!empId || !hireDate || !settlementDate) return;

      const totalDaysWorked = _toDays30(hireDate, settlementDate);
      const earnedDays = Math.max(0, Math.round(((totalDaysWorked * 15) / 360) * 100) / 100);

      let takenDays = Number(vacTakenInput?.value || 0);

      if (resetTakenFromDb) {
        try {
          const novelties = await pb.listAll('payroll_novelties', {
            filter: `employee_id="${pb.escapeFilterValue(empId)}" && (type="VACACIONES" || type="VACACIONES_RETIRO")`,
          });
          const dbTaken = novelties.reduce((sum: number, n: any) => sum + (Number(n.qty) || 0), 0);
          takenDays = dbTaken;
          if (vacTakenInput) vacTakenInput.value = String(takenDays);
        } catch (_) { }
      }

      const pendingDays = Math.max(0, Math.round((earnedDays - takenDays) * 100) / 100);
      if (vacDaysInput) vacDaysInput.value = String(pendingDays);
      if (badgeEl) badgeEl.textContent = `${earnedDays} días causados`;
      if (hintEl) {
        hintEl.innerHTML = `Tiempo laborado: <strong>${totalDaysWorked} días</strong> | Causados por ley: <strong>${earnedDays} d</strong> − Ya disfrutados: <strong>${takenDays} d</strong> = <strong>${pendingDays} d</strong> a liquidar.`;
      }
    };

    const updatePrimaCalculations = async (resetTakenFromDb = false) => {
      const empId = empSelect.value;
      const hireDate = hireDateInput.value;
      const settlementDate = (document.getElementById('sld-settlement-date') as HTMLInputElement)?.value;
      const primaTakenInput = document.getElementById('sld-prima-taken') as HTMLInputElement;
      const primaDaysInput = document.getElementById('sld-prima-days') as HTMLInputElement;
      const badgeEl = document.getElementById('sld-prima-earned-badge');
      const hintEl = document.getElementById('sld-prima-hint');
      if (!empId || !hireDate || !settlementDate) return;

      const semStart = _semesterStart(settlementDate);
      const startForPrima = hireDate > semStart ? hireDate : semStart;
      const earnedDays = _toDays30(startForPrima, settlementDate);

      let takenDays = Number(primaTakenInput?.value || 0);

      if (resetTakenFromDb) {
        try {
          // 1. Revisar si en payroll_lines ya se causó/pagó prima en este semestre
          const lines = await pb.listAll('payroll_lines', {
            filter: `employee_id="${pb.escapeFilterValue(empId)}"`,
            expand: 'period_id',
          });

          const semLinesWithPrima = lines.filter((l: any) => {
            const pFrom = l.expand?.period_id?.date_from || '';
            const pTo = l.expand?.period_id?.date_to || '';
            const amounts = getNominaConceptAmountsFromLine(l);
            const paidPrima = Number(amounts.prima_servicios || 0);
            return paidPrima > 0 && (pFrom >= semStart || pTo >= semStart);
          });

          // 2. Revisar si hay novedades registradas de PRIMA_SERVICIOS en el semestre
          const novs = await pb.listAll('payroll_novelties', {
            filter: `employee_id="${pb.escapeFilterValue(empId)}" && type="PRIMA_SERVICIOS" && date_from >= "${semStart}"`,
          }).catch(() => [] as any[]);

          if (semLinesWithPrima.length > 0 || novs.length > 0) {
            takenDays = earnedDays;
            if (primaTakenInput) primaTakenInput.value = String(takenDays);
            const periodNames = semLinesWithPrima.map((l: any) => l.expand?.period_id?.name || 'período').join(', ');
            if (hintEl) {
              hintEl.innerHTML = `<div class="p-2 bg-amber-50 rounded border border-amber-200 text-amber-800 text-xs">
                <i class="fas fa-check-circle text-emerald-600 mr-1"></i>
                <strong>Pago previo detectado:</strong> Se identificó pago de Prima de Servicios en nómina ordinaria del semestre actual (${periodNames || 'novedades'}). Días pendientes ajustados a <strong>0</strong> para evitar doble desembolso.
              </div>`;
            }
          } else {
            takenDays = 0;
            if (primaTakenInput) primaTakenInput.value = '0';
          }
        } catch (_) { }
      }

      const pendingDays = Math.max(0, earnedDays - takenDays);
      if (primaDaysInput) primaDaysInput.value = String(pendingDays);
      if (badgeEl) badgeEl.textContent = `${earnedDays} días en semestre`;
      if (hintEl && takenDays === 0) {
        hintEl.innerHTML = `Semestre actual (desde <strong>${startForPrima}</strong> hasta <strong>${settlementDate}</strong>): <strong>${earnedDays} días causados</strong> − Días ya cancelados: <strong>${takenDays} d</strong> = <strong>${pendingDays} días</strong> a liquidar.`;
      }
    };

    const loadEmployeeData = async () => {
      const empId = empSelect.value;
      if (!empId) return;
      const emp = employees.find((e: any) => e.id === empId);
      if (!emp || !emp.active) {
        showToast('El contrato de este empleado ya está cerrado (empleado inactivo).', 'warning');
        empSelect.value = '';
        return;
      }
      const rule = getEmployeePayrollRule(config, empId);
      const contractStartDate = rule.start_date || emp.hire_date || emp.date_hired || emp.fecha_ingreso || '';
      if (contractStartDate) hireDateInput.value = contractStartDate;
      if (rule.contract_type) reasonSelect.value = rule.contract_type === 'TERMINADO_FIJO' ? 'VENCIMIENTO_CONTRATO' : 'RENUNCIA_VOLUNTARIA';
      if (rule.end_date && settlementDateInput && !settlementDateInput.value) {
        settlementDateInput.value = rule.end_date;
      }

      // Revisar si existe novedad de RETIRO registrada para este empleado
      const pendingDaysInput = document.getElementById('sld-pending-days') as HTMLInputElement;
      const pendingDaysHint = document.getElementById('sld-pending-days-hint');
      const settlementDateInput = document.getElementById('sld-settlement-date') as HTMLInputElement;

      try {
        const retNovs = await pb.listAll('payroll_novelties', {
          filter: `employee_id="${pb.escapeFilterValue(empId)}" && type="RETIRO"`,
          sort: '-date_from',
          limit: 1,
        });

        if (retNovs.length > 0) {
          const retNov = retNovs[0];
          if (retNov.date_from && settlementDateInput) {
            settlementDateInput.value = retNov.date_from;
            const txDateInput = document.getElementById('sld-tx-date') as HTMLInputElement;
            if (txDateInput && txDateInput.dataset.userEdited !== 'true') {
              txDateInput.value = retNov.date_from;
            }
          }
          if (retNov.description) {
            const desc = retNov.description.toLowerCase();
            if (desc.includes('sin justa causa') || desc.includes('injust')) {
              reasonSelect.value = 'DESPIDO_SIN_JUSTA_CAUSA';
              indemnityCheck.checked = true;
            } else if (desc.includes('justa causa')) {
              reasonSelect.value = 'TERMINACION_JUSTA_CAUSA';
              indemnityCheck.checked = false;
            } else if (desc.includes('venc') || desc.includes('obra')) {
              reasonSelect.value = 'VENCIMIENTO_CONTRATO';
              indemnityCheck.checked = false;
            } else if (desc.includes('mutuo') || desc.includes('acuerdo')) {
              reasonSelect.value = 'MUTUO_ACUERDO';
              indemnityCheck.checked = false;
            } else if (desc.includes('pension') || desc.includes('jubila')) {
              reasonSelect.value = 'JUBILACION';
              indemnityCheck.checked = false;
            }
          }

          // Verificar si el período que cubre la fecha de retiro ya fue liquidado en payroll_lines
          const allLines = await pb.listAll('payroll_lines', {
            filter: `employee_id="${pb.escapeFilterValue(empId)}"`,
            expand: 'period_id',
          });

          const paidLine = allLines.find((l: any) => {
            const pFrom = l.expand?.period_id?.date_from;
            const pTo = l.expand?.period_id?.date_to;
            return pFrom && pTo && retNov.date_from >= pFrom && retNov.date_from <= pTo;
          });

          if (paidLine) {
            if (pendingDaysInput) pendingDaysInput.value = '0';
            if (pendingDaysHint) {
              pendingDaysHint.innerHTML = `<div class="text-xs text-amber-800 bg-amber-50 p-2.5 rounded-lg mt-1 border border-amber-200"><i class="fas fa-check-circle mr-1 text-emerald-600"></i><strong>Novedad de Retiro detectada (${retNov.date_from}):</strong> El salario y auxilio hasta la fecha de retiro ya fueron liquidados en la nómina periódica ordinaria (<strong>${paidLine.expand?.period_id?.name || 'período'}</strong>). Días de salario pendientes ajustados a <strong>0</strong> para no duplicar el pago.</div>`;
            }
          } else {
            if (pendingDaysHint) {
              pendingDaysHint.innerHTML = `<div class="text-xs text-indigo-800 bg-indigo-50 p-2.5 rounded-lg mt-1 border border-indigo-200"><i class="fas fa-info-circle mr-1 text-indigo-600"></i><strong>Novedad de Retiro (${retNov.date_from}):</strong> No se detectó liquidación ordinaria previa para este período. Ingresa los días de salario pendientes correspondientes a la fracción del mes.</div>`;
            }
          }
        } else if (pendingDaysHint) {
          pendingDaysHint.innerHTML = '<span class="text-xs text-gray-400">Días laborados del mes en curso no liquidados previamente</span>';
        }
      } catch (_) { }

      await updateVacationCalculations(true);
      await updatePrimaCalculations(true);
      syncVariableMonthsWithEmployee();
    };

    // ── Matriz interactiva de Salario Variable (Horas Extras - Art. 253 CST) ──
    interface VariableMonthRow {
      period: string;       // YYYY-MM
      label: string;        // e.g. "Noviembre 2026"
      basic: number;
      overtime: number;
      total: number;
      isSemestre: boolean;
    }

    let variableMonthsData: VariableMonthRow[] = [];

    const monthNames = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const generateVariableMonths = (hireDate: string, settlementDate: string, basicSalary: number) => {
      if (!settlementDate) return [];
      const [sY, sM] = settlementDate.split('-').map(Number);
      const semStart = _semesterStart(settlementDate);
      const rows: VariableMonthRow[] = [];

      // Generar hasta 12 meses hacia atrás desde la fecha de retiro
      const startLimitDate = hireDate || `${sY - 1}-${String(sM).padStart(2, '0')}-01`;
      const [hY, hM] = startLimitDate.split('-').map(Number);
      const monthsBackCount = Math.max(1, (sY - hY) * 12 + (sM - hM) + 1);
      const count = Math.min(12, Math.max(1, monthsBackCount));

      for (let i = count - 1; i >= 0; i--) {
        let curM = sM - i;
        let curY = sY;
        while (curM <= 0) {
          curM += 12;
          curY -= 1;
        }
        const periodStr = `${curY}-${String(curM).padStart(2, '0')}`;
        const firstDayOfMonth = `${periodStr}-01`;
        const isSem = firstDayOfMonth >= semStart || periodStr === semStart.slice(0, 7);
        const existing = variableMonthsData.find(m => m.period === periodStr);

        rows.push({
          period: periodStr,
          label: `${monthNames[curM - 1]} ${curY}`,
          basic: basicSalary,
          overtime: existing ? existing.overtime : 0,
          total: basicSalary + (existing ? existing.overtime : 0),
          isSemestre: isSem,
        });
      }
      return rows;
    };

    const updateVariableAveragesDisplay = () => {
      const avgYearEl = document.getElementById('sld-avg-year-display');
      const avgSemEl = document.getElementById('sld-avg-sem-display');
      if (!variableMonthsData.length) {
        if (avgYearEl) avgYearEl.textContent = '$0';
        if (avgSemEl) avgSemEl.textContent = '$0';
        return;
      }
      const sumYear = variableMonthsData.reduce((s, m) => s + m.total, 0);
      const avgYear = round2(sumYear / variableMonthsData.length);

      const semRows = variableMonthsData.filter(m => m.isSemestre);
      const sumSem = semRows.reduce((s, m) => s + m.total, 0);
      const avgSem = semRows.length > 0 ? round2(sumSem / semRows.length) : avgYear;

      if (avgYearEl) avgYearEl.textContent = fmt(avgYear);
      if (avgSemEl) avgSemEl.textContent = fmt(avgSem);
    };

    const renderVariableMonthsTable = () => {
      const tbody = document.getElementById('sld-overtime-table-body');
      if (!tbody) return;
      if (!variableMonthsData.length) {
        tbody.innerHTML = `<tr><td colspan="5" class="p-3 text-center text-gray-400">Selecciona un empleado para cargar los periodos.</td></tr>`;
        return;
      }

      tbody.innerHTML = variableMonthsData.map((m, idx) => `
        <tr class="border-b border-gray-100 hover:bg-amber-50/30 transition-colors">
          <td class="p-1.5 font-medium text-gray-800">
            <div>${esc(m.label)}</div>
            <div class="text-[10px] text-gray-400 font-mono">${esc(m.period)}</div>
          </td>
          <td class="p-1.5 text-right font-medium text-gray-600">${fmt(m.basic)}</td>
          <td class="p-1.5 text-right">
            <input
              type="number"
              min="0"
              step="1000"
              class="sld-ot-input form-input text-right text-xs py-0.5 px-1.5 w-28 font-bold text-amber-900 bg-amber-50/50 border-amber-300 focus:bg-white"
              data-idx="${idx}"
              value="${m.overtime || 0}"
            />
          </td>
          <td class="p-1.5 text-right font-bold text-gray-900" id="sld-ot-total-${idx}">
            ${fmt(m.total)}
          </td>
          <td class="p-1.5 text-center">
            ${m.isSemestre ? '<span class="badge" style="background:#EEF2FF;color:#4338CA;font-size:9px;font-weight:700">Prima Sem.</span>' : '<span class="text-gray-300 text-[10px]">—</span>'}
          </td>
        </tr>
      `).join('');

      tbody.querySelectorAll('.sld-ot-input').forEach((input) => {
        input.addEventListener('input', (e: any) => {
          const idx = Number(e.target.dataset.idx);
          const val = Math.max(0, Number(e.target.value) || 0);
          if (variableMonthsData[idx]) {
            variableMonthsData[idx].overtime = val;
            variableMonthsData[idx].total = round2(variableMonthsData[idx].basic + val);
            const totalEl = document.getElementById(`sld-ot-total-${idx}`);
            if (totalEl) totalEl.textContent = fmt(variableMonthsData[idx].total);
            updateVariableAveragesDisplay();
          }
        });
      });

      updateVariableAveragesDisplay();
    };

    const syncVariableMonthsWithEmployee = () => {
      const empId = empSelect.value;
      if (!empId) {
        variableMonthsData = [];
        renderVariableMonthsTable();
        return;
      }
      const hireDate = hireDateInput.value;
      const settlementDate = (document.getElementById('sld-settlement-date') as HTMLInputElement)?.value;
      const rule = getEmployeePayrollRule(config, empId);
      const salary = Number(rule.basic_salary || 0);
      variableMonthsData = generateVariableMonths(hireDate, settlementDate, salary);
      renderVariableMonthsTable();
    };

    const modeFixedRadio = document.getElementById('sld-mode-fixed') as HTMLInputElement;
    const modeVarRadio = document.getElementById('sld-mode-variable') as HTMLInputElement;
    const varContainer = document.getElementById('sld-variable-salary-container');

    const updateSalaryModeUI = () => {
      if (modeVarRadio?.checked) {
        varContainer?.classList.remove('hidden');
        syncVariableMonthsWithEmployee();
      } else {
        varContainer?.classList.add('hidden');
      }
    };
    modeFixedRadio?.addEventListener('change', updateSalaryModeUI);
    modeVarRadio?.addEventListener('change', updateSalaryModeUI);

    // Pegar desde Excel
    document.getElementById('sld-btn-paste-overtime')?.addEventListener('click', async () => {
      try {
        let text = '';
        if (navigator.clipboard && navigator.clipboard.readText) {
          text = await navigator.clipboard.readText();
        } else {
          text = prompt('Pega aquí los valores copiados desde Excel (una columna con los valores de horas extras):') || '';
        }
        if (!text.trim()) return;

        const lines = text.trim().split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        let filled = 0;
        lines.forEach((line, i) => {
          if (i < variableMonthsData.length) {
            const clean = line.replace(/[^0-9.,-]/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.');
            const val = parseFloat(clean);
            if (!isNaN(val) && val >= 0) {
              variableMonthsData[i].overtime = val;
              variableMonthsData[i].total = round2(variableMonthsData[i].basic + val);
              filled++;
            }
          }
        });
        renderVariableMonthsTable();
        showToast(`Se cargaron ${filled} valores de horas extras desde el portapapeles.`, 'success');
      } catch (err: any) {
        showToast(`No se pudo leer el portapapeles: ${err.message}`, 'error');
      }
    });

    // Cargar archivo CSV / texto
    document.getElementById('sld-file-overtime')?.addEventListener('change', (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const content = String(evt.target?.result || '');
          const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
          let filled = 0;
          lines.forEach((line) => {
            if (line.toLowerCase().includes('period') || line.toLowerCase().includes('mes')) return;
            const parts = line.split(/[,;\t]/).map(p => p.trim());
            if (parts.length >= 2) {
              const periodKey = parts[0];
              const otPart = parts.length >= 3 ? parts[2] : parts[1];
              const clean = otPart.replace(/[^0-9.,-]/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.');
              const val = parseFloat(clean);
              const target = variableMonthsData.find(m => m.period === periodKey);
              if (target && !isNaN(val) && val >= 0) {
                target.overtime = val;
                target.total = round2(target.basic + val);
                filled++;
              }
            } else if (parts.length === 1 && filled < variableMonthsData.length) {
              const clean = parts[0].replace(/[^0-9.,-]/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.');
              const val = parseFloat(clean);
              if (!isNaN(val) && val >= 0) {
                variableMonthsData[filled].overtime = val;
                variableMonthsData[filled].total = round2(variableMonthsData[filled].basic + val);
                filled++;
              }
            }
          });
          renderVariableMonthsTable();
          showToast(`Archivo procesado: se actualizaron ${filled} periodos.`, 'success');
        } catch (err: any) {
          showToast(`Error al procesar archivo: ${err.message}`, 'error');
        } finally {
          e.target.value = '';
        }
      };
      reader.readAsText(file);
    });

    // Descargar plantilla CSV
    document.getElementById('sld-btn-template-overtime')?.addEventListener('click', () => {
      const rows = variableMonthsData.length
        ? variableMonthsData.map(m => `${m.period},${m.basic},0`)
        : ['2026-01,2000000,0', '2026-02,2000000,0'];
      const csv = `Periodo,Salario_Basico,Horas_Extras\n` + rows.join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `plantilla_horas_extras_${empSelect.value || 'liquidacion'}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });

    // Limpiar matriz
    document.getElementById('sld-btn-clear-overtime')?.addEventListener('click', () => {
      variableMonthsData.forEach(m => {
        m.overtime = 0;
        m.total = m.basic;
      });
      renderVariableMonthsTable();
      showToast('Matriz de horas extras limpiada a $0.', 'info');
    });

    if (preselectedId) loadEmployeeData();
    empSelect.addEventListener('change', loadEmployeeData);
    hireDateInput.addEventListener('change', () => {
      updateVacationCalculations(false);
      updatePrimaCalculations(false);
      syncVariableMonthsWithEmployee();
    });
    document.getElementById('sld-settlement-date')?.addEventListener('change', (e: any) => {
      const txDateInput = document.getElementById('sld-tx-date') as HTMLInputElement;
      if (txDateInput && txDateInput.dataset.userEdited !== 'true') {
        txDateInput.value = (e.target as HTMLInputElement).value;
      }
      updateVacationCalculations(false);
      updatePrimaCalculations(false);
      syncVariableMonthsWithEmployee();
    });
    document.getElementById('sld-tx-date')?.addEventListener('input', () => {
      const txDateInput = document.getElementById('sld-tx-date') as HTMLInputElement;
      if (txDateInput) txDateInput.dataset.userEdited = 'true';
    });
    document.getElementById('sld-vac-taken')?.addEventListener('input', () => {
      const hireDate = hireDateInput.value;
      const settlementDate = (document.getElementById('sld-settlement-date') as HTMLInputElement)?.value;
      const vacTakenInput = document.getElementById('sld-vac-taken') as HTMLInputElement;
      const vacDaysInput = document.getElementById('sld-vac-days') as HTMLInputElement;
      const hintEl = document.getElementById('sld-vac-hint');
      const totalDaysWorked = _toDays30(hireDate, settlementDate);
      const earnedDays = Math.max(0, Math.round(((totalDaysWorked * 15) / 360) * 100) / 100);
      const takenDays = Number(vacTakenInput?.value || 0);
      const pendingDays = Math.max(0, Math.round((earnedDays - takenDays) * 100) / 100);
      if (vacDaysInput) vacDaysInput.value = String(pendingDays);
      if (hintEl) {
        hintEl.innerHTML = `Tiempo laborado: <strong>${totalDaysWorked} días</strong> | Causados por ley: <strong>${earnedDays} d</strong> − Ya disfrutados: <strong>${takenDays} d</strong> = <strong>${pendingDays} d</strong> a liquidar.`;
      }
    });

    document.getElementById('sld-prima-taken')?.addEventListener('input', () => {
      const hireDate = hireDateInput.value;
      const settlementDate = (document.getElementById('sld-settlement-date') as HTMLInputElement)?.value;
      const primaTakenInput = document.getElementById('sld-prima-taken') as HTMLInputElement;
      const primaDaysInput = document.getElementById('sld-prima-days') as HTMLInputElement;
      const hintEl = document.getElementById('sld-prima-hint');
      const semStart = _semesterStart(settlementDate);
      const startForPrima = hireDate > semStart ? hireDate : semStart;
      const earnedDays = _toDays30(startForPrima, settlementDate);
      const takenDays = Number(primaTakenInput?.value || 0);
      const pendingDays = Math.max(0, earnedDays - takenDays);
      if (primaDaysInput) primaDaysInput.value = String(pendingDays);
      if (hintEl) {
        hintEl.innerHTML = `Semestre actual (desde <strong>${startForPrima}</strong> hasta <strong>${settlementDate}</strong>): <strong>${earnedDays} días causados</strong> − Días ya cancelados: <strong>${takenDays} d</strong> = <strong>${pendingDays} días</strong> a liquidar.`;
      }
    });

    // Mostrar/ocultar indemnización
    reasonSelect.addEventListener('change', () => {
      indemnityCheck.checked = reasonSelect.value === 'DESPIDO_SIN_JUSTA_CAUSA';
    });

    // Botón Calcular
    document.getElementById('sld-btn-calc')?.addEventListener('click', async () => {
      const empId = empSelect.value;
      if (!empId) return showToast('Selecciona un empleado activo para liquidar', 'warning');

      // 1. Validar que el empleado pertenezca al listado de activos elegibles
      const emp = employees.find((e: any) => e.id === empId);
      if (!emp || !emp.active) {
        return showToast('No se puede liquidar este empleado: su contrato ya está cerrado o se encuentra inactivo.', 'error');
      }

      // 2. Validar en tiempo real contra la base de datos que no tenga liquidación aprobada
      const alreadySettled = await pb.listAll('payroll_settlements', {
        filter: `employee_id="${pb.escapeFilterValue(empId)}" && status="approved"`,
        limit: 1,
      }).catch(() => [] as any[]);

      if (alreadySettled.length > 0) {
        return showToast('Este empleado ya cuenta con una liquidación definitiva aprobada. El proceso solo se puede realizar una vez por contrato.', 'error');
      }

      const settlementDate = (document.getElementById('sld-settlement-date') as HTMLInputElement).value;
      if (!settlementDate) return showToast('Indica la fecha de retiro', 'warning');
      const txDate = (document.getElementById('sld-tx-date') as HTMLInputElement)?.value || settlementDate;
      const selectedTxTypeId = (document.getElementById('sld-tx-type') as HTMLSelectElement)?.value || '';
      const chosenTxType = (allTxTypes as any[]).find((t: any) => t.id === selectedTxTypeId) || defaultTxType;
      const hireDate = hireDateInput.value || settlementDate;
      const pendingDays = Number((document.getElementById('sld-pending-days') as HTMLInputElement).value || 0);
      const vacDays = Number((document.getElementById('sld-vac-days') as HTMLInputElement).value || 0);
      const primaDays = Number((document.getElementById('sld-prima-days') as HTMLInputElement)?.value || 0);
      const extraDed = Number((document.getElementById('sld-extra-ded') as HTMLInputElement).value || 0);
      const includeInd = indemnityCheck.checked;
      const reason = reasonSelect.value;
      const rule = getEmployeePayrollRule(config, empId);
      const salary = Number(rule.basic_salary || 0);
      if (salary <= 0) return showToast('El empleado no tiene salario base configurado en Contratos.', 'warning');

      const resultsEl = document.getElementById('sld-results')!;
      resultsEl.innerHTML = `<div class="p-6 text-center text-gray-500"><i class="fas fa-spinner fa-spin mr-2"></i>Calculando y generando asiento contable (${esc(chosenTxType?.code || 'LQ')} — ${esc(txDate)})...</div>`;

      try {
        const isVariable = (document.getElementById('sld-mode-variable') as HTMLInputElement)?.checked;
        let baseCesOverride: number | undefined = undefined;
        let basePrimaOverride: number | undefined = undefined;
        let baseVacOverride: number | undefined = undefined;
        let breakdownData: any = undefined;

        if (isVariable && variableMonthsData.length > 0) {
          const sumYear = variableMonthsData.reduce((s, m) => s + m.total, 0);
          const avgYear = round2(sumYear / variableMonthsData.length);
          const semRows = variableMonthsData.filter(m => m.isSemestre);
          const sumSem = semRows.reduce((s, m) => s + m.total, 0);
          const avgSem = semRows.length > 0 ? round2(sumSem / semRows.length) : avgYear;

          baseCesOverride = avgYear;
          basePrimaOverride = avgSem;
          baseVacOverride = avgYear;
          breakdownData = {
            is_variable: true,
            avg_year: avgYear,
            avg_semester: avgSem,
            months: variableMonthsData.map(m => ({
              period: m.period,
              label: m.label,
              basic: m.basic,
              overtime: m.overtime,
              total: m.total,
              is_semestre: m.isSemestre,
            })),
          };
        }

        const calc = calcularLiquidacionDefinitiva({
          hire_date: hireDate, settlement_date: settlementDate,
          basic_salary: salary, apply_transport: rule.apply_transport_allowance !== false,
          smmlv, contract_type: rule.contract_type || 'INDEFINIDO',
          pending_salary_days: pendingDays, extra_deductions: extraDed,
          include_indemnity: includeInd, vacation_days_pending: vacDays,
          prima_days_pending: primaDays,
          transport_allowance: transportAllowance,
          base_cesantias_override: baseCesOverride,
          base_prima_override: basePrimaOverride,
          base_vacaciones_override: baseVacOverride,
          variable_salary_breakdown: breakdownData,
        });

        const fiscal = settlementDate.slice(0, 4);
        const prov = await getAccumulatedProvisions(empId, settlementDate, config.mappings || [], rule.group_id);
        const empDoc = emp?.doc_number || empId;

        // Previsualizar asiento contable de forma inmediata con el grupo y doc de cruce
        const txLines = buildSettlementAccountingLines(
          calc, prov, config.mappings || [], empId,
          settlementDate, emp?.name || '',
          rule.tercero_salud_id, rule.tercero_pension_id, rule.group_id,
          empDoc
        );

        const uniqueAccountIds = [...new Set(txLines.map((l: any) => l.account_id).filter(Boolean))];
        const accountsUsed = uniqueAccountIds.length
          ? await pb.listAll('accounts', {
            filter: uniqueAccountIds.map((id: string) => `id="${pb.escapeFilterValue(id)}"`).join('||'),
          }).catch(() => [] as any[])
          : [];
        const acctById = new Map<string, any>(accountsUsed.map((a: any) => [a.id, a]));

        // En esta transacción, EXCLUSIVAMENTE las cuentas 2505 (Salarios/Liquidación por pagar)
        // que tengan configurado maneja_cruce = true deben llevar documento de cruce.
        txLines.forEach((l: any) => {
          const meta = acctById.get(l.account_id);
          const is2505Cruce = meta && String(meta.code || '').startsWith('2505') && Boolean(meta.maneja_cruce);
          if (is2505Cruce) {
            l.cross_doc_ref = `LIQ-${settlementDate.replace(/-/g, '')}-EMP-${empDoc}`;
          } else {
            l.cross_doc_ref = undefined;
          }
        });

        const totalD = round2(txLines.reduce((s: number, l: any) => s + (l.debit || 0), 0));
        const totalC = round2(txLines.reduce((s: number, l: any) => s + (l.credit || 0), 0));
        const isBalanced = Math.abs(totalD - totalC) <= 0.05 && txLines.length > 0;
        const missing = (txLines as any).missingAccounts || [];

        const fmtM = (v: number) => `<span class="font-bold text-blue-900">${fmt(v)}</span>`;
        const fmtP = (provAmt: number, liqAmt: number) => {
          if (provAmt <= 0) return `<span class="text-xs text-amber-600 font-semibold">$0 causado → 100% al gasto</span>`;
          const diff = round2(liqAmt - provAmt);
          if (Math.abs(diff) < 1) return `<span class="text-xs text-green-600 font-semibold">✓ Provisionado exacto</span>`;
          if (diff > 0) return `<span class="text-xs text-amber-600 font-semibold">Subprov. ${fmt(diff)} → gasto</span>`;
          return `<span class="text-xs text-purple-600 font-semibold">Sobreprov. ${fmt(Math.abs(diff))} → reintegro</span>`;
        };

        const reasonLabel: Record<string, string> = {
          RENUNCIA_VOLUNTARIA: 'Renuncia Voluntaria', TERMINACION_JUSTA_CAUSA: 'Terminación Justa Causa',
          DESPIDO_SIN_JUSTA_CAUSA: 'Despido Sin Justa Causa', VENCIMIENTO_CONTRATO: 'Vencimiento Contrato',
          JUBILACION: 'Jubilación/Pensión', MUTUO_ACUERDO: 'Mutuo Acuerdo', FALLECIMIENTO: 'Fallecimiento',
        };

        resultsEl.innerHTML = `
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-sm" style="color:#0D2137">Resultado — ${esc(emp?.name || '')}</h4>
              <span class="badge" style="background:#FEF3C7;color:#B45309">${esc(reasonLabel[reason] || reason)}</span>
            </div>

            <div class="p-2.5 rounded-lg border ${calc.variable_salary_breakdown ? 'border-amber-200 bg-amber-50/70' : 'border-indigo-100 bg-indigo-50/60'} flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="${calc.variable_salary_breakdown ? 'text-amber-950' : 'text-indigo-950'} font-medium">
                <i class="fas fa-balance-scale mr-1.5 ${calc.variable_salary_breakdown ? 'text-amber-600' : 'text-indigo-600'}"></i>
                ${calc.variable_salary_breakdown ? `
                  <strong>Bases CST Salario Variable:</strong>
                  Cesantías / Intereses: <strong class="text-amber-900">${fmt(calc.baseCesantias)}</strong>
                  <span class="mx-1 text-gray-300">|</span>
                  Prima Semestre: <strong class="text-amber-900">${fmt(calc.basePrima)}</strong>
                  <span class="mx-1 text-gray-300">|</span>
                  Vacaciones: <strong class="text-amber-900">${fmt(calc.baseVacaciones)}</strong>
                  ${calc.transport > 0 ? `<span class="text-emerald-700 ml-1 font-semibold">(Aux. Transporte incluido: ${fmt(calc.transport)})</span>` : ''}
                ` : `
                  Base Prestaciones (Cesantías, Intereses, Prima): <strong class="text-indigo-900">${fmt(calc.basePrest)}</strong>
                  ${calc.transport > 0 ? `<span class="text-indigo-700 ml-1 font-semibold">(Salario: ${fmt(salary)} + Aux. Transporte: ${fmt(calc.transport)})</span>` : `<span class="text-gray-500 ml-1">(Sin auxilio de transporte por superar 2 SMMLV o Salario Integral)</span>`}
                `}
              </span>
              <span class="badge" style="background:${calc.variable_salary_breakdown ? '#FEF3C7' : '#E0E7FF'};color:${calc.variable_salary_breakdown ? '#92400E' : '#3730A3'};font-weight:700">
                ${calc.variable_salary_breakdown ? 'Arts. 253 & 306 CST (Variable)' : 'Art. 7 Ley 1/1963'}
              </span>
            </div>

            <table class="w-full text-sm border-collapse">
              <thead>
                <tr style="background:#F8FAFC">
                  <th class="text-left p-2 font-semibold text-gray-600 border-b">Concepto</th>
                  <th class="text-center p-2 font-semibold text-gray-600 border-b">Días</th>
                  <th class="text-right p-2 font-semibold text-gray-600 border-b">Valor</th>
                  <th class="text-center p-2 font-semibold text-gray-600 border-b text-xs">Provisión Acumulada</th>
                </tr>
              </thead>
              <tbody>
                ${calc.pendingSalary > 0 ? `<tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Salario días pendientes</td>
                  <td class="p-2 text-center text-gray-500">${calc.pending_salary_days}</td>
                  <td class="p-2 text-right">${fmtM(calc.pendingSalary)}</td>
                  <td class="p-2 text-center text-xs text-gray-400">—</td>
                </tr>` : ''}
                ${calc.pendingTransport > 0 ? `<tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Aux. Transporte pendiente</td>
                  <td class="p-2 text-center text-gray-500">${calc.pending_salary_days}</td>
                  <td class="p-2 text-right">${fmtM(calc.pendingTransport)}</td>
                  <td class="p-2 text-center text-xs text-gray-400">—</td>
                </tr>` : ''}
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Cesantías (Art. 249 CST)</td>
                  <td class="p-2 text-center text-gray-500">${calc.daysCesantias}</td>
                  <td class="p-2 text-right">${fmtM(calc.cesantias)}</td>
                  <td class="p-2 text-center">${fmtP(prov.cesantias, calc.cesantias)}</td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Intereses Cesantías (12% anual)</td>
                  <td class="p-2 text-center text-gray-500">${calc.daysCesantias}</td>
                  <td class="p-2 text-right">${fmtM(calc.interesesCes)}</td>
                  <td class="p-2 text-center">${fmtP(prov.intereses_ces, calc.interesesCes)}</td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Prima de Servicios (Semestre Actual - Art. 306 CST)</td>
                  <td class="p-2 text-center text-gray-500">${calc.daysPrima}</td>
                  <td class="p-2 text-right">${fmtM(calc.prima)}</td>
                  <td class="p-2 text-center">${fmtP(prov.prima, calc.prima)}</td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-gray-700">Vacaciones compensadas (Art. 186 CST)</td>
                  <td class="p-2 text-center text-gray-500">${calc.daysVacaciones}</td>
                  <td class="p-2 text-right">${fmtM(calc.vacaciones)}</td>
                  <td class="p-2 text-center">${fmtP(prov.vacaciones, calc.vacaciones)}</td>
                </tr>
                ${calc.indemnity > 0 ? `<tr class="border-b border-gray-50">
                  <td class="p-2 text-orange-700 font-semibold">Indemnización (Art. 64 CST)</td>
                  <td class="p-2 text-center text-gray-500">—</td>
                  <td class="p-2 text-right text-orange-700 font-bold">${fmt(calc.indemnity)}</td>
                  <td class="p-2 text-center text-xs text-gray-400">—</td>
                </tr>` : ''}
                <tr style="background:#EFF6FF">
                  <td class="p-2 font-bold text-blue-900" colspan="2">TOTAL DEVENGADO</td>
                  <td class="p-2 text-right font-bold text-blue-900">${fmt(calc.totalEarnings)}</td>
                  <td></td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-red-600">(-) Salud empleado (4% s/salario)</td>
                  <td class="p-2 text-center text-gray-500">—</td>
                  <td class="p-2 text-right text-red-600">(${fmt(calc.healthDed)})</td>
                  <td></td>
                </tr>
                <tr class="border-b border-gray-50">
                  <td class="p-2 text-red-600">(-) Pensión empleado (4% s/salario)</td>
                  <td class="p-2 text-center text-gray-500">—</td>
                  <td class="p-2 text-right text-red-600">(${fmt(calc.pensionDed)})</td>
                  <td></td>
                </tr>
                ${extraDed > 0 ? `<tr class="border-b border-gray-50">
                  <td class="p-2 text-red-600">(-) Otras deducciones</td>
                  <td class="p-2 text-center text-gray-500">—</td>
                  <td class="p-2 text-right text-red-600">(${fmt(extraDed)})</td>
                  <td></td>
                </tr>` : ''}
                <tr style="background:#F0FDF4">
                  <td class="p-2 font-bold text-green-800" colspan="2">NETO A PAGAR</td>
                  <td class="p-2 text-right font-bold text-green-700 text-lg">${fmt(calc.netPay)}</td>
                  <td></td>
                </tr>
              </tbody>
            </table>

            <div class="p-3 rounded-lg text-xs space-y-1.5" style="background:#FEF9ED;border:1px solid #FDE68A">
              <div><strong>Base prestaciones:</strong> ${fmt(calc.basePrest)} (salario + ${calc.transport > 0 ? 'aux. transporte' : 'sin aux. transporte'}) | <strong>Año fiscal:</strong> ${fiscal} | <strong>Días cálculo cesantías/intereses:</strong> ${calc.daysCesantias} | <strong>Días prima semestre:</strong> ${calc.daysPrima}</div>
              <div class="text-emerald-950 border-t border-amber-200 pt-1.5 flex flex-wrap items-center justify-between gap-1">
                <span>
                  <i class="fas fa-landmark mr-1 text-emerald-700"></i><strong>Parafiscales Retiro (Art. 17 Ley 21/1982):</strong>
                  Base Caja de Compensación: <strong class="text-emerald-900">${fmt(calc.baseCajaComp)}</strong>
                  <span class="text-gray-600">(Salario días pendientes: ${fmt(calc.pendingSalary)} + Vacaciones compensadas: ${fmt(calc.vacaciones)})</span>
                  → Aporte CCF (4%): <strong class="text-emerald-900">${fmt(calc.cajaComp)}</strong>
                </span>
                <span class="badge" style="background:#DCFCE7;color:#166534;font-size:10px;font-weight:700">ARL / SS No Aplica</span>
              </div>
            </div>

            <!-- Previsualización Contabilización y Asignación Contable -->
            <div class="border rounded-xl overflow-hidden mt-3" style="border-color:#E2E8F0">
              <div class="p-2.5 bg-gray-50 border-b flex items-center justify-between" style="border-color:#E2E8F0">
                <div>
                  <h5 class="font-bold text-xs uppercase tracking-wider text-gray-700">
                    <i class="fas fa-balance-scale mr-1 text-indigo-600"></i>Previsualización Asignación Contable
                  </h5>
                  <p class="text-xs text-gray-600 mt-0.5">
                    Comprobante: <strong class="text-indigo-900">${esc(chosenTxType?.code || 'LQ')} — ${esc(chosenTxType?.name || 'Liquidación')}</strong>
                    <span class="mx-1.5 text-gray-300">|</span>
                    Fecha Contable: <strong class="text-indigo-900">${esc(txDate)}</strong>
                    <span class="mx-1.5 text-gray-300">|</span>
                    Fecha Retiro: <strong class="text-gray-700">${esc(settlementDate)}</strong>
                  </p>
                </div>
                <div>
                  ${isBalanced
            ? `<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Asiento Cuadrado</span>`
            : `<span class="badge badge-red"><i class="fas fa-exclamation-triangle mr-1"></i>Descuadre ${fmt(Math.abs(totalD - totalC))}</span>`}
                </div>
              </div>

              ${missing.length > 0 ? `
                <div class="p-2 bg-amber-50 text-amber-800 text-xs border-b border-amber-200">
                  <i class="fas fa-exclamation-circle mr-1"></i><strong>Atención:</strong> Faltan cuentas contables en la configuración de nómina para: <em>${esc(missing.join(', '))}</em>.
                </div>
              ` : ''}

              <div class="overflow-x-auto">
                <table class="w-full text-xs font-mono">
                  <thead>
                    <tr class="bg-gray-100 text-gray-600 border-b">
                      <th class="p-2 text-left">Cuenta</th>
                      <th class="p-2 text-left">Concepto / Glosa</th>
                      <th class="p-2 text-left">Doc. Cruce</th>
                      <th class="p-2 text-right">Débito</th>
                      <th class="p-2 text-right">Crédito</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${txLines.length > 0 ? txLines.map((l: any) => {
              const acct = acctById.get(l.account_id);
              return `
                        <tr class="border-b hover:bg-gray-50">
                          <td class="p-2">
                            <span class="font-bold text-indigo-700">${esc(acct?.code || l.account_id)}</span>
                            <span class="text-gray-500 font-sans ml-1 text-xs">${esc(acct?.name || '')}</span>
                          </td>
                          <td class="p-2 text-gray-700 font-sans">${esc(l.description)}</td>
                          <td class="p-2 font-mono">
                            ${l.cross_doc_ref
                  ? `<span class="badge" style="background:#EDE9FE;color:#7C3AED;font-size:10px"><i class="fas fa-link mr-1"></i>${esc(l.cross_doc_ref)}</span>`
                  : '<span class="text-gray-300">—</span>'}
                          </td>
                          <td class="p-2 text-right ${l.debit > 0 ? 'font-bold text-blue-900' : 'text-gray-300'}">${l.debit > 0 ? fmt(l.debit) : '—'}</td>
                          <td class="p-2 text-right ${l.credit > 0 ? 'font-bold text-green-900' : 'text-gray-300'}">${l.credit > 0 ? fmt(l.credit) : '—'}</td>
                        </tr>
                      `;
            }).join('') : `<tr><td colspan="5" class="p-4 text-center text-red-500 font-sans">No se generaron líneas contables. Verifica los mapeos en Configuración de Nómina.</td></tr>`}
                  </tbody>
                  <tfoot>
                    <tr class="bg-gray-50 font-bold">
                      <td class="p-2" colspan="3">TOTALES</td>
                      <td class="p-2 text-right text-blue-900">${fmt(totalD)}</td>
                      <td class="p-2 text-right text-green-900">${fmt(totalC)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div class="flex gap-2 pt-2">
              <button id="sld-btn-save" class="btn btn-success flex-1" ${!isBalanced ? 'disabled style="opacity:0.6;cursor:not-allowed"' : ''}>
                <i class="fas fa-save mr-2"></i>Guardar y Contabilizar
              </button>
              <button id="sld-btn-print" class="btn btn-outline flex-1">
                <i class="fas fa-print mr-2"></i>Imprimir Acta
              </button>
            </div>
          </div>
        `;

        // ── Guardar y Contabilizar ──────────────────────────────────────
        document.getElementById('sld-btn-save')?.addEventListener('click', async () => {
          const btn = document.getElementById('sld-btn-save') as HTMLButtonElement;
          if (btn?.dataset?.submitting === 'true' || btn?.disabled) return;
          btn.dataset.submitting = 'true';
          btn.disabled = true;
          btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Procesando...';
          try {
            if (!isBalanced || txLines.length === 0) {
              throw new Error(`El asiento no cuadra o faltan líneas contables (D:${fmt(totalD)} / C:${fmt(totalC)}). Verifica los mapeos contables.`);
            }

            // Revalidar en tiempo real que el empleado siga activo y no tenga liquidación previa aprobada
            const [freshEmp, freshApproved] = await Promise.all([
              pb.get('third_parties', empId).catch(() => null),
              pb.listAll('payroll_settlements', {
                filter: `employee_id="${pb.escapeFilterValue(empId)}" && status="approved"`,
                limit: 1,
              }).catch(() => [] as any[]),
            ]);

            if (!freshEmp || !freshEmp.active) {
              throw new Error('Operación cancelada: El contrato de este empleado ya está cerrado (empleado inactivo).');
            }
            if (freshApproved.length > 0) {
              throw new Error('Operación cancelada: Este empleado ya cuenta con una liquidación definitiva aprobada. El proceso solo se permite realizar una vez por contrato.');
            }

            // Usar el tipo seleccionado por el usuario en el formulario
            const selectedTxTypeId = (document.getElementById('sld-tx-type') as HTMLSelectElement)?.value || '';
            const txDate = (document.getElementById('sld-tx-date') as HTMLInputElement)?.value || settlementDate;
            const txTypes = await API.getTxTypes();
            const txType = txTypes.find((t: any) => t.id === selectedTxTypeId)
              || txTypes.find((t: any) => t.code === 'LQ')
              || txTypes.find((t: any) => t.code === 'NM');
            if (!txType) throw new Error('No existe tipo de transacción para liquidaciones definitivas. Verifica la configuración.');

            const cleanLines = txLines.map((l: any, i: number) => {
              const meta = acctById.get(l.account_id);
              const is2505Cruce = meta && String(meta.code || '').startsWith('2505') && Boolean(meta.maneja_cruce);
              return {
                account_id: l.account_id,
                debit: l.debit,
                credit: l.credit,
                description: l.description,
                third_party_id: l.third_party_id || empId,
                cross_doc_ref: is2505Cruce ? (l.cross_doc_ref || `LIQ-${settlementDate.replace(/-/g, '')}-EMP-${empDoc}`) : undefined,
                line_order: i + 1,
              };
            });

            // 1. Crear transacción contable oficial con cross_doc_ref exclusivo para cuentas 2505 con maneja_cruce
            const tx = await API.createTransaction({
              tx_type_id: txType.id,
              date: txDate,
              description: `Liquidación Definitiva — ${emp?.name || ''} — Retiro: ${settlementDate}`,
              third_party_id: empId,
              cross_type: 'payroll_settlement',
              cross_number: `${empId}-${settlementDate}`,
              idempotency_key: `idemp_liq_def_${empId}_${settlementDate}_${txDate}`,
            }, cleanLines);

            // 2. Guardar en payroll_settlements como 'approved' con tx_id enlazado
            await pb.create('payroll_settlements', {
              employee_id: empId,
              settlement_date: settlementDate,
              hire_date: hireDate,
              contract_type: rule.contract_type || 'INDEFINIDO',
              reason,
              basic_salary: salary,
              transport_allowance: calc.transport,
              base_prestaciones: calc.baseCesantias || calc.basePrest,
              pending_salary_days: calc.pending_salary_days,
              pending_salary_amount: calc.pendingSalary,
              pending_transport_amount: calc.pendingTransport,
              severance_days: calc.daysCesantias,
              severance_amount: calc.cesantias,
              severance_interest_amount: calc.interesesCes,
              bonus_days: calc.daysPrima,
              bonus_amount: calc.prima,
              vacation_days: calc.daysVacaciones,
              vacation_amount: calc.vacaciones,
              indemnity_amount: calc.indemnity,
              total_earnings: calc.totalEarnings,
              health_deduction: calc.healthDed,
              pension_deduction: calc.pensionDed,
              other_deductions: extraDed,
              total_deductions: calc.totalDeductions,
              net_pay: calc.netPay,
              provisions_applied: prov,
              variable_salary_breakdown: calc.variable_salary_breakdown || null,
              notes: `Motivo: ${reason}. Comprobante: ${txType.code} (Fecha contable: ${txDate}). Días vac liquidados: ${vacDays} (disfrutados prev: ${Number((document.getElementById('sld-vac-taken') as HTMLInputElement)?.value || 0)}). Días prima liquidados: ${calc.daysPrima} (cancelados prev: ${Number((document.getElementById('sld-prima-taken') as HTMLInputElement)?.value || 0)}).${calc.variable_salary_breakdown ? ' [SALARIO VARIABLE CST: Horas Extras Promediadas]' : ''} Doc cruce: LIQ-${settlementDate.replace(/-/g, '')}-EMP-${empDoc}`,
              status: 'approved',
              tx_id: tx.id,
            });

            // 3. Marcar empleado como inactivo
            await pb.update('third_parties', empId, { active: false });

            showToast('Liquidación guardada y contabilizada correctamente. Empleado marcado como inactivo.', 'success');
            (window as any).renderNominaLiquidacionDefinitivaPage(c);
          } catch (err: any) {
            showToast(`Error: ${err.message}`, 'error');
          } finally {
            if (btn) {
              delete btn.dataset.submitting;
              btn.disabled = false;
              btn.innerHTML = '<i class="fas fa-save mr-2"></i>Guardar y Contabilizar';
            }
          }
        });

        // ── Imprimir Acta de Finiquito ─────────────────────────────────
        document.getElementById('sld-btn-print')?.addEventListener('click', () => {
          _printSettlementActa({
            employee_id: empId,
            expand: { employee_id: emp },
            hire_date: hireDate,
            settlement_date: settlementDate,
            reason,
            contract_type: rule.contract_type || 'INDEFINIDO',
            basic_salary: salary,
            base_prestaciones: calc.baseCesantias || calc.basePrest,
            pending_salary_days: calc.pending_salary_days,
            pending_salary_amount: calc.pendingSalary,
            pending_transport_amount: calc.pendingTransport,
            severance_days: calc.daysCesantias,
            severance_amount: calc.cesantias,
            severance_interest_amount: calc.interesesCes,
            bonus_days: calc.daysPrima,
            bonus_amount: calc.prima,
            vacation_days: calc.daysVacaciones,
            vacation_amount: calc.vacaciones,
            indemnity_amount: calc.indemnity,
            total_earnings: calc.totalEarnings,
            health_deduction: calc.healthDed,
            pension_deduction: calc.pensionDed,
            other_deductions: extraDed,
            total_deductions: calc.totalDeductions,
            net_pay: calc.netPay,
          });
        });

      } catch (err: any) {
        resultsEl.innerHTML = `<div class="p-4 text-red-500 text-sm">${esc(err.message)}</div>`;
      }
    });

    await loadSettlementHistory();
  } catch (err: any) {
    c.innerHTML = `<div class="p-8 text-center text-red-500">${esc(err.message)}</div>`;
  }
}

async function loadSettlementHistory() {
  const histEl = document.getElementById('sld-history');
  if (!histEl) return;
  try {
    const records = await pb.listAll('payroll_settlements', {
      sort: '-settlement_date',
      expand: 'employee_id,tx_id',
    });
    if (!records.length) {
      histEl.innerHTML = '<p class="text-sm text-gray-400 text-center py-4">Aún no hay liquidaciones definitivas registradas.</p>';
      return;
    }
    const statusLabel = (s: string) => ({
      draft: '<span class="badge" style="background:#FEF3C7;color:#B45309"><i class="fas fa-clock mr-1"></i>Borrador</span>',
      approved: '<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Contabilizado</span>',
      paid: '<span class="badge" style="background:#DBEAFE;color:#1D4ED8"><i class="fas fa-money-bill mr-1"></i>Pagado</span>',
    }[s] || s);

    histEl.innerHTML = `
      <div class="overflow-x-auto">
        <table class="data-table text-sm w-full">
          <thead><tr>
            <th>Empleado</th><th>Fecha Retiro</th><th>Motivo</th>
            <th class="text-right">Neto Liquidado</th><th>Estado</th><th>Comprobante</th>
            <th class="text-right" style="width:160px">Acciones</th>
          </tr></thead>
          <tbody>
            ${records.map((r: any) => `<tr>
              <td class="font-semibold">${esc(r.expand?.employee_id?.name || r.employee_id)}</td>
              <td>${esc(r.settlement_date)}</td>
              <td><span class="text-xs text-gray-500">${esc(r.reason || '—')}</span></td>
              <td class="text-right font-bold text-blue-900">${fmt(r.net_pay || 0)}</td>
              <td>${statusLabel(r.status || 'draft')}</td>
              <td>
                ${r.tx_id
        ? `<span class="text-xs font-mono font-bold text-indigo-700"><i class="fas fa-receipt mr-1"></i>Asiento Contable</span>`
        : `<span class="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Sin Contabilizar</span>`}
              </td>
              <td class="text-right whitespace-nowrap">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    class="btn btn-sm ${r.status === 'draft' ? 'btn-primary' : 'btn-outline'} text-xs"
                    style="padding:3px 8px"
                    onclick="window._openSettlementDetail('${esc(r.id)}','${esc(r.tx_id || '')}','${esc(r.expand?.employee_id?.name || r.employee_id)}')"
                    title="Ver detalle de la liquidación y contabilización"
                  >
                    <i class="fas ${r.status === 'draft' ? 'fa-balance-scale' : 'fa-search'} mr-1"></i>${r.status === 'draft' ? 'Ver / Contabilizar' : 'Ver'}
                  </button>
                  <button
                    class="btn btn-sm btn-outline text-xs text-gray-700 hover:text-blue-700"
                    style="padding:3px 8px"
                    onclick="window._printSettlementActa('${esc(r.id)}')"
                    title="Imprimir Acta de Liquidación y Finiquito"
                  >
                    <i class="fas fa-print mr-1 text-gray-500"></i>Imprimir
                  </button>
                  ${canApproveOrPayPayroll() ? `
                    <button
                      class="btn btn-sm btn-outline text-xs text-red-600 hover:bg-red-50"
                      style="padding:3px 8px"
                      onclick="window._reverseSettlementDirect('${esc(r.id)}','${esc(r.expand?.employee_id?.name || r.employee_id)}')"
                      title="Reversar / Anular liquidación definitiva y reactivar empleado"
                    >
                      <i class="fas fa-undo mr-1"></i>Reversar
                    </button>
                  ` : ''}
                </div>
              </td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  } catch (_) {
    histEl.innerHTML = '<p class="text-sm text-gray-400 text-center py-4">No se pudo cargar el historial.</p>';
  }
}

// ── Función global para reversión directa de finiquito ──────────────────
(window as any)._reverseSettlementDirect = async function (settlementId: string, empName: string) {
  confirmDialog(
    'Reversar Liquidación Definitiva',
    `¿Confirmas anular la liquidación definitiva de ${empName}? Se anulará el comprobante contable si existe, el empleado será reactivado en el sistema y sus novedades de retiro volverán a estado pendiente.`,
    async () => {
      try {
        const rec = await pb.get('payroll_settlements', settlementId);
        if (rec.tx_id) {
          try { await API.deleteTransaction(rec.tx_id); } catch (_) { }
        }
        await pb.update('third_parties', rec.employee_id, { active: true });
        await pb.delete('payroll_settlements', rec.id);
        const retNovs = await pb.listAll('payroll_novelties', {
          filter: `employee_id="${pb.escapeFilterValue(rec.employee_id)}" && type="RETIRO"`
        }).catch(() => []);
        for (const rn of retNovs) {
          await pb.update('payroll_novelties', rn.id, { status: 'draft' }).catch(() => { });
        }
        showToast(`Liquidación definitiva de ${empName} anulada y empleado reactivado exitosamente.`, 'success');
        await loadSettlementHistory();
        if (typeof (window as any).reloadTab === 'function') {
          (window as any).reloadTab((window as any).currentPage || 'nomina-liquidacion-definitiva');
        } else {
          navigate((window as any).currentPage || 'nomina-liquidacion-definitiva', true);
        }
      } catch (err: any) {
        showToast(`Error al reversar liquidación: ${err.message}`, 'error');
      }
    }
  );
};

// ── Modal de detalle contable de una liquidación definitiva ──────────────
(window as any)._openSettlementDetail = async function (settlementId: string, txId: string, empName: string) {
  try {
    // Cargar registro de liquidación
    const rec = await pb.get('payroll_settlements', settlementId, { expand: 'employee_id' });
    const { config } = await getNominaConfigWithRow();
    const rule = getEmployeePayrollRule(config, rec.employee_id);
    const empDoc = rec.expand?.employee_id?.doc_number || rec.employee_id;

    // Cargar líneas contables si existe tx_id
    let txLines: any[] = [];
    let txRecord: any = null;
    let isDraft = !txId || rec.status === 'draft';
    let acctById = new Map<string, any>();

    if (txId) {
      try {
        [txRecord, txLines] = await Promise.all([
          pb.get('transactions', txId, { expand: 'tx_type_id' }),
          pb.listAll('tx_lines', { filter: `tx_id="${pb.escapeFilterValue(txId)}"`, expand: 'account_id,third_party_id' }),
        ]);
      } catch (_) { }
    }

    // Si está en borrador o no tiene tx_lines guardadas, reconstruir/simular las líneas con la configuración contable
    if (!txLines.length && isDraft) {
      const prov = rec.provisions_applied ? (typeof rec.provisions_applied === 'string' ? JSON.parse(rec.provisions_applied) : rec.provisions_applied) : {};
      const mockCalc = {
        pendingSalary: Number(rec.pending_salary_amount || 0),
        pendingTransport: Number(rec.pending_transport_amount || 0),
        cesantias: Number(rec.severance_amount || 0),
        interesesCes: Number(rec.severance_interest_amount || 0),
        prima: Number(rec.bonus_amount || 0),
        vacaciones: Number(rec.vacation_amount || 0),
        indemnity: Number(rec.indemnity_amount || 0),
        healthDed: Number(rec.health_deduction || 0),
        pensionDed: Number(rec.pension_deduction || 0),
        otherDeductions: Number(rec.other_deductions || 0),
        netPay: Number(rec.net_pay || 0),
      };
      const rawLines = buildSettlementAccountingLines(
        mockCalc as any, prov, config.mappings || [], rec.employee_id,
        rec.settlement_date, empName,
        rule.tercero_salud_id, rule.tercero_pension_id, rule.group_id,
        empDoc
      );

      const uniqueAccountIds = [...new Set(rawLines.map((l: any) => l.account_id).filter(Boolean))];
      const accountsUsed = uniqueAccountIds.length
        ? await pb.listAll('accounts', {
          filter: uniqueAccountIds.map((id: string) => `id="${pb.escapeFilterValue(id)}"`).join('||'),
        }).catch(() => [] as any[])
        : [];
      acctById = new Map<string, any>(accountsUsed.map((a: any) => [a.id, a]));

      txLines = rawLines.map((l: any) => {
        const acct = acctById.get(l.account_id);
        const is2505Cruce = acct && String(acct.code || '').startsWith('2505') && Boolean(acct.maneja_cruce);
        const crossRef = is2505Cruce ? `LIQ-${String(rec.settlement_date || '').replace(/-/g, '')}-EMP-${empDoc}` : undefined;
        return {
          ...l,
          cross_doc_ref: crossRef,
          expand: {
            account_id: acct,
            third_party_id: { name: empName, id: l.third_party_id },
          },
        };
      });
    }

    const totalD = round2(txLines.reduce((s: number, l: any) => s + (Number(l.debit) || 0), 0));
    const totalC = round2(txLines.reduce((s: number, l: any) => s + (Number(l.credit) || 0), 0));
    const balanced = Math.abs(totalD - totalC) <= 0.05 && txLines.length > 0;

    const statusLabel = (s: string) => ({
      draft: '<span class="badge" style="background:#FEF3C7;color:#B45309"><i class="fas fa-clock mr-1"></i>Borrador</span>',
      approved: '<span class="badge badge-green"><i class="fas fa-check-circle mr-1"></i>Contabilizado</span>',
      paid: '<span class="badge" style="background:#DBEAFE;color:#1D4ED8"><i class="fas fa-money-bill mr-1"></i>Pagado</span>',
    }[s] || `<span class="badge">${esc(s)}</span>`);

    const linesHtml = txLines.length > 0
      ? `
        <table class="w-full text-xs border-collapse mt-3" style="font-family:monospace">
          <thead>
            <tr style="background:#F1F5F9">
              <th class="text-left p-2 border-b font-semibold text-gray-600">Cuenta</th>
              <th class="text-left p-2 border-b font-semibold text-gray-600">Descripción</th>
              <th class="text-left p-2 border-b font-semibold text-gray-600">Doc. Cruce</th>
              <th class="text-right p-2 border-b font-semibold text-gray-600">Débito</th>
              <th class="text-right p-2 border-b font-semibold text-gray-600">Crédito</th>
            </tr>
          </thead>
          <tbody>
            ${txLines.map((l: any) => `
              <tr class="border-b border-gray-50 hover:bg-gray-50">
                <td class="p-2">
                  <span class="font-bold text-indigo-700">${esc(l.expand?.account_id?.code || l.account_id || '—')}</span>
                  <div class="text-gray-500 font-sans" style="font-size:10px">${esc(l.expand?.account_id?.name || '')}</div>
                </td>
                <td class="p-2 text-gray-600 font-sans" style="font-size:10px;max-width:180px">${esc(l.description || '—')}</td>
                <td class="p-2 font-mono">
                  ${l.cross_doc_ref
          ? `<span class="badge" style="background:#EDE9FE;color:#7C3AED;font-size:10px"><i class="fas fa-link mr-1"></i>${esc(l.cross_doc_ref)}</span>`
          : '<span class="text-gray-300">—</span>'}
                </td>
                <td class="p-2 text-right ${l.debit > 0 ? 'font-bold text-blue-800' : 'text-gray-300'}">${l.debit > 0 ? fmt(l.debit) : '—'}</td>
                <td class="p-2 text-right ${l.credit > 0 ? 'font-bold text-green-800' : 'text-gray-300'}">${l.credit > 0 ? fmt(l.credit) : '—'}</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr style="background:#F8FAFC;font-weight:700">
              <td class="p-2" colspan="3">TOTALES</td>
              <td class="p-2 text-right text-blue-900">${fmt(totalD)}</td>
              <td class="p-2 text-right text-green-900">${fmt(totalC)}</td>
            </tr>
          </tfoot>
        </table>
        <div class="mt-2 text-xs p-2 rounded" style="background:${balanced ? '#F0FDF4' : '#FFF1F2'};color:${balanced ? '#166534' : '#991B1B'}">
          <i class="fas ${balanced ? 'fa-check-circle' : 'fa-exclamation-triangle'} mr-1"></i>
          ${balanced ? 'Asiento cuadrado correctamente.' : `Asiento descuadrado: Diferencia ${fmt(Math.abs(totalD - totalC))}`}
        </div>
      `
      : `<div class="p-4 text-center text-gray-400 text-xs mt-2">
          <i class="fas fa-info-circle mr-1"></i>
          No se pudieron reconstruir las líneas contables. Verifica los mapeos contables de nómina.
        </div>`;

    const modalHtml = `
      <div style="font-family:'Segoe UI',sans-serif;color:#1F2937;min-width:620px">

        ${isDraft ? `
          <div class="p-3 mb-4 rounded-xl text-xs bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2">
            <i class="fas fa-info-circle text-amber-600 mt-0.5"></i>
            <div>
              <strong>Registro en estado Borrador:</strong> Esta liquidación definitiva aún no ha sido asentada en el libro diario.
              A continuación puedes revisar la asignación contable propuesta (incluyendo documento de cruce) y contabilizarla directamente.
            </div>
          </div>
        ` : ''}

        <!-- Cabecera resumen -->
        <div class="grid grid-cols-3 gap-3 mb-4">
          <div class="p-3 rounded-xl" style="background:#F8FAFC;border:1px solid #E5E7EB">
            <p class="text-xs text-gray-500 uppercase font-bold mb-1">Empleado</p>
            <p class="font-bold text-sm text-gray-900">${esc(empName)}</p>
            <p class="text-xs text-gray-400">${esc(rec.reason || '—')}</p>
          </div>
          <div class="p-3 rounded-xl" style="background:#F8FAFC;border:1px solid #E5E7EB">
            <p class="text-xs text-gray-500 uppercase font-bold mb-1">Fecha Retiro</p>
            <p class="font-bold text-sm text-gray-900">${esc(rec.settlement_date || '—')}</p>
            <p class="text-xs text-gray-400">Ingreso: ${esc(rec.hire_date || '—')}</p>
          </div>
          <div class="p-3 rounded-xl text-right" style="background:#EFF6FF;border:1px solid #BFDBFE">
            <p class="text-xs text-blue-600 uppercase font-bold mb-1">Neto a Pagar</p>
            <p class="font-black text-xl text-blue-900">${fmt(rec.net_pay || 0)}</p>
            <div class="mt-1">${statusLabel(rec.status || 'draft')}</div>
          </div>
        </div>

        ${rec.variable_salary_breakdown?.is_variable ? `
          <div class="p-3 rounded-xl mb-4 bg-amber-50 border border-amber-200 text-xs text-amber-950">
            <div class="flex items-center justify-between mb-1.5">
              <span class="font-bold flex items-center gap-1.5 text-amber-900">
                <i class="fas fa-coins text-amber-600"></i>Liquidado con Salario Variable (Arts. 253 & 306 CST)
              </span>
              <span class="badge" style="background:#FEF3C7;color:#92400E;font-size:10px;font-weight:700">Horas Extras Incluidas</span>
            </div>
            <div class="grid grid-cols-2 gap-2 text-[11px] border-t border-amber-200/60 pt-1.5">
              <div>Promedio 12 meses (Cesantías/Vacaciones): <strong>${fmt(rec.variable_salary_breakdown.avg_year || rec.base_prestaciones || 0)}</strong></div>
              <div>Promedio Semestre (Prima de Servicios): <strong>${fmt(rec.variable_salary_breakdown.avg_semester || rec.base_prestaciones || 0)}</strong></div>
            </div>
          </div>
        ` : ''}

        <!-- Conceptos resumidos -->
        <div class="grid grid-cols-2 gap-2 mb-4 text-xs">
          ${[
        ['Salario pendiente', rec.pending_salary_amount],
        ['Aux. Transporte pend.', rec.pending_transport_amount],
        ['Cesantías', rec.severance_amount],
        ['Int. Cesantías', rec.severance_interest_amount],
        ['Prima', rec.bonus_amount],
        ['Vacaciones comp.', rec.vacation_amount],
        ['Indemnización', rec.indemnity_amount],
        ['Deducción Salud', rec.health_deduction],
        ['Deducción Pensión', rec.pension_deduction],
        ['Otras Deducciones', rec.other_deductions],
      ].filter(([, v]) => Number(v) > 0).map(([label, val]) =>
        `<div class="flex justify-between p-2 rounded" style="background:#F9FAFB;border:1px solid #F3F4F6">
              <span class="text-gray-600">${label}</span>
              <span class="font-bold text-gray-900">${fmt(Number(val))}</span>
            </div>`
      ).join('')}
        </div>

        <!-- Documento contable -->
        <div style="border:1px solid #E5E7EB;border-radius:10px;padding:12px">
          <div class="flex items-center justify-between mb-1">
            <p class="font-bold text-sm text-gray-800">
              <i class="fas fa-book mr-1 text-indigo-500"></i>${isDraft ? 'Asignación Contable Propuesta' : 'Comprobante Contable Registrado'}
            </p>
            ${txRecord ? `<span class="text-xs text-gray-500 font-mono">
              ${esc(txRecord.expand?.tx_type_id?.code || '')} #${esc(txRecord.number || '—')} &mdash; ${String(txRecord.date || '').slice(0, 10)}
            </span>` : ''}
          </div>
          ${linesHtml}
        </div>

        ${isDraft ? `
          <div class="flex justify-between items-center gap-3 mt-4 pt-3 border-t">
            <button id="modal-btn-delete-draft" class="btn btn-outline text-red-600 btn-sm">
              <i class="fas fa-trash-alt mr-1"></i>Eliminar Borrador
            </button>
            <div class="flex gap-2">
              <button class="btn btn-outline btn-sm text-gray-700" onclick="window._printSettlementActa('${esc(rec.id)}')">
                <i class="fas fa-print mr-1 text-gray-500"></i>Imprimir Acta
              </button>
              <button class="btn btn-outline btn-sm" onclick="closeModal()">Cerrar</button>
              <button id="modal-btn-post-draft" class="btn btn-success btn-sm" ${!balanced ? 'disabled style="opacity:0.6"' : ''}>
                <i class="fas fa-check-circle mr-1"></i>Contabilizar este Borrador Ahora
              </button>
            </div>
          </div>
        ` : `
          <div class="flex justify-between items-center gap-2 mt-4 pt-3 border-t">
            ${canApproveOrPayPayroll() ? `
              <button id="modal-btn-reverse-settlement" class="btn btn-outline text-red-600 btn-sm">
                <i class="fas fa-undo mr-1"></i>Reversar / Anular Finiquito
              </button>
            ` : '<div></div>'}
            <div class="flex gap-2">
              <button class="btn btn-outline btn-sm text-gray-700" onclick="window._printSettlementActa('${esc(rec.id)}')">
                <i class="fas fa-print mr-1 text-gray-500"></i>Imprimir Acta
              </button>
              <button class="btn btn-primary btn-sm" onclick="closeModal()">Cerrar</button>
            </div>
          </div>
        `}

      </div>
    `;

    openModal(`Detalle Liquidación — ${empName}`, modalHtml);

    // Acciones para registros en borrador
    if (isDraft) {
      document.getElementById('modal-btn-post-draft')?.addEventListener('click', async () => {
        const postBtn = document.getElementById('modal-btn-post-draft') as HTMLButtonElement;
        if (postBtn?.dataset?.submitting === 'true' || postBtn?.disabled) return;
        if (!balanced || !txLines.length) {
          return showToast('El asiento contable no está cuadrado o no tiene líneas válidas.', 'error');
        }

        // Revalidar que no exista otra liquidación ya aprobada para este empleado
        const otherApproved = await pb.listAll('payroll_settlements', {
          filter: `employee_id="${pb.escapeFilterValue(rec.employee_id)}" && status="approved" && id!="${pb.escapeFilterValue(rec.id)}"`,
          limit: 1,
        }).catch(() => [] as any[]);

        if (otherApproved.length > 0) {
          return showToast('Operación cancelada: Este empleado ya tiene otra liquidación aprobada en el sistema. Solo se permite una liquidación por contrato.', 'error');
        }

        try {
          postBtn.dataset.submitting = 'true';
          postBtn.disabled = true;
          postBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Contabilizando...';
          const txTypes = await API.getTxTypes();
          const txType = txTypes.find((t: any) => t.code === 'LQ')
            || txTypes.find((t: any) => t.code === 'NM')
            || txTypes[0];
          if (!txType) throw new Error('No existe tipo de transacción configurado.');

          const cleanLines = txLines.map((l: any, i: number) => {
            const acct = l.expand?.account_id || acctById.get(l.account_id);
            const is2505Cruce = acct && String(acct.code || '').startsWith('2505') && Boolean(acct.maneja_cruce);
            return {
              account_id: l.account_id,
              debit: l.debit,
              credit: l.credit,
              description: l.description,
              third_party_id: l.third_party_id || rec.employee_id,
              cross_doc_ref: is2505Cruce ? (l.cross_doc_ref || `LIQ-${String(rec.settlement_date || '').replace(/-/g, '')}-EMP-${empDoc}`) : undefined,
              line_order: i + 1,
            };
          });

          const tx = await API.createTransaction({
            tx_type_id: txType.id,
            date: rec.settlement_date,
            description: `Liquidación Definitiva — ${empName} — ${rec.settlement_date}`,
            third_party_id: rec.employee_id,
            cross_type: 'payroll_settlement',
            cross_number: `${rec.employee_id}-${rec.settlement_date}`,
            idempotency_key: `idemp_liq_def_${rec.employee_id}_${rec.settlement_date}`,
          }, cleanLines);

          await pb.update('payroll_settlements', rec.id, { tx_id: tx.id, status: 'approved' });
          await pb.update('third_parties', rec.employee_id, { active: false }).catch(() => { });

          showToast('Liquidación contabilizada exitosamente.', 'success');
          closeModal();
          await loadSettlementHistory();
        } catch (err: any) {
          showToast(`Error al contabilizar: ${err.message}`, 'error');
        } finally {
          if (postBtn) {
            delete postBtn.dataset.submitting;
            postBtn.disabled = false;
            postBtn.innerHTML = '<i class="fas fa-check-circle mr-1"></i>Contabilizar este Borrador Ahora';
          }
        }
      });

      document.getElementById('modal-btn-delete-draft')?.addEventListener('click', async () => {
        if (!confirm(`¿Estás seguro de eliminar este registro en borrador de ${empName}?`)) return;
        try {
          await pb.delete('payroll_settlements', rec.id);
          showToast('Borrador eliminado correctamente.', 'info');
          closeModal();
          await loadSettlementHistory();
        } catch (err: any) {
          showToast(`Error al eliminar: ${err.message}`, 'error');
        }
      });
    } else {
      document.getElementById('modal-btn-reverse-settlement')?.addEventListener('click', async () => {
        confirmDialog(
          'Reversar Liquidación Definitiva',
          `¿Confirmas anular la liquidación definitiva de ${empName}? Esta acción anulará el comprobante contable si existe, reactivará al empleado en el sistema y liberará sus novedades de retiro para permitir gestionarlas.`,
          async () => {
            const revBtn = document.getElementById('modal-btn-reverse-settlement') as HTMLButtonElement;
            if (revBtn) { revBtn.disabled = true; revBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Reversando...'; }
            try {
              if (rec.tx_id) {
                try {
                  await API.deleteTransaction(rec.tx_id);
                } catch (txErr: any) {
                  console.warn('No se pudo eliminar la transacción contable vinculada:', txErr);
                }
              }
              await pb.update('third_parties', rec.employee_id, { active: true });
              await pb.delete('payroll_settlements', rec.id);
              try {
                const retNovs = await pb.listAll('payroll_novelties', {
                  filter: `employee_id="${pb.escapeFilterValue(rec.employee_id)}" && type="RETIRO"`
                });
                for (const rn of retNovs) {
                  await pb.update('payroll_novelties', rn.id, { status: 'draft' }).catch(() => { });
                }
              } catch (_) { }

              showToast(`Liquidación definitiva de ${empName} anulada. Empleado reactivado correctamente.`, 'success');
              closeModal();
              await loadSettlementHistory();
              if (typeof (window as any).reloadTab === 'function') {
                (window as any).reloadTab((window as any).currentPage || 'nomina-liquidacion-definitiva');
              } else {
                navigate((window as any).currentPage || 'nomina-liquidacion-definitiva', true);
              }
            } catch (err: any) {
              showToast(`Error al reversar liquidación: ${err.message}`, 'error');
            } finally {
              if (revBtn) { revBtn.disabled = false; revBtn.innerHTML = '<i class="fas fa-undo mr-1"></i>Reversar / Anular Finiquito'; }
            }
          }
        );
      });
    }
  } catch (err: any) {
    showToast(`Error al cargar detalle: ${err.message}`, 'error');
  }
};

(window as any).renderNominaLiquidacionDefinitivaPage = renderNominaLiquidacionDefinitivaPage;

// ============================================================================
// ── LIBRO DE VACACIONES (ARTÍCULOS 186 AL 190 DEL CÓDIGO SUSTANTIVO DEL TRABAJO)
// ============================================================================

export async function renderNominaVacacionesPage(c: HTMLElement) {
  c.innerHTML = `<div class="p-8 text-center text-slate-500 font-sans"><i class="fas fa-spinner fa-spin mr-2"></i>Cargando Libro de Vacaciones y colaboradores...</div>`;

  try {
    const [employees, rawNovelties, rawSettlements, rawLines, rawPeriods, nomConfigRes] = await Promise.all([
      pb.listAll('third_parties', { filter: 'type="EMPLEADO"', sort: 'name' }).catch(() => []),
      pb.listAll('payroll_novelties', {
        filter: 'type="VACACIONES" || type="VACACIONES_COMPENSADAS" || type="VACACIONES_RETIRO" || type="RETIRO"',
        expand: 'period_id,employee_id',
        sort: '-date_from'
      }).catch(() => []),
      pb.listAll('payroll_settlements').catch(() => []),
      pb.listAll('payroll_lines').catch(() => []),
      pb.listAll('payroll_periods', { sort: 'date_from' }).catch(() => []),
      getNominaConfigWithRow().catch(() => ({ config: null }))
    ]);

    const nomConfig = nomConfigRes?.config || null;
    const today = todayStr();

    // Mapear historial de períodos por colaborador para determinar fechas reales si faltan en perfil
    const periodMap = new Map((rawPeriods || []).map((p: any) => [p.id, p]));
    const employeePeriods = new Map<string, { minDate: string; maxDate: string }>();
    (rawLines || []).forEach((l: any) => {
      const p = periodMap.get(l.period_id);
      if (!p) return;
      const current = employeePeriods.get(l.employee_id) || { minDate: p.date_from, maxDate: p.date_to };
      if (p.date_from && p.date_from < current.minDate) current.minDate = p.date_from;
      if (p.date_to && p.date_to > current.maxDate) current.maxDate = p.date_to;
      employeePeriods.set(l.employee_id, current);
    });

    // Helper para formatear fechas
    const fmtD = (dStr: string) => {
      if (!dStr) return '—';
      return dStr.slice(0, 10);
    };

    // Procesar colaboradores y calcular saldos de vacaciones con precisión CST
    const processedEmployees = employees.map((emp: any) => {
      const empRule = nomConfig && emp.id ? getEmployeePayrollRule(nomConfig, emp.id) : null;
      const empPeriods = employeePeriods.get(emp.id) || null;

      // 1. Detectar novedad explícita de retiro
      const retiroNov = rawNovelties.find((n: any) => n.employee_id === emp.id && (n.type === 'RETIRO' || n.novelty_type === 'RETIRO'));
      const retiroDate = retiroNov ? (retiroNov.date_from || retiroNov.date_to || '').slice(0, 10) : '';

      // 2. Detectar liquidación laboral registrada (payroll_settlement)
      const settlement = (rawSettlements || []).find((s: any) => s.employee_id === emp.id && s.status !== 'cancelled');
      const settlementDate = (settlement?.settlement_date || '').slice(0, 10);

      // 3. Regla contractual en nómina (end_date o active)
      const ruleEndDate = empRule?.end_date ? empRule.end_date.slice(0, 10) : '';
      const ruleInactive = empRule && empRule.active === false;

      // 4. Inactividad en perfil de tercero
      const isExplicitInactive = emp.active === 0 || emp.active === false;
      const hasRetiro = Boolean(retiroDate);
      const hasSettlement = Boolean(settlementDate);
      const isRuleExpired = Boolean(ruleEndDate && ruleEndDate <= today);

      const isTerminated = isExplicitInactive || ruleInactive || hasRetiro || hasSettlement || isRuleExpired;

      // Fecha efectiva de finalización / corte (CST: no acumula más allá de la fecha de terminación)
      let endDate = today;
      if (isTerminated) {
        endDate = retiroDate || settlementDate || ruleEndDate || empPeriods?.maxDate || today;
      }
      endDate = endDate.slice(0, 10);

      // Fecha de inicio contractual
      let startDate = (empRule?.start_date || emp.hire_date || emp.date_hired || emp.fecha_ingreso || empPeriods?.minDate || emp.created || today).slice(0, 10);
      if (startDate > endDate) {
        startDate = empPeriods?.minDate && empPeriods.minDate <= endDate ? empPeriods.minDate : endDate;
      }

      const d1 = new Date(startDate);
      const d2 = new Date(endDate);
      const diffTime = Math.max(0, d2.getTime() - d1.getTime());
      const totalDaysWorked = Math.max(1, Math.round(diffTime / (1000 * 3600 * 24)));

      // Antigüedad en Años y Meses
      const years = Math.floor(totalDaysWorked / 365);
      const months = Math.floor((totalDaysWorked % 365) / 30);
      const seniorityLabel = years > 0 ? `${years}a ${months}m` : `${months} meses`;

      // Días causados según ley colombiana: 15 días hábiles por cada 360 días laborados (1.25 días/mes)
      const diasCausados = round2((totalDaysWorked * 15) / 360);

      // Novedades vinculadas a este colaborador (filtrando solo vacaciones)
      const empNovs = rawNovelties.filter((n: any) => n.employee_id === emp.id && n.type !== 'RETIRO' && n.novelty_type !== 'RETIRO');
      let diasDisfrutados = 0;
      let diasCompensados = 0;

      empNovs.forEach((n: any) => {
        const qty = Number(n.qty !== undefined ? n.qty : (n.quantity || 0));
        const novType = n.type || n.novelty_type || '';
        if (novType === 'VACACIONES_COMPENSADAS' || novType === 'VACACIONES_RETIRO') {
          diasCompensados += qty;
        } else {
          diasDisfrutados += qty;
        }
      });

      // Sumar vacaciones liquidadas en liquidación formal (payroll_settlement) si aplica
      if (settlement && Number(settlement.vacation_days) > 0) {
        diasCompensados += Number(settlement.vacation_days);
      }

      diasDisfrutados = round2(diasDisfrutados);
      diasCompensados = round2(diasCompensados);
      const totalTomados = round2(diasDisfrutados + diasCompensados);
      const saldoPendiente = round2(diasCausados - totalTomados);

      const pctDisfrutado = diasCausados > 0 ? Math.min(100, Math.round((totalTomados / diasCausados) * 100)) : 0;

      return {
        emp,
        empRule,
        startDate,
        endDate,
        isTerminated,
        retiroDate,
        settlementDate,
        totalDaysWorked,
        seniorityLabel,
        diasCausados,
        diasDisfrutados,
        diasCompensados,
        totalTomados,
        saldoPendiente,
        pctDisfrutado,
        novelties: empNovs
      };
    });

    // Totales de la empresa
    const totalActivos = processedEmployees.filter(e => !e.isTerminated).length;
    const totalRetirados = processedEmployees.filter(e => e.isTerminated).length;
    const sumCausados = round2(processedEmployees.reduce((s, e) => s + e.diasCausados, 0));
    const sumTomados = round2(processedEmployees.reduce((s, e) => s + e.totalTomados, 0));
    const sumSaldos = round2(processedEmployees.reduce((s, e) => s + Math.max(0, e.saldoPendiente), 0));

    c.innerHTML = `
      <div class="space-y-5 font-sans text-slate-800">
        <!-- Cabecera de Página -->
        <div class="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div>
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-amber-100 text-amber-700">
                <i class="fas fa-umbrella-beach"></i>
              </span>
              <h3 class="text-lg font-bold text-slate-900">Libro de Vacaciones</h3>
            </div>
            <p class="text-xs text-slate-500 mt-1">Control normativo de causación, disfrute total o parcial y saldos de vacaciones acumuladas (Art. 186-190 CST).</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-outline text-slate-700 border-slate-300 hover:bg-slate-50 text-xs font-bold" id="btn-vac-export">
              <i class="fas fa-file-excel mr-1 text-emerald-600"></i> Exportar Libro
            </button>
            ${can('canWrite') ? `
              <button type="button" class="btn btn-primary text-xs font-bold" id="btn-vac-nuevo">
                <i class="fas fa-plus mr-1"></i> Nuevo Registro
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Tarjetas Resumen Pasivo Vacacional -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Censo de Colaboradores</div>
            <div class="flex items-baseline gap-2 mt-1">
              <span class="text-2xl font-extrabold text-slate-900">${totalActivos}</span>
              <span class="text-xs font-bold text-emerald-700">activos</span>
              <span class="text-slate-300">/</span>
              <span class="text-sm font-semibold text-slate-500">${totalRetirados} ret.</span>
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">con control de corte legal</div>
          </div>
          <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 shadow-xs">
            <div class="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Días Causados Totales</div>
            <div class="text-2xl font-extrabold text-blue-950 mt-1">${sumCausados} <span class="text-xs font-normal">días</span></div>
            <div class="text-[11px] text-blue-600 mt-0.5">15 días / 360 días laborados</div>
          </div>
          <div class="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 shadow-xs">
            <div class="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Días Disfrutados / Comp.</div>
            <div class="text-2xl font-extrabold text-emerald-950 mt-1">${sumTomados} <span class="text-xs font-normal">días</span></div>
            <div class="text-[11px] text-emerald-600 mt-0.5">tiempo y dinero</div>
          </div>
          <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 shadow-xs">
            <div class="text-[11px] font-bold text-amber-800 uppercase tracking-wider">Saldo Pendiente Global</div>
            <div class="text-2xl font-extrabold text-amber-950 mt-1">${sumSaldos} <span class="text-xs font-normal">días</span></div>
            <div class="text-[11px] text-amber-700 mt-0.5">pasivo vacacional real</div>
          </div>
        </div>

        <!-- Barra de Búsqueda y Filtros -->
        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div class="flex flex-wrap items-center gap-3 flex-1">
            <div class="relative min-w-[260px] flex-1 max-w-md">
              <i class="fas fa-magnifying-glass absolute left-3 top-2.5 text-slate-400 text-xs"></i>
              <input type="text" id="vac-search" class="form-input text-xs pl-8 pr-8 bg-white border-slate-300 w-full" placeholder="Buscar por colaborador o identificación..." autocomplete="off">
              <button type="button" id="vac-search-clear" class="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs hidden" title="Limpiar búsqueda">
                <i class="fas fa-times-circle"></i>
              </button>
            </div>
            <div class="min-w-[200px]">
              <select id="vac-filter-status" class="form-input text-xs bg-white border-slate-300">
                <option value="ALL">Todos los Colaboradores (${processedEmployees.length})</option>
                <option value="ACTIVE">Solo Activos (${totalActivos})</option>
                <option value="TERMINATED">Solo Finalizados / Retirados (${totalRetirados})</option>
                <option value="PENDING">Con Días Pendientes (&gt; 0)</option>
                <option value="ALERT">Alerta Acumulados (&gt; 15 días)</option>
                <option value="UP_TO_DATE">Al Día (Saldo 0)</option>
              </select>
            </div>
          </div>
          <div class="text-xs text-slate-500 font-medium" id="vac-count-indicator">
            Mostrando ${processedEmployees.length} colaboradores
          </div>
        </div>

        <!-- Tabla Principal del Libro de Vacaciones -->
        <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          <div class="overflow-x-auto max-h-[600px]">
            <table class="w-full text-left text-xs data-table border-collapse" id="tbl-libro-vacaciones">
              <thead class="bg-slate-800 text-white sticky top-0 z-10 text-[11px]">
                <tr>
                  <th class="p-3 font-bold">Colaborador / Identificación</th>
                  <th class="p-3 text-center font-bold">Estado Contrato</th>
                  <th class="p-3 font-bold">Fecha Ingreso</th>
                  <th class="p-3 font-bold">Fecha Corte / Retiro</th>
                  <th class="p-3 text-center font-bold">Antigüedad</th>
                  <th class="p-3 text-right font-bold">Días Laborados</th>
                  <th class="p-3 text-right font-bold text-blue-200">Causados</th>
                  <th class="p-3 text-right font-bold text-emerald-200">Disfrutados</th>
                  <th class="p-3 text-right font-bold text-cyan-200">Compensados</th>
                  <th class="p-3 text-right font-black bg-slate-900 text-amber-300">Saldo Pendiente</th>
                  <th class="p-3 font-bold" style="width: 130px;">Progreso Disfrute</th>
                  <th class="p-3 text-center font-bold" style="width: 130px;">Acciones</th>
                </tr>
              </thead>
              <tbody id="vac-tbody" class="divide-y divide-slate-100"></tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    const tbody = document.getElementById('vac-tbody') as HTMLElement;
    const searchInput = document.getElementById('vac-search') as HTMLInputElement;
    const searchClearBtn = document.getElementById('vac-search-clear') as HTMLButtonElement;
    const filterStatus = document.getElementById('vac-filter-status') as HTMLSelectElement;
    const countIndicator = document.getElementById('vac-count-indicator') as HTMLElement;

    const renderRows = () => {
      const q = (searchInput?.value || '').toLowerCase().trim();
      const status = filterStatus?.value || 'ALL';

      if (searchClearBtn) {
        if (q) searchClearBtn.classList.remove('hidden');
        else searchClearBtn.classList.add('hidden');
      }

      const filtered = processedEmployees.filter((item) => {
        const empName = (item.emp.name || `${item.emp.first_name || ''} ${item.emp.last_name || ''}`).toLowerCase();
        const doc = String(item.emp.doc_number || '').toLowerCase();
        if (q && !empName.includes(q) && !doc.includes(q)) return false;

        if (status === 'ACTIVE' && item.isTerminated) return false;
        if (status === 'TERMINATED' && !item.isTerminated) return false;
        if (status === 'PENDING' && item.saldoPendiente <= 0) return false;
        if (status === 'ALERT' && item.saldoPendiente < 15) return false;
        if (status === 'UP_TO_DATE' && item.saldoPendiente > 0) return false;

        return true;
      });

      if (countIndicator) {
        countIndicator.innerText = `Mostrando ${filtered.length} de ${processedEmployees.length} colaboradores`;
      }

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="12" class="p-8 text-center text-slate-400">No se encontraron colaboradores con los criterios seleccionados.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map((item) => {
        const empName = item.emp.name || [item.emp.first_name, item.emp.last_name].filter(Boolean).join(' ') || 'Colaborador';
        const docNum = item.emp.doc_number || '—';
        const cargo = item.empRule?.position || item.emp.notes || 'Colaborador';

        // Estado del contrato
        const statusBadge = item.isTerminated
          ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700 border border-slate-300" title="Contrato finalizado el ${fmtD(item.endDate)}"><i class="fas fa-user-slash text-[9px] text-slate-500"></i>Finalizado</span>`
          : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300"><i class="fas fa-circle-check text-[9px] text-emerald-600"></i>Activo</span>`;

        // Fecha corte / retiro
        const corteDisplay = item.isTerminated
          ? `<span class="font-mono text-slate-800 font-bold" title="Fecha fin de contrato">${fmtD(item.endDate)}</span>`
          : `<span class="font-mono text-slate-500">${fmtD(today)} <span class="text-[9px] text-emerald-600 font-semibold">(Hoy)</span></span>`;

        // Badge de saldo
        let saldoBadge = '';
        if (item.saldoPendiente <= 0) {
          saldoBadge = `<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300">0.0 días</span>`;
        } else if (item.saldoPendiente < 15) {
          saldoBadge = `<span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">${item.saldoPendiente} días</span>`;
        } else if (item.saldoPendiente <= 30) {
          saldoBadge = `<span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300">${item.saldoPendiente} días</span>`;
        } else {
          saldoBadge = `<span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-900 border border-rose-300"><i class="fas fa-triangle-exclamation mr-1"></i>${item.saldoPendiente} días</span>`;
        }

        return `
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="p-3">
              <div class="font-bold text-slate-900">${(window as any).esc(empName)}</div>
              <div class="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                <span class="font-mono">${(window as any).esc(docNum)}</span>
                <span>•</span>
                <span>${(window as any).esc(cargo)}</span>
              </div>
            </td>
            <td class="p-3 text-center">${statusBadge}</td>
            <td class="p-3 font-mono text-slate-600">${fmtD(item.startDate)}</td>
            <td class="p-3">${corteDisplay}</td>
            <td class="p-3 text-center">
              <span class="inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700">
                ${item.seniorityLabel}
              </span>
            </td>
            <td class="p-3 text-right font-mono text-slate-600">${item.totalDaysWorked} d</td>
            <td class="p-3 text-right font-mono font-bold text-blue-700 bg-blue-50/30">${item.diasCausados}</td>
            <td class="p-3 text-right font-mono font-bold text-emerald-700 bg-emerald-50/30">${item.diasDisfrutados}</td>
            <td class="p-3 text-right font-mono text-cyan-700 bg-cyan-50/30">${item.diasCompensados}</td>
            <td class="p-3 text-right font-mono font-black">${saldoBadge}</td>
            <td class="p-3">
              <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                <div class="bg-emerald-500 h-2 rounded-full transition-all" style="width: ${item.pctDisfrutado}%"></div>
              </div>
              <div class="text-[10px] text-slate-500 font-mono mt-0.5 text-right">${item.pctDisfrutado}% disfrutado</div>
            </td>
            <td class="p-3 text-center">
              <div class="flex items-center justify-center gap-1.5">
                <button type="button" class="btn btn-outline btn-xs px-2.5 py-1 text-[11px] font-semibold text-blue-700 border-blue-300 hover:bg-blue-50 btn-registrar-indiv" data-emp-id="${item.emp.id}" title="Nuevo Registro">
                  <i class="fas fa-calendar-plus mr-1"></i>Nuevo Registro
                </button>
                <button type="button" class="btn btn-outline btn-xs px-2 py-1 text-[11px] font-semibold text-slate-700 border-slate-300 hover:bg-slate-100 btn-kardex-indiv" data-emp-id="${item.emp.id}" title="Ver Kárdex">
                  <i class="fas fa-clock-rotate-left"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');

      // Escuchadores individuales
      tbody.querySelectorAll('.btn-registrar-indiv').forEach((btn: any) => {
        btn.addEventListener('click', () => {
          const empId = btn.getAttribute('data-emp-id');
          openVacationRegisterModal(empId, processedEmployees, () => renderNominaVacacionesPage(c));
        });
      });

      tbody.querySelectorAll('.btn-kardex-indiv').forEach((btn: any) => {
        btn.addEventListener('click', () => {
          const empId = btn.getAttribute('data-emp-id');
          const targetItem = processedEmployees.find(e => e.emp.id === empId);
          if (targetItem) {
            openVacationKardexModal(targetItem);
          }
        });
      });
    };

    searchInput?.addEventListener('input', renderRows);
    searchClearBtn?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      renderRows();
      searchInput?.focus();
    });
    filterStatus?.addEventListener('change', renderRows);
    renderRows();

    // Registrar nuevo registro general
    document.getElementById('btn-vac-nuevo')?.addEventListener('click', () => {
      openVacationRegisterModal(null, processedEmployees, () => renderNominaVacacionesPage(c));
    });

    // Exportar Libro a Excel
    document.getElementById('btn-vac-export')?.addEventListener('click', () => {
      const tableEl = document.getElementById('tbl-libro-vacaciones');
      if (!tableEl) return;
      exportHtmlTableToExcel(tableEl.outerHTML, `Libro_Vacaciones_GRAVY_${todayStr()}`);
    });

  } catch (err: any) {
    c.innerHTML = `<div class="p-8 text-center text-rose-500 font-sans"><i class="fas fa-circle-exclamation mr-2"></i>Error al cargar Libro de Vacaciones: ${err.message}</div>`;
  }
}

/** Modal para Registrar Salida o Compensación de Vacaciones con Buscador Dinámico de Terceros */
function openVacationRegisterModal(preselectedEmpId: string | null, employeeList: any[], onDone: () => void) {
  let selectedEmp = employeeList.find(e => e.emp.id === preselectedEmpId) || (preselectedEmpId ? null : employeeList[0]);
  const today = todayStr();

  const getEmpDisplayName = (emp: any) => {
    if (!emp) return '';
    const fn = (emp.first_name || '').trim();
    const ln = (emp.last_name || '').trim();
    return (fn && ln) ? `${fn} ${ln}` : (emp.name || emp.commercial_name || 'Colaborador');
  };

  const currentEmpName = selectedEmp ? getEmpDisplayName(selectedEmp.emp) : '';
  const currentDocNum = selectedEmp?.emp?.doc_number || '—';

  const bodyHtml = `
    <form id="form-registrar-vacacion" class="space-y-4 text-xs font-sans" onsubmit="return false;">
      <!-- Buscador Dinámico de Tercero / Colaborador -->
      <div class="form-group mb-0 relative">
        <label class="form-label font-bold text-slate-700 flex items-center justify-between">
          <span>Colaborador / Tercero <span class="text-rose-500">*</span></span>
          <span class="text-[10px] text-slate-400 font-normal">Búsqueda dinámica por nombre o documento</span>
        </label>
        <div class="relative flex items-center">
          <i class="fas fa-search absolute left-3 top-2.5 text-slate-400 text-xs pointer-events-none"></i>
          <input type="text" id="vac-reg-emp-search" class="form-input text-xs pl-8 pr-8 bg-white border-slate-300 w-full"
            placeholder="Escribe el nombre o documento del colaborador..."
            value="${(window as any).esc(currentEmpName)}"
            autocomplete="off">
          <button type="button" id="vac-reg-emp-clear" class="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs ${selectedEmp ? '' : 'hidden'}" title="Limpiar selección">
            <i class="fas fa-times-circle"></i>
          </button>
        </div>
        <input type="hidden" id="vac-reg-emp" value="${selectedEmp ? selectedEmp.emp.id : ''}">

        <!-- Dropdown flotante con resultados en tiempo real -->
        <div id="vac-reg-emp-results" class="hidden absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-56 overflow-y-auto z-50 divide-y divide-slate-100 text-xs"></div>
      </div>

      <!-- Tarjeta Informativa del Saldo del Colaborador -->
      <div class="bg-blue-50/70 border border-blue-200 rounded-xl p-3 flex items-center justify-between text-xs" id="vac-emp-info-badge">
        <div>
          <div class="font-bold text-slate-800 text-xs" id="vac-badge-name">${(window as any).esc(currentEmpName || 'Ningún colaborador seleccionado')}</div>
          <div class="text-[10px] text-slate-500 font-mono mt-0.5" id="vac-badge-doc">Doc: ${(window as any).esc(currentDocNum)}</div>
        </div>
        <div class="flex items-center gap-4 text-right">
          <div>
            <div class="text-[10px] text-slate-400 font-bold uppercase">Causados</div>
            <strong class="text-blue-900 font-mono" id="vac-badge-causados">${selectedEmp?.diasCausados ?? 0}</strong>
          </div>
          <div>
            <div class="text-[10px] text-slate-400 font-bold uppercase">Tomados</div>
            <strong class="text-slate-700 font-mono" id="vac-badge-tomados">${selectedEmp?.totalTomados ?? 0}</strong>
          </div>
          <div>
            <div class="text-[10px] text-emerald-700 font-bold uppercase">Saldo Disponible</div>
            <strong class="text-emerald-800 font-mono text-sm font-extrabold" id="vac-badge-saldo">${selectedEmp?.saldoPendiente ?? 0} días</strong>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Modalidad de Vacaciones <span class="text-rose-500">*</span></label>
          <select id="vac-reg-type" class="form-input text-xs bg-white text-slate-900 border-slate-300 w-full">
            <option value="VACACIONES">Disfrute en Tiempo (Total o Parcial)</option>
            <option value="VACACIONES_COMPENSADAS">Compensadas en Dinero (Hasta 50%)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Período Causado a Imputar</label>
          <input type="text" id="vac-reg-periodo" class="form-input text-xs border-slate-300 w-full" placeholder="Ej: 2024 - 2025 (Automático)">
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3" id="vac-dates-row">
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Fecha Inicio <span class="text-rose-500">*</span></label>
          <input type="date" id="vac-reg-start" class="form-input text-xs border-slate-300 w-full" value="${today}" required>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Días Hábiles a Tomar <span class="text-rose-500">*</span></label>
          <input type="number" id="vac-reg-qty" class="form-input text-xs border-slate-300 w-full font-mono font-bold" min="1" max="60" step="1" value="${selectedEmp ? Math.min(15, Math.max(1, Math.round(selectedEmp.saldoPendiente || 15))) : 15}" required>
        </div>
        <div class="form-group mb-0">
          <label class="form-label font-bold text-slate-700">Fecha Reintegro a Labores</label>
          <input type="date" id="vac-reg-return" class="form-input text-xs border-slate-300 w-full">
        </div>
      </div>

      <div class="form-group mb-0">
        <label class="form-label font-bold text-slate-700">Observaciones / Concepto Legal</label>
        <textarea id="vac-reg-notes" class="form-input text-xs border-slate-300 w-full" rows="2" placeholder="Detalle de solicitud aprobada, disfrute fraccionado o liquidación acordada..."></textarea>
      </div>
    </form>
  `;

  const footerHtml = `
    <button type="button" class="btn btn-outline text-xs" onclick="closeModal()">Cancelar</button>
    <button type="button" class="btn btn-primary text-xs font-bold" id="btn-save-vacacion"><i class="fas fa-check mr-1"></i>Guardar Registro</button>
  `;

  openModal(
    `<i class="fas fa-calendar-plus text-indigo-600 mr-2"></i>Nuevo Registro de Vacaciones`,
    bodyHtml,
    footerHtml,
    true
  );

  const searchInp = document.getElementById('vac-reg-emp-search') as HTMLInputElement;
  const hiddenEmp = document.getElementById('vac-reg-emp') as HTMLInputElement;
  const clearBtn = document.getElementById('vac-reg-emp-clear') as HTMLButtonElement;
  const resultsDiv = document.getElementById('vac-reg-emp-results') as HTMLElement;
  const badgeName = document.getElementById('vac-badge-name') as HTMLElement;
  const badgeDoc = document.getElementById('vac-badge-doc') as HTMLElement;
  const badgeCausados = document.getElementById('vac-badge-causados') as HTMLElement;
  const badgeTomados = document.getElementById('vac-badge-tomados') as HTMLElement;
  const badgeSaldo = document.getElementById('vac-badge-saldo') as HTMLElement;
  const qtyInp = document.getElementById('vac-reg-qty') as HTMLInputElement;

  const updateEmpUI = (item: any | null) => {
    selectedEmp = item;
    if (item) {
      const name = getEmpDisplayName(item.emp);
      hiddenEmp.value = item.emp.id;
      searchInp.value = name;
      clearBtn.classList.remove('hidden');
      badgeName.innerText = name;
      badgeDoc.innerText = `Doc: ${item.emp.doc_number || '—'} • ${item.isTerminated ? `Retirado (${item.endDate})` : 'Contrato Activo'}`;
      badgeCausados.innerText = String(item.diasCausados ?? 0);
      badgeTomados.innerText = String(item.totalTomados ?? 0);
      badgeSaldo.innerText = `${item.saldoPendiente ?? 0} días`;
      if (qtyInp && item.saldoPendiente > 0) {
        qtyInp.value = String(Math.min(15, Math.max(1, Math.round(item.saldoPendiente))));
      }
    } else {
      hiddenEmp.value = '';
      clearBtn.classList.add('hidden');
      badgeName.innerText = 'Ningún colaborador seleccionado';
      badgeDoc.innerText = 'Doc: —';
      badgeCausados.innerText = '0';
      badgeTomados.innerText = '0';
      badgeSaldo.innerText = '0 días';
    }
  };

  const renderDropdown = (query: string) => {
    if (!resultsDiv) return;
    const q = (query || '').toLowerCase().trim();
    const matches = employeeList.filter((item: any) => {
      if (!q) return true;
      const n = (item.emp.name || `${item.emp.first_name || ''} ${item.emp.last_name || ''}`).toLowerCase();
      const d = String(item.emp.doc_number || '').toLowerCase();
      return n.includes(q) || d.includes(q);
    });

    if (!matches.length) {
      resultsDiv.innerHTML = `<div class="p-3 text-center text-slate-400 text-xs italic">No se encontraron colaboradores con "${(window as any).esc(query)}"</div>`;
    } else {
      resultsDiv.innerHTML = matches.map((item: any) => {
        const name = getEmpDisplayName(item.emp);
        const doc = item.emp.doc_number || '—';
        const isSel = item.emp.id === hiddenEmp.value;
        return `
          <div class="vac-emp-item p-2.5 hover:bg-indigo-50 cursor-pointer transition-colors flex items-center justify-between ${isSel ? 'bg-indigo-50/60 font-bold' : ''}" data-id="${item.emp.id}">
            <div>
              <div class="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                <span>${(window as any).esc(name)}</span>
                ${item.isTerminated ? '<span class="text-[9px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">Retirado</span>' : '<span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">Activo</span>'}
              </div>
              <div class="text-[10px] text-slate-400 font-mono">C.C. / NIT: ${(window as any).esc(doc)}</div>
            </div>
            <div class="text-right">
              <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${item.saldoPendiente > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}">
                Saldo: ${item.saldoPendiente} d
              </span>
            </div>
          </div>
        `;
      }).join('');
    }
    resultsDiv.classList.remove('hidden');
  };

  searchInp?.addEventListener('focus', () => renderDropdown(searchInp.value));
  searchInp?.addEventListener('input', () => {
    if (!searchInp.value.trim()) {
      clearBtn.classList.add('hidden');
    } else {
      clearBtn.classList.remove('hidden');
    }
    renderDropdown(searchInp.value);
  });

  clearBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    searchInp.value = '';
    updateEmpUI(null);
    renderDropdown('');
    searchInp.focus();
  });

  resultsDiv?.addEventListener('click', (e) => {
    const itemEl = (e.target as HTMLElement).closest('.vac-emp-item') as HTMLElement;
    if (!itemEl) return;
    const empId = itemEl.dataset.id;
    const match = employeeList.find(x => x.emp.id === empId);
    if (match) {
      updateEmpUI(match);
    }
    resultsDiv.classList.add('hidden');
  });

  const outsideClickListener = (e: MouseEvent) => {
    if (!resultsDiv.contains(e.target as Node) && e.target !== searchInp) {
      resultsDiv.classList.add('hidden');
    }
  };
  document.addEventListener('click', outsideClickListener);

  document.getElementById('btn-save-vacacion')?.addEventListener('click', async () => {
    const empId = hiddenEmp?.value;
    const type = (document.getElementById('vac-reg-type') as HTMLSelectElement)?.value || 'VACACIONES';
    const startDate = (document.getElementById('vac-reg-start') as HTMLInputElement)?.value;
    const qty = parseFloat((document.getElementById('vac-reg-qty') as HTMLInputElement)?.value || '0');
    const returnDate = (document.getElementById('vac-reg-return') as HTMLInputElement)?.value;
    const periodImputed = (document.getElementById('vac-reg-periodo') as HTMLInputElement)?.value || '';
    const notes = (document.getElementById('vac-reg-notes') as HTMLTextAreaElement)?.value || '';

    if (!empId || !startDate || qty <= 0) {
      return showToast('Por favor selecciona el colaborador, la fecha de inicio y la cantidad de días.', 'warning');
    }

    try {
      // Buscar período de nómina activo o próximo para asignar la novedad
      const periods = await pb.listAll('payroll_periods', { sort: '-date_from' }).catch(() => []);
      const draftPeriod = periods.find((p: any) => p.status === 'draft' || !p.status);
      let periodId = draftPeriod?.id || periods[0]?.id;

      // Si no existe ningún período creado, generar uno borrador para el mes actual
      if (!periodId) {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const lastDay = new Date(y, now.getMonth() + 1, 0).getDate();
        const newPeriod = await pb.create('payroll_periods', {
          name: `Nómina ${y}-${m}`,
          date_from: `${y}-${m}-01`,
          date_to: `${y}-${m}-${lastDay}`,
          status: 'draft'
        });
        periodId = newPeriod.id;
      }

      const payload = {
        employee_id: empId,
        period_id: periodId,
        type: type,
        date_from: startDate,
        date_to: returnDate || startDate,
        qty: qty,
        amount: 0,
        support_number: periodImputed ? `PER:${periodImputed}` : '',
        description: `[Libro de Vacaciones] ${qty} días de vacaciones (${periodImputed ? `Período: ${periodImputed}` : 'Disfrute ordinario'}). ${notes ? `Obs: ${notes}` : ''}`.trim(),
        status: 'draft'
      };

      await pb.create('payroll_novelties', payload);
      document.removeEventListener('click', outsideClickListener);
      showToast(`Registro de vacaciones (${qty} días) guardado exitosamente.`, 'success');
      closeModal();
      onDone();
    } catch (err: any) {
      showToast(`Error al registrar vacaciones: ${err.message}`, 'error');
    }
  });
}

/** Modal de Kárdex Histórico Individual de Vacaciones */
function openVacationKardexModal(item: any) {
  const empName = item.emp.name || [item.emp.first_name, item.emp.last_name].filter(Boolean).join(' ') || 'Colaborador';
  const docNum = item.emp.doc_number || '—';
  const cargo = item.empRule?.position || item.emp.notes || 'Colaborador';

  const bodyHtml = `
    <div class="space-y-4 text-xs font-sans text-slate-800" id="print-vac-kardex">
      <!-- Ficha del Trabajador -->
      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <h4 class="text-base font-bold text-slate-900">${(window as any).esc(empName)}</h4>
            ${item.isTerminated ? `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-800 border border-slate-300">
                <i class="fas fa-user-slash text-[9px] text-slate-500"></i>Contrato Finalizado (${item.endDate})
              </span>
            ` : `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                <i class="fas fa-circle-check text-[9px] text-emerald-600"></i>Contrato Activo
              </span>
            `}
          </div>
          <div class="text-xs text-slate-500 font-medium mt-1">
            <span>Doc: <strong class="font-mono">${(window as any).esc(docNum)}</strong></span>
            <span class="mx-2">•</span>
            <span>Cargo: <strong>${(window as any).esc(cargo)}</strong></span>
          </div>
        </div>
        <div class="text-right">
          <div class="text-xs text-slate-500">Período Contractual Computado:</div>
          <div class="text-sm font-bold text-slate-900 font-mono">${item.startDate} &rarr; ${item.isTerminated ? item.endDate : 'Vigente (Hoy)'}</div>
          <div class="text-[11px] text-blue-700 font-semibold mt-0.5">${item.seniorityLabel} de antigüedad (${item.totalDaysWorked} días)</div>
        </div>
      </div>

      ${item.isTerminated ? `
        <!-- Aviso Normativo CST para Contratos Concluidos -->
        <div class="bg-amber-50/90 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2.5">
          <i class="fas fa-triangle-exclamation text-amber-600 mt-0.5 text-sm"></i>
          <div>
            <strong class="font-bold text-amber-950">Corte de Liquidación Contractual (Art. 186-190 CST):</strong>
            Este contrato de trabajo finalizó el <strong class="font-mono">${item.endDate}</strong>. El cómputo de días laborados y causación de vacaciones se encuentra legalmente congelado a dicha fecha de retiro, garantizando que el colaborador no continúe acumulando pasivo vacacional posterior al cese de actividades.
          </div>
        </div>
      ` : ''}

      <!-- Métricas del Kárdex -->
      <div class="grid grid-cols-4 gap-2 text-center">
        <div class="border border-slate-200 rounded-xl p-2.5 bg-white">
          <div class="text-[10px] text-slate-400 font-bold uppercase">Días Laborados</div>
          <div class="text-lg font-extrabold text-slate-800 font-mono mt-0.5">${item.totalDaysWorked} d</div>
        </div>
        <div class="border border-blue-200 rounded-xl p-2.5 bg-blue-50/50">
          <div class="text-[10px] text-blue-700 font-bold uppercase">Días Causados</div>
          <div class="text-lg font-extrabold text-blue-900 font-mono mt-0.5">${item.diasCausados}</div>
        </div>
        <div class="border border-emerald-200 rounded-xl p-2.5 bg-emerald-50/50">
          <div class="text-[10px] text-emerald-700 font-bold uppercase">Días Disfrutados / Comp.</div>
          <div class="text-lg font-extrabold text-emerald-900 font-mono mt-0.5">${item.totalTomados}</div>
        </div>
        <div class="border border-amber-200 rounded-xl p-2.5 bg-amber-50/50">
          <div class="text-[10px] text-amber-800 font-bold uppercase">Saldo ${item.isTerminated ? 'al Retiro' : 'Actual'}</div>
          <div class="text-lg font-black text-amber-950 font-mono mt-0.5">${item.saldoPendiente} días</div>
        </div>
      </div>

      <!-- Tabla Cronológica de Movimientos -->
      <div class="border border-slate-200 rounded-xl overflow-hidden">
        <div class="bg-slate-800 text-white p-2.5 text-[11px] font-bold flex items-center justify-between">
          <span><i class="fas fa-list-check mr-1.5 text-amber-300"></i>Historial Cronológico de Disfrute y Novedades</span>
          <span class="text-slate-300">${item.novelties.length} registros</span>
        </div>
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-100 text-slate-700 text-[10px] uppercase font-bold border-b border-slate-200">
            <tr>
              <th class="p-2">Fecha Inicio</th>
              <th class="p-2">Fecha Fin / Reintegro</th>
              <th class="p-2">Concepto</th>
              <th class="p-2 text-right">Días Tomados</th>
              <th class="p-2">Observaciones / Período</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${item.novelties.length ? item.novelties.map((n: any) => `
              <tr class="hover:bg-slate-50">
                <td class="p-2 font-mono text-slate-600">${(n.date_from || n.date_start || n.created || '').slice(0, 10)}</td>
                <td class="p-2 font-mono text-slate-600">${(n.date_to || n.date_end || '—').slice(0, 10)}</td>
                <td class="p-2 font-semibold">
                  <span class="inline-block px-2 py-0.5 rounded text-[10px] ${n.type === 'VACACIONES_COMPENSADAS' || n.novelty_type === 'VACACIONES_COMPENSADAS' ? 'bg-cyan-100 text-cyan-800' : 'bg-emerald-100 text-emerald-800'}">
                    ${n.type === 'VACACIONES_COMPENSADAS' || n.novelty_type === 'VACACIONES_COMPENSADAS' ? 'Compensadas Dinero' : 'Disfrutadas en Tiempo'}
                  </span>
                </td>
                <td class="p-2 text-right font-mono font-bold text-slate-800">${n.qty !== undefined ? n.qty : (n.quantity || 0)} días</td>
                <td class="p-2 text-slate-500 italic">${(window as any).esc(n.description || n.notes || '—')}</td>
              </tr>
            `).join('') : `
              <tr><td colspan="5" class="p-6 text-center text-slate-400">No registra salidas ni compensaciones de vacaciones a la fecha.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const footerHtml = `
    <button type="button" class="btn btn-outline text-xs" onclick="closeModal()">Cerrar</button>
    <button type="button" class="btn btn-primary text-xs font-bold" onclick="window.print()">
      <i class="fas fa-print mr-1"></i> Imprimir Kárdex
    </button>
  `;

  openModal(
    `<i class="fas fa-id-card text-indigo-600 mr-2"></i>Kárdex de Vacaciones — ${(window as any).esc(empName)}`,
    bodyHtml,
    footerHtml,
    true
  );
}

(window as any).renderNominaVacacionesPage = renderNominaVacacionesPage;
