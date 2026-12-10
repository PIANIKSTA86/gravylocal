import assert from 'node:assert/strict';

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
const ceilTo100 = (val) => (val > 0 ? Math.ceil(round2(val) / 100) * 100 : 0);

console.log('=== TEST 1: Pagar Salarios (CE individual por empleado + descuento dotaciones) ===');
{
  const period = { id: 'per_202612_q1', name: 'Diciembre Q1 2026', date_from: '2026-12-01', date_to: '2026-12-15', branch_id: 'br_1' };
  const payLines = [
    { employee_id: 'emp_1', net_pay: 2500000, dotaciones: 0, expand: { employee_id: { id: 'emp_1', name: 'Ana Gómez', doc_number: '101010' } } },
    { employee_id: 'emp_2', net_pay: 1800000, dotaciones: 200000, expand: { employee_id: { id: 'emp_2', name: 'Luis Pérez', doc_number: '202020' } } },
    { employee_id: 'emp_3', net_pay: 150000, dotaciones: 150000, expand: { employee_id: { id: 'emp_3', name: 'Carlos Ruiz', doc_number: '303030' } } }, // neto 0 tras dotación
  ];

  const periodYYYYMM = (period.date_from || period.date_to).slice(0, 7).replace('-', '');
  const groupedMap = new Map();
  let grandTotal = 0;

  for (const line of payLines) {
    const dotacionEnEspecie = round2(line.dotaciones || 0);
    const rawNetPay = Number(line.net_pay || 0);
    const netPayAmount = dotacionEnEspecie > 0 ? Math.max(0, round2(rawNetPay - dotacionEnEspecie)) : round2(rawNetPay);
    if (netPayAmount <= 0.01) continue;

    const empId = line.employee_id;
    const empDoc = line.expand.employee_id.doc_number;
    const crossDocRef = `NOM-${periodYYYYMM}-EMP-${empDoc}`;
    const groupKey = `${empId}|acc_2505`;
    if (!groupedMap.has(groupKey)) {
      groupedMap.set(groupKey, { accountId: 'acc_2505', thirdPartyId: empId, employeeName: line.expand.employee_id.name, crossDocRef, amount: 0 });
    }
    groupedMap.get(groupKey).amount = round2(groupedMap.get(groupKey).amount + netPayAmount);
    grandTotal = round2(grandTotal + netPayAmount);
  }

  const grouped = Array.from(groupedMap.values());
  assert.equal(grouped.length, 2, 'Solo deben generarse 2 comprobantes individuales (emp_3 quedó en 0 por dotación)');
  assert.equal(grandTotal, 4100000, 'Total neto a pagar debe descontar dotación en especie');

  const createdVouchers = grouped.map((item) => ({
    txData: {
      tx_type_id: 'tx_ce',
      third_party_id: item.thirdPartyId,
      cross_type: 'payroll_payment',
      cross_number: `${period.id}-${item.thirdPartyId}`,
      idempotency_key: `idemp_pay_payroll_${period.id}_${item.thirdPartyId}`,
    },
    lines: [
      { account_id: item.accountId, third_party_id: item.thirdPartyId, cross_doc_ref: item.crossDocRef, debit: item.amount, credit: 0 },
      { account_id: 'acc_1110_banco', third_party_id: item.thirdPartyId, debit: 0, credit: item.amount },
    ]
  }));

  for (const v of createdVouchers) {
    const deb = round2(v.lines.reduce((s, l) => s + l.debit, 0));
    const cred = round2(v.lines.reduce((s, l) => s + l.credit, 0));
    assert.equal(deb, cred, `Comprobante ${v.txData.cross_number} debe estar cuadrado`);
    assert.equal(v.lines.length, 2, 'Cada CE debe tener exactamente 2 líneas (Pasivo vs Banco)');
  }
  assert.equal(createdVouchers[0].lines[0].debit, 2500000);
  assert.equal(createdVouchers[1].lines[0].debit, 1600000);
  assert.equal(createdVouchers[1].lines[0].cross_doc_ref, 'NOM-202612-EMP-202020');
  console.log('  ✓ 2 comprobantes individuales generados, cuadrados, con idempotencia por empleado y descuento de dotación.');
}

console.log('=== TEST 2: Pagar Planilla PILA (Consolidado mensual + Redondeo ↑100 + Intereses de Mora) ===');
{
  // Simulamos 2 períodos (Q1 y Q2) de diciembre 2026 para 2 empleados
  const monthlyLines = [
    // Q1
    { employee_id: 'emp_1', deduction_health: 50000.40, employer_health: 0, deduction_pension: 50000.40, employer_pension: 150001.20, solidarity_fund: 0, employer_arl: 6525.10, caja_comp: 50000.40, sena: 0, icbf: 0 },
    { employee_id: 'emp_2', deduction_health: 80000.00, employer_health: 0, deduction_pension: 80000.00, employer_pension: 240000.00, solidarity_fund: 0, employer_arl: 10440.00, caja_comp: 80000.00, sena: 0, icbf: 0 },
    // Q2
    { employee_id: 'emp_1', deduction_health: 50000.40, employer_health: 0, deduction_pension: 50000.40, employer_pension: 150001.20, solidarity_fund: 0, employer_arl: 6525.10, caja_comp: 50000.40, sena: 0, icbf: 0 },
    { employee_id: 'emp_2', deduction_health: 80000.00, employer_health: 0, deduction_pension: 80000.00, employer_pension: 240000.00, solidarity_fund: 0, employer_arl: 10440.00, caja_comp: 80000.00, sena: 0, icbf: 0 },
  ];

  const empRules = {
    emp_1: { tercero_salud_id: 'tp_eps_sura', tercero_pension_id: 'tp_afp_porvenir', tercero_arl_id: 'tp_arl_sura', tercero_caja_id: 'tp_ccf_comfandi' },
    emp_2: { tercero_salud_id: 'tp_eps_sura', tercero_pension_id: 'tp_afp_proteccion', tercero_arl_id: 'tp_arl_sura', tercero_caja_id: 'tp_ccf_comfandi' },
  };

  const SUBSYSTEMS = [
    { key: 'salud', label: 'Salud (EPS)', concepts: ['deduction_health', 'employer_health'], acc: 'acc_237005', tpField: 'tercero_salud_id' },
    { key: 'pension', label: 'Pensión y FSP (AFP)', concepts: ['deduction_pension', 'employer_pension', 'solidarity_fund'], acc: 'acc_238030', tpField: 'tercero_pension_id' },
    { key: 'arl', label: 'Riesgos Laborales (ARL)', concepts: ['employer_arl'], acc: 'acc_237006', tpField: 'tercero_arl_id' },
    { key: 'ccf', label: 'Caja de Compensación (CCF)', concepts: ['caja_comp'], acc: 'acc_237010', tpField: 'tercero_caja_id' },
  ];

  const liabilityBuckets = new Map();
  const empSubBuckets = new Map();

  for (const line of monthlyLines) {
    const rule = empRules[line.employee_id];
    for (const sub of SUBSYSTEMS) {
      const tpId = rule[sub.tpField];
      for (const c of sub.concepts) {
        const amt = round2(line[c] || 0);
        if (amt <= 0) continue;
        const liabKey = `${sub.acc}|${tpId}`;
        if (!liabilityBuckets.has(liabKey)) liabilityBuckets.set(liabKey, { accountId: sub.acc, thirdPartyId: tpId, amount: 0 });
        liabilityBuckets.get(liabKey).amount = round2(liabilityBuckets.get(liabKey).amount + amt);

        const empSubKey = `${line.employee_id}|${sub.key}|${tpId}`;
        if (!empSubBuckets.has(empSubKey)) empSubBuckets.set(empSubKey, { subsystem: sub.key, thirdPartyId: tpId, exact: 0 });
        empSubBuckets.get(empSubKey).exact = round2(empSubBuckets.get(empSubKey).exact + amt);
      }
    }
  }

  const entityRowsMap = new Map();
  let totalExact = 0;
  let totalRounded = 0;

  for (const empSub of empSubBuckets.values()) {
    const empRounded = ceilTo100(empSub.exact);
    const rowKey = `${empSub.subsystem}|${empSub.thirdPartyId}`;
    if (!entityRowsMap.has(rowKey)) {
      entityRowsMap.set(rowKey, { subsystem: empSub.subsystem, thirdPartyId: empSub.thirdPartyId, exactAmount: 0, roundedAmount: 0 });
    }
    const row = entityRowsMap.get(rowKey);
    row.exactAmount = round2(row.exactAmount + empSub.exact);
    row.roundedAmount = round2(row.roundedAmount + empRounded);
    totalExact = round2(totalExact + empSub.exact);
    totalRounded = round2(totalRounded + empRounded);
  }

  const totalRoundingDiff = round2(totalRounded - totalExact);
  const entityRows = Array.from(entityRowsMap.values());

  // Verificar redondeo por empleado + subsistema:
  // emp_1 salud: 50000.40 + 50000.40 = 100000.80 -> ceilTo100 = 100100
  // emp_2 salud: 80000 + 80000 = 160000 -> ceilTo100 = 160000
  // Total salud PILA = 260100 (exacto = 260000.80, diff = 99.20)
  const saludRow = entityRows.find((r) => r.subsystem === 'salud');
  assert.equal(saludRow.exactAmount, 260000.80);
  assert.equal(saludRow.roundedAmount, 260100);

  // emp_1 arl: 6525.10 + 6525.10 = 13050.20 -> ceilTo100 = 13100
  // emp_2 arl: 10440 + 10440 = 20880 -> ceilTo100 = 20900
  // Total arl PILA = 34000 (exacto = 33930.20, diff = 69.80)
  const arlRow = entityRows.find((r) => r.subsystem === 'arl');
  assert.equal(arlRow.exactAmount, 33930.20);
  assert.equal(arlRow.roundedAmount, 34000);

  // Simular intereses de mora por entidad (ej. 12500 a EPS Sura, 8300 a AFP Porvenir)
  const moraByKey = {
    'salud|tp_eps_sura': 12500,
    'pension|tp_afp_porvenir': 8300
  };
  let totalMora = 0;
  const txLines = [];

  for (const item of liabilityBuckets.values()) {
    txLines.push({ account_id: item.accountId, third_party_id: item.thirdPartyId, debit: item.amount, credit: 0 });
  }
  if (totalRoundingDiff > 0.009) {
    txLines.push({ account_id: 'acc_5395_ajuste', third_party_id: 'tp_company', debit: totalRoundingDiff, credit: 0 });
  }
  for (const row of entityRows) {
    const moraVal = moraByKey[`${row.subsystem}|${row.thirdPartyId}`] || 0;
    if (moraVal > 0) {
      totalMora = round2(totalMora + moraVal);
      txLines.push({ account_id: 'acc_5305_mora', third_party_id: row.thirdPartyId, debit: moraVal, credit: 0 });
    }
  }
  const grandTotalBank = round2(totalRounded + totalMora);
  txLines.push({ account_id: 'acc_1110_banco', third_party_id: 'tp_company', debit: 0, credit: grandTotalBank });

  const sumDebits = round2(txLines.reduce((s, l) => s + l.debit, 0));
  const sumCredits = round2(txLines.reduce((s, l) => s + l.credit, 0));

  assert.equal(sumDebits, sumCredits, 'El comprobante PILA con redondeo e intereses de mora debe cuadrar al centavo');
  assert.equal(totalMora, 20800);
  assert.equal(grandTotalBank, round2(totalRounded + 20800));
  console.log(`  ✓ Consolidado mensual ok: Exacto=$${totalExact}, PILA↑100=$${totalRounded}, Redondeo=$${totalRoundingDiff}, Mora=$${totalMora}, Banco=$${grandTotalBank} (Débitos === Créditos).`);
}

console.log('\nTODOS LOS TESTS PASARON SIN EMITIR DOCUMENTOS ELECTRÓNICOS.');
