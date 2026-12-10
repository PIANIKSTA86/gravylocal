/**
 * Suite QA: Configuración Multi-Modalidad de Depreciación de Activos Fijos (Normativa Colombiana)
 * Valida las 4 modalidades, fecha base, redondeo y menor cuantía <= 50 UVT.
 */

const assert = require('assert');

function getNextPeriod(period) {
  const [yr, mo] = period.split('-').map(Number);
  if (isNaN(yr) || isNaN(mo)) return period;
  if (mo >= 12) return `${yr + 1}-01`;
  return `${yr}-${String(mo + 1).padStart(2, '0')}`;
}

function roundByDeprPolicy(value, mode = 'round_peso') {
  if (!isFinite(value)) return 0;
  return mode === 'decimals_2' ? Math.round(value * 100) / 100 : Math.round(value);
}

function getAssetReferenceDateStr(a, config) {
  if (config.reference_date === 'purchase_date') {
    return String(a?.purchase_date || a?.start_service_date || a?.invoice_date || '').trim();
  }
  return String(a?.start_service_date || a?.purchase_date || a?.invoice_date || '').trim();
}

function extractAssetAcquisitionPeriod(a, config) {
  const rawDate = getAssetReferenceDateStr(a, config);
  if (!rawDate) return null;
  const m = rawDate.match(/^(\d{4})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}`;
  return null;
}

function getAssetFirstDepreciationPeriod(a, config) {
  if (a?.is_depreciable === false) return null;
  const acqPeriod = extractAssetAcquisitionPeriod(a, config);
  if (!acqPeriod) return null;
  if (a?.is_immediate_depreciation === true) return acqPeriod;
  if (config.start_policy === 'next_month') return getNextPeriod(acqPeriod);
  return acqPeriod;
}

function evaluateAssetDepreciationForPeriod(a, targetPeriod, config) {
  const cost = Number(a?.cost || 0);
  const isImmediate = a?.is_immediate_depreciation === true;
  const residual = isImmediate ? 0 : Number(a?.residual_value || 0);
  const refDateStr = getAssetReferenceDateStr(a, config);
  const acqPeriod = extractAssetAcquisitionPeriod(a, config);
  const firstEligiblePeriod = getAssetFirstDepreciationPeriod(a, config);

  const maxNIIF = Math.max(0, cost - residual);
  const maxFiscal = Math.max(0, cost);
  const prevAccumNIIF = Math.min(maxNIIF, Math.max(Number(a?.initial_depreciation_niif || 0), Number(a?.accumulated_depreciation_niif || 0)));
  const prevAccumFiscal = Math.min(maxFiscal, Math.max(Number(a?.initial_depreciation_fiscal || 0), Number(a?.accumulated_depreciation_fiscal || 0)));
  const remainingNIIF = Math.max(0, maxNIIF - prevAccumNIIF);
  const remainingFiscal = Math.max(0, maxFiscal - prevAccumFiscal);

  if (firstEligiblePeriod && targetPeriod < firstEligiblePeriod) {
    const isSameMonthWait = config.start_policy === 'next_month' && acqPeriod === targetPeriod;
    return {
      eligible: false,
      reasonCode: isSameMonthWait ? 'same_month_purchase' : 'future_purchase',
      deprNIIF: 0,
      deprFiscal: 0
    };
  }

  const lastPeriod = (a?.last_depreciation_period || '').trim();
  if (lastPeriod && /^\d{4}-\d{2}$/.test(lastPeriod) && targetPeriod <= lastPeriod) {
    return { eligible: false, reasonCode: 'already_closed_period', deprNIIF: 0, deprFiscal: 0 };
  }

  const lifeNIIF = isImmediate ? 1 : (Number(a?.useful_life_niif) || 1);
  const lifeFiscal = isImmediate ? 1 : (Number(a?.useful_life_fiscal) || 1);
  const fullNominalNIIF = isImmediate ? maxNIIF : (maxNIIF / lifeNIIF);
  const fullNominalFiscal = isImmediate ? maxFiscal : (maxFiscal / lifeFiscal);

  let nominalNIIF = roundByDeprPolicy(fullNominalNIIF, config.rounding_mode);
  let nominalFiscal = roundByDeprPolicy(fullNominalFiscal, config.rounding_mode);
  let isProportional = false;
  let activeDays = 0;
  let totalDaysInMonth = 0;

  if (!isImmediate && acqPeriod && targetPeriod === acqPeriod && (config.start_policy === 'calendar_days' || config.start_policy === 'commercial_30')) {
    const [yrStr, moStr] = targetPeriod.split('-');
    const calendarDaysInMonth = new Date(Number(yrStr), Number(moStr), 0).getDate();
    const dayMatch = refDateStr.match(/^\d{4}-\d{2}-(\d{1,2})/);
    const dayOfPurchase = dayMatch ? parseInt(dayMatch[1], 10) : 1;

    if (config.start_policy === 'commercial_30') {
      totalDaysInMonth = 30;
      const clampedDay = Math.min(Math.max(1, dayOfPurchase), 30);
      activeDays = Math.max(1, (30 - clampedDay) + 1);
    } else {
      totalDaysInMonth = calendarDaysInMonth;
      const clampedDay = Math.min(Math.max(1, dayOfPurchase), calendarDaysInMonth);
      activeDays = (calendarDaysInMonth - clampedDay) + 1;
    }

    if (activeDays < totalDaysInMonth) {
      isProportional = true;
      const proportion = activeDays / totalDaysInMonth;
      nominalNIIF = roundByDeprPolicy(fullNominalNIIF * proportion, config.rounding_mode);
      nominalFiscal = roundByDeprPolicy(fullNominalFiscal * proportion, config.rounding_mode);
    }
  }

  const deprNIIF = Math.min(nominalNIIF, remainingNIIF);
  const deprFiscal = Math.min(nominalFiscal, remainingFiscal);
  return { eligible: true, isProportional, activeDays, totalDaysInMonth, deprNIIF, deprFiscal };
}

console.log('=== QA: CONFIGURACIÓN MULTI-MODALIDAD DE DEPRECIACIÓN ===\n');

const baseAsset = {
  code: 'ACT-CFG',
  cost: 6000000,
  residual_value: 0,
  useful_life_niif: 60,
  useful_life_fiscal: 60,
  purchase_date: '2026-01-16',
  start_service_date: '2026-01-16',
  is_depreciable: true
};

// 1. calendar_days (16/31 = $51.613)
const rCal = evaluateAssetDepreciationForPeriod(baseAsset, '2026-01', {
  start_policy: 'calendar_days', reference_date: 'start_service_date', rounding_mode: 'round_peso'
});
assert.strictEqual(rCal.eligible, true);
assert.strictEqual(rCal.deprNIIF, 51613);
console.log('✅ Modalidad 1 (calendar_days): 2026-01-16 => 16/31 = $51.613');

// 2. commercial_30 (15/30 = $50.000; día 31 => 1/30 = $3.333)
const rCom = evaluateAssetDepreciationForPeriod(baseAsset, '2026-01', {
  start_policy: 'commercial_30', reference_date: 'start_service_date', rounding_mode: 'round_peso'
});
assert.strictEqual(rCom.eligible, true);
assert.strictEqual(rCom.activeDays, 15);
assert.strictEqual(rCom.deprNIIF, 50000);

const rCom31 = evaluateAssetDepreciationForPeriod({ ...baseAsset, purchase_date: '2026-01-31', start_service_date: '2026-01-31' }, '2026-01', {
  start_policy: 'commercial_30', reference_date: 'start_service_date', rounding_mode: 'round_peso'
});
assert.strictEqual(rCom31.activeDays, 1);
assert.strictEqual(rCom31.deprNIIF, 3333);
console.log('✅ Modalidad 2 (commercial_30): día 16 => 15/30 ($50.000), día 31 => 1/30 ($3.333)');

// 3. full_purchase_month ($100.000)
const rFull = evaluateAssetDepreciationForPeriod(baseAsset, '2026-01', {
  start_policy: 'full_purchase_month', reference_date: 'start_service_date', rounding_mode: 'round_peso'
});
assert.strictEqual(rFull.eligible, true);
assert.strictEqual(rFull.deprNIIF, 100000);
console.log('✅ Modalidad 3 (full_purchase_month): 2026-01-16 => 100% cuota ($100.000)');

// 4. next_month (omitido en 2026-01, $100.000 en 2026-02)
const rNext1 = evaluateAssetDepreciationForPeriod(baseAsset, '2026-01', {
  start_policy: 'next_month', reference_date: 'start_service_date', rounding_mode: 'round_peso'
});
const rNext2 = evaluateAssetDepreciationForPeriod(baseAsset, '2026-02', {
  start_policy: 'next_month', reference_date: 'start_service_date', rounding_mode: 'round_peso'
});
assert.strictEqual(rNext1.eligible, false);
assert.strictEqual(rNext1.reasonCode, 'same_month_purchase');
assert.strictEqual(rNext2.eligible, true);
assert.strictEqual(rNext2.deprNIIF, 100000);
console.log('✅ Modalidad 4 (next_month): omitido en 2026-01, inicia en 2026-02 ($100.000)');

// 5. reference_date ('purchase_date' vs 'start_service_date')
const diffDatesAsset = { ...baseAsset, purchase_date: '2026-01-05', start_service_date: '2026-01-20' };
const rRefServ = evaluateAssetDepreciationForPeriod(diffDatesAsset, '2026-01', {
  start_policy: 'commercial_30', reference_date: 'start_service_date', rounding_mode: 'round_peso'
});
const rRefPurch = evaluateAssetDepreciationForPeriod(diffDatesAsset, '2026-01', {
  start_policy: 'commercial_30', reference_date: 'purchase_date', rounding_mode: 'round_peso'
});
assert.strictEqual(rRefServ.activeDays, 11); // 30 - 20 + 1
assert.strictEqual(rRefPurch.activeDays, 26); // 30 - 5 + 1
console.log('✅ Fecha base: start_service_date (11d) vs purchase_date (26d) respetada');

// 6. rounding_mode ('decimals_2')
const rDec = evaluateAssetDepreciationForPeriod(baseAsset, '2026-01', {
  start_policy: 'calendar_days', reference_date: 'start_service_date', rounding_mode: 'decimals_2'
});
assert.strictEqual(rDec.deprNIIF, 51612.9);
console.log('✅ Redondeo decimals_2: $51.612,90 exactos');

// 7. <= 50 UVT siempre 100% en mes de compra sin importar la política
const immAsset = { ...baseAsset, cost: 1800000, useful_life_niif: 1, useful_life_fiscal: 1, is_immediate_depreciation: true };
const rImmNext = evaluateAssetDepreciationForPeriod(immAsset, '2026-01', {
  start_policy: 'next_month', reference_date: 'start_service_date', rounding_mode: 'round_peso'
});
assert.strictEqual(rImmNext.eligible, true);
assert.strictEqual(rImmNext.deprNIIF, 1800000);
console.log('✅ Menor cuantía <= 50 UVT: 100% ($1.800.000) en mes de compra bajo cualquier política');

console.log('\n🎉 TODOS LOS ESCENARIOS DE CONFIGURACIÓN PASARON EXITOSAMENTE.');
