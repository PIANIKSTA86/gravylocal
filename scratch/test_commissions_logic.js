// Pruebas unitarias de lógica de cálculo de comisiones (Gravy v2.0)
const assert = require('assert');

function round2(n) {
  return Math.round((Number(n || 0) + Number.EPSILON) * 100) / 100;
}

function diffDays(dateA, dateB) {
  if (!dateA || !dateB) return 0;
  const a = new Date(String(dateA).slice(0, 10) + 'T00:00:00Z');
  const b = new Date(String(dateB).slice(0, 10) + 'T00:00:00Z');
  if (isNaN(a.getTime()) || isNaN(b.getTime())) return 0;
  return Math.round((a.getTime() - b.getTime()) / 86400000);
}

function applyTimeBracket(scheme, daysElapsed, baseRate, baseAmount) {
  const brackets = Array.isArray(scheme.time_brackets) ? scheme.time_brackets : [];
  if (brackets.length === 0) {
    return { rate: baseRate, commission: round2(baseAmount * (baseRate / 100)) };
  }
  const match = brackets.find((b) => daysElapsed >= b.min_days && daysElapsed <= b.max_days);
  if (!match) return { rate: 0, commission: 0 };
  return { rate: round2(match.rate), commission: round2(baseAmount * (match.rate / 100)) };
}

// 1. Redondeo POS
assert.strictEqual(round2(100000 * 0.0355), 3550);
assert.strictEqual(round2(12345.675), 12345.68);

// 2. Días de recaudo (emisión vs mora)
assert.strictEqual(diffDays('2026-11-25', '2026-11-01'), 24);
assert.strictEqual(diffDays('2026-11-25', '2026-10-15'), 41);

// 3. Escalonado por días de recaudo
const scheme = {
  time_brackets: [
    { min_days: 0, max_days: 30, rate: 5 },
    { min_days: 31, max_days: 60, rate: 3 },
    { min_days: 61, max_days: 999, rate: 0 }
  ]
};
assert.deepStrictEqual(applyTimeBracket(scheme, 24, 5, 1000000), { rate: 5, commission: 50000 });
assert.deepStrictEqual(applyTimeBracket(scheme, 41, 5, 1000000), { rate: 3, commission: 30000 });
assert.deepStrictEqual(applyTimeBracket(scheme, 75, 5, 1000000), { rate: 0, commission: 0 });

// 4. Descuento de devolución + recaudo proporcional con retención
const rawSub = 1000000;
const returnedSub = 200000;
const netSub = Math.max(0, rawSub - returnedSub); // 800,000
const totalInv = 952000; // 800k + 19% IVA
const recaudoConRete = 952000; // Banco + Retefuente cancelan 100%
const fraction = Math.min(1, Math.max(0, recaudoConRete / totalInv));
const baseProp = round2(netSub * fraction);
assert.strictEqual(baseProp, 800000);

console.log('ALL_COMMISSION_UNIT_TESTS_PASSED');
