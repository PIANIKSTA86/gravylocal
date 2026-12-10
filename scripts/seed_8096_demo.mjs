/**
 * Seed Demo 3 Meses (Oct, Nov, Dic 2026) — Inmobiliaria + Construcción
 * Para Gravy en http://127.0.0.1:8096 (sin alterar Copropiedades ni firmar ante DIAN).
 *
 * Uso:
 *   node scripts/seed_8096_demo.mjs <email> <password> [baseUrl]
 */

const BASE_URL = (process.argv[4] || process.env.PB_URL || 'http://127.0.0.1:8096').replace(/\/$/, '');
const EMAIL = process.argv[2] || process.env.PB_EMAIL || '';
const PASSWORD = process.argv[3] || process.env.PB_PASSWORD || '';

if (!EMAIL || !PASSWORD) {
  console.error('Uso: node scripts/seed_8096_demo.mjs <email> <password> [baseUrl]');
  process.exit(1);
}

let TOKEN = '';

async function api(path, method = 'GET', body = null) {
  const headers = { 'Content-Type': 'application/json' };
  if (TOKEN) headers['Authorization'] = `Bearer ${TOKEN}`;
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) {
    throw new Error(`${method} ${path} -> ${res.status}: ${JSON.stringify(data)}`);
  }
  return data;
}

async function authenticate() {
  for (const endpoint of [
    '/api/collections/users/auth-with-password',
    '/api/collections/_superusers/auth-with-password',
  ]) {
    try {
      const res = await api(endpoint, 'POST', { identity: EMAIL, password: PASSWORD });
      if (res?.token) {
        TOKEN = res.token;
        console.log(`Autenticado vía ${endpoint}`);
        return;
      }
    } catch (_) {}
  }
  throw new Error('No fue posible autenticar en ' + BASE_URL + ' con las credenciales suministradas.');
}

async function findOrCreate(collection, filter, payload) {
  const existing = await api(`/api/collections/${collection}/records?perPage=1&filter=${encodeURIComponent(filter)}`);
  if (existing?.items?.length > 0) return existing.items[0];
  return await api(`/api/collections/${collection}/records`, 'POST', payload);
}

async function main() {
  await authenticate();

  // Catálogos base existentes
  const accountsRes = await api('/api/collections/accounts/records?perPage=200');
  const accounts = accountsRes.items || [];
  const findAcc = (prefix) => accounts.find((a) => String(a.code || '').startsWith(prefix))?.id || null;
  const accCost = findAcc('71') || findAcc('73') || findAcc('61') || findAcc('51');
  const accInv = findAcc('1435') || findAcc('14');
  const accAdv = findAcc('2805') || findAcc('28');
  const accRet = findAcc('1345') || findAcc('1380') || findAcc('13');
  const accInc = findAcc('4130') || findAcc('41');

  // Terceros Demo
  const owner1 = await findOrCreate('third_parties', `nit="900111222"`, {
    name: 'Inversiones El Poblado S.A.S.', nit: '900111222', type: 'PROVEEDOR', email: 'poblado@demo.co', phone: '3001112233', active: true,
  });
  const owner2 = await findOrCreate('third_parties', `nit="71222333"`, {
    name: 'Carlos Andrés Restrepo', nit: '71222333', type: 'PROVEEDOR', email: 'crestrepo@demo.co', phone: '3102223344', active: true,
  });
  const tenant1 = await findOrCreate('third_parties', `nit="901333444"`, {
    name: 'TechSoft Colombia S.A.S.', nit: '901333444', type: 'CLIENTE', email: 'pagos@techsoft.co', phone: '3153334455', active: true,
  });
  const tenant2 = await findOrCreate('third_parties', `nit="43555666"`, {
    name: 'Laura María Gómez', nit: '43555666', type: 'CLIENTE', email: 'laura.gomez@demo.co', phone: '3204445566', active: true,
  });
  const tenant3 = await findOrCreate('third_parties', `nit="901777888"`, {
    name: 'Café & Diseño S.A.S.', nit: '901777888', type: 'CLIENTE', email: 'admin@cafediseno.co', phone: '3185556677', active: true,
  });
  const clientConst1 = await findOrCreate('third_parties', `nit="900888999"`, {
    name: 'Promotora Altos del Parque S.A.', nit: '900888999', type: 'CLIENTE', email: 'obras@altosparque.co', phone: '6044448899', active: true,
  });
  const clientConst2 = await findOrCreate('third_parties', `nit="800999111"`, {
    name: 'Logística Industrial del Valle S.A.', nit: '800999111', type: 'CLIENTE', email: 'proyectos@logivalle.co', phone: '6023339911', active: true,
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // 1. MÓDULO INMOBILIARIA (3 MESES: OCT, NOV, DIC 2026)
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- Poblando Inmobiliaria ---');
  const prop1 = await findOrCreate('inmo_properties', `code="INM-DEMO-01"`, {
    code: 'INM-DEMO-01', title: 'Oficina 502 Torre Empresarial', type: 'OFICINA',
    address: 'Cra 43A # 1-50', city: 'Medellín', owner_id: owner1.id,
    rental_price: 4800000, commission_rate: 10, status: 'ARRENDADO', active: true,
  });
  const prop2 = await findOrCreate('inmo_properties', `code="INM-DEMO-02"`, {
    code: 'INM-DEMO-02', title: 'Apartamento 804 Laureles', type: 'APARTAMENTO',
    address: 'Circular 4 # 70-12', city: 'Medellín', owner_id: owner2.id,
    rental_price: 2900000, commission_rate: 10, status: 'ARRENDADO', active: true,
  });
  const prop3 = await findOrCreate('inmo_properties', `code="INM-DEMO-03"`, {
    code: 'INM-DEMO-03', title: 'Local Comercial Provenza', type: 'LOCAL',
    address: 'Cra 35 # 8A-22', city: 'Medellín', owner_id: owner1.id,
    rental_price: 6500000, commission_rate: 8, status: 'ARRENDADO', active: true,
  });
  const prop4 = await findOrCreate('inmo_properties', `code="INM-DEMO-04"`, {
    code: 'INM-DEMO-04', title: 'Bodega Logística Sur', type: 'BODEGA',
    address: 'Calle 50 Sur # 48-10', city: 'Envigado', owner_id: owner2.id,
    rental_price: 8200000, commission_rate: 8, status: 'DISPONIBLE', active: true,
  });

  const c1 = await findOrCreate('inmo_contracts', `number="CTR-INM-2026-01"`, {
    number: 'CTR-INM-2026-01', property_id: prop1.id, tenant_id: tenant1.id,
    start_date: '2026-06-01', end_date: '2027-05-31', monthly_rent: 4800000,
    increment_percentage: 9.28, status: 'VIGENTE', type: 'EMITIDO', active: true,
    description: 'Arrendamiento Oficina 502 Torre Empresarial',
  });
  const c2 = await findOrCreate('inmo_contracts', `number="CTR-INM-2026-02"`, {
    number: 'CTR-INM-2026-02', property_id: prop2.id, tenant_id: tenant2.id,
    start_date: '2026-07-01', end_date: '2027-06-30', monthly_rent: 2900000,
    increment_percentage: 9.28, status: 'VIGENTE', type: 'EMITIDO', active: true,
    description: 'Arrendamiento Vivienda Apto 804 Laureles',
  });
  const c3 = await findOrCreate('inmo_contracts', `number="CTR-INM-2026-03"`, {
    number: 'CTR-INM-2026-03', property_id: prop3.id, tenant_id: tenant3.id,
    start_date: '2026-08-01', end_date: '2027-07-31', monthly_rent: 6500000,
    increment_percentage: 9.28, status: 'VIGENTE', type: 'EMITIDO', active: true,
    description: 'Arrendamiento Local Comercial Provenza',
  });

  const inmoMonths = [
    { period: '2026-10', date: '2026-10-05', due: '2026-10-15', status: 'paid' },
    { period: '2026-11', date: '2026-11-05', due: '2026-11-15', status: 'paid' },
    { period: '2026-12', date: '2026-12-05', due: '2026-12-15', status: 'posted' },
  ];
  const contractsList = [
    { c: c1, commPct: 10, label: 'Oficina 502' },
    { c: c2, commPct: 10, label: 'Apto 804' },
    { c: c3, commPct: 8,  label: 'Local Provenza' },
  ];

  for (const m of inmoMonths) {
    for (let idx = 0; idx < contractsList.length; idx++) {
      const { c, commPct, label } = contractsList[idx];
      const invNum = `INMO-${m.period.replace('-', '')}-0${idx + 1}`;
      const rent = c.monthly_rent;
      const comm = Math.round((rent * commPct) / 100);
      const netOwner = rent - comm;
      const inv = await findOrCreate('inmo_invoices', `number="${invNum}"`, {
        number: invNum, period: m.period, contract_id: c.id,
        date: m.date, due_date: m.due, rent_amount: rent, other_amount: 0,
        commission_amount: comm, net_to_owner: netOwner, total: rent, status: m.status,
        notes: `Canon ${label} período ${m.period} (Demo)`,
      });
      await findOrCreate('inmo_invoice_lines', `invoice_id="${inv.id}" && line_order=1`, {
        invoice_id: inv.id, description: `Canon de arrendamiento ${label} (${m.period})`,
        amount: rent, account_code: '4155', line_order: 1,
      });
    }
  }

  const maintEvents = [
    { prop: prop1, date: '2026-10-18', type: 'MANTENIMIENTO', title: 'Mantenimiento aire acondicionado central', cost: 450000 },
    { prop: prop2, date: '2026-11-12', type: 'MANTENIMIENTO', title: 'Reparación hidráulica baño principal', cost: 280000 },
    { prop: prop3, date: '2026-12-03', type: 'MEJORA_ESTRUCTURAL', title: 'Adecuación iluminación LED vitrina', cost: 1150000 },
  ];
  for (const ev of maintEvents) {
    await findOrCreate('inmo_property_history', `property_id="${ev.prop.id}" && date="${ev.date}"`, {
      property_id: ev.prop.id, event_type: ev.type, date: ev.date,
      title: ev.title, description: 'Registro demo mantenimiento inmobiliario', cost: ev.cost,
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. MÓDULO CONSTRUCCIÓN (3 MESES: OCT, NOV, DIC 2026 — SIN FIRMA DIAN)
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- Poblando Construcción ---');
  const whObra = await findOrCreate('warehouses', `code="BOD-OBRA-01"`, {
    code: 'BOD-OBRA-01', name: 'Bodega Obra Parque Norte', address: 'Av. Regional Km 4', active: true,
  });
  const ccObra1 = await findOrCreate('cost_centers', `code="OBR-2026-01"`, {
    code: 'OBR-2026-01', name: 'Obra Edificio Altos del Parque', active: true,
  });
  const ccObra2 = await findOrCreate('cost_centers', `code="OBR-2026-02"`, {
    code: 'OBR-2026-02', name: 'Obra Bodega Logística Valle', active: true,
  });

  // Materiales en catálogo + Stock inicial en Bodega de Obra
  const matDefs = [
    { code: 'MAT-CEM-50', name: 'Cemento Gris Uso General x 50kg', cost: 32000, qty: 400 },
    { code: 'MAT-ACE-12', name: 'Varilla Acero Corrugado 1/2" x 6m', cost: 28500, qty: 600 },
    { code: 'MAT-LAD-01', name: 'Ladrillo Estructural #4', cost: 2100, qty: 8000 },
    { code: 'MAT-ARE-M3', name: 'Arena de Río Lavada (M3)', cost: 95000, qty: 120 },
  ];
  const mats = [];
  for (const md of matDefs) {
    const p = await findOrCreate('products', `code="${md.code}"`, {
      code: md.code, name: md.name, type: 'PRODUCTO', unit: 'UND',
      cost: md.cost, price: Math.round(md.cost * 1.25), active: true,
    });
    mats.push({ ...md, id: p.id });

    const existingStock = await api(`/api/collections/inventory_stock/records?perPage=1&filter=${encodeURIComponent(`product_id="${p.id}" && warehouse_id="${whObra.id}"`)}`);
    if (!existingStock?.items?.length) {
      await api('/api/collections/inventory_stock/records', 'POST', {
        product_id: p.id, warehouse_id: whObra.id,
        qty_on_hand: md.qty, avg_cost: md.cost, last_mov_date: '2026-10-01',
      });
    }
  }

  // Proyectos de Obra (1 AIU + 1 Todo Costo)
  const proj1 = await findOrCreate('const_projects', `code="OBR-2026-01"`, {
    code: 'OBR-2026-01', name: 'Edificio Altos del Parque (Torre A)',
    client_id: clientConst1.id, cost_center_id: ccObra1.id, warehouse_id: whObra.id,
    contract_type: 'AIU', pct_admin: 10, pct_imprevistos: 5, pct_utilidad: 5,
    advance_pct: 20, advance_total: 60000000, advance_amortized: 0,
    retention_pct: 5, retefuente_pct: 2, contract_value: 300000000,
    start_date: '2026-10-01', end_date: '2027-06-30', status: 'active',
    account_cost_id: accCost, account_inv_id: accInv,
    account_advance_id: accAdv, account_retention_id: accRet, account_income_id: accInc,
  });

  const proj2 = await findOrCreate('const_projects', `code="OBR-2026-02"`, {
    code: 'OBR-2026-02', name: 'Ampliación Nave Logística Valle',
    client_id: clientConst2.id, cost_center_id: ccObra2.id, warehouse_id: whObra.id,
    contract_type: 'TODO_COSTO', pct_admin: 0, pct_imprevistos: 0, pct_utilidad: 0,
    advance_pct: 0, advance_total: 0, advance_amortized: 0,
    retention_pct: 5, retefuente_pct: 2, contract_value: 145000000,
    start_date: '2026-10-15', end_date: '2027-03-30', status: 'active',
    account_cost_id: accCost, account_inv_id: accInv,
    account_advance_id: accAdv, account_retention_id: accRet, account_income_id: accInc,
  });

  // Capítulos e Ítems APU para Obra 1 (AIU)
  const p1Chapters = [
    { code: '01', name: 'Preliminares y Cimentación', order: 1, items: [
      { code: '01.01', desc: 'Excavación mecánica y retiro de sobrantes', unit: 'M3', qty: 450, price: 68000 },
      { code: '01.02', desc: 'Zapatas y vigas de cimentación en concreto 3000 PSI', unit: 'M3', qty: 120, price: 620000 },
    ]},
    { code: '02', name: 'Estructura en Concreto', order: 2, items: [
      { code: '02.01', desc: 'Columnas y pantallas estructurales', unit: 'M3', qty: 95, price: 780000 },
      { code: '02.02', desc: 'Acero de refuerzo figurado 60.000 PSI', unit: 'KG', qty: 14500, price: 5400 },
    ]},
    { code: '03', name: 'Mampostería y Acabados', order: 3, items: [
      { code: '03.01', desc: 'Muro en ladrillo estructural #4 a la vista', unit: 'M2', qty: 680, price: 74000 },
      { code: '03.02', desc: 'Pañete impermeabilizado fachadas', unit: 'M2', qty: 520, price: 36000 },
    ]},
  ];

  const p1ItemsMap = {};
  for (const chDef of p1Chapters) {
    const ch = await findOrCreate('const_chapters', `project_id="${proj1.id}" && code="${chDef.code}"`, {
      project_id: proj1.id, code: chDef.code, name: chDef.name, order_index: chDef.order,
    });
    for (const itDef of chDef.items) {
      const it = await findOrCreate('const_apu_items', `project_id="${proj1.id}" && code="${itDef.code}"`, {
        project_id: proj1.id, chapter_id: ch.id, code: itDef.code,
        description: itDef.desc, unit: itDef.unit,
        budget_qty: itDef.qty, unit_price: itDef.price,
        budget_total: itDef.qty * itDef.price, executed_qty: 0,
      });
      p1ItemsMap[itDef.code] = it;
    }
  }

  // Capítulos e Ítems APU para Obra 2 (Todo Costo)
  const p2Chapters = [
    { code: '01', name: 'Adecuación de Terreno y Piso Industrial', order: 1, items: [
      { code: '01.01', desc: 'Sub-base granular compactada e=20cm', unit: 'M2', qty: 1200, price: 42000 },
      { code: '01.02', desc: 'Placa piso industrial concreto MR-42', unit: 'M2', qty: 1200, price: 118000 },
    ]},
    { code: '02', name: 'Estructura Metálica y Cubierta', order: 2, items: [
      { code: '02.01', desc: 'Cerchas y correas metálicas pintadas', unit: 'KG', qty: 8500, price: 9800 },
    ]},
  ];
  const p2ItemsMap = {};
  for (const chDef of p2Chapters) {
    const ch = await findOrCreate('const_chapters', `project_id="${proj2.id}" && code="${chDef.code}"`, {
      project_id: proj2.id, code: chDef.code, name: chDef.name, order_index: chDef.order,
    });
    for (const itDef of chDef.items) {
      const it = await findOrCreate('const_apu_items', `project_id="${proj2.id}" && code="${itDef.code}"`, {
        project_id: proj2.id, chapter_id: ch.id, code: itDef.code,
        description: itDef.desc, unit: itDef.unit,
        budget_qty: itDef.qty, unit_price: itDef.price,
        budget_total: itDef.qty * itDef.price, executed_qty: 0,
      });
      p2ItemsMap[itDef.code] = it;
    }
  }

  // Requisiciones de Obra (Oct, Nov, Dic 2026) aprobadas vía API real
  const reqSpecs = [
    { num: 'RQ-DEMO-1001', proj: proj1, date: '2026-10-12', by: 'Ing. Julián Mejía', apu: p1ItemsMap['01.02'], prodIdx: 0, qty: 80 },
    { num: 'RQ-DEMO-1101', proj: proj1, date: '2026-11-08', by: 'Ing. Julián Mejía', apu: p1ItemsMap['02.02'], prodIdx: 1, qty: 150 },
    { num: 'RQ-DEMO-1102', proj: proj2, date: '2026-11-20', by: 'Residente Ana Díaz', apu: p2ItemsMap['01.02'], prodIdx: 3, qty: 25 },
    { num: 'RQ-DEMO-1201', proj: proj1, date: '2026-12-04', by: 'Ing. Julián Mejía', apu: p1ItemsMap['03.01'], prodIdx: 2, qty: 2200 },
  ];

  for (const rq of reqSpecs) {
    const existing = await api(`/api/collections/const_requisitions/records?perPage=1&filter=${encodeURIComponent(`number="${rq.num}"`)}`);
    if (existing?.items?.length > 0) continue;

    const reqRec = await api('/api/collections/const_requisitions/records', 'POST', {
      number: rq.num, project_id: rq.proj.id, warehouse_id: whObra.id,
      date: rq.date, requested_by: rq.by, status: 'draft',
      notes: 'Consumo materiales demo ' + rq.date,
    });
    await api('/api/collections/const_requisition_lines/records', 'POST', {
      requisition_id: reqRec.id, apu_item_id: rq.apu.id,
      product_id: mats[rq.prodIdx].id, qty: rq.qty,
    });
    await api(`/api/const/requisitions/${reqRec.id}/approve`, 'POST');
    console.log(`Requisición aprobada: ${rq.num}`);
  }

  // Actas de Avance (Oct, Nov, Dic 2026) facturadas localmente vía API (SIN firmar ante DIAN)
  const actSpecs = [
    { code: 'DEMO-01-OCT', num: 1, proj: proj1, date: '2026-10-28', apu: p1ItemsMap['01.01'], qty: 280 },
    { code: 'DEMO-01-NOV', num: 2, proj: proj1, date: '2026-11-27', apu: p1ItemsMap['01.02'], qty: 75 },
    { code: 'DEMO-02-NOV', num: 1, proj: proj2, date: '2026-11-29', apu: p2ItemsMap['01.01'], qty: 650 },
    { code: 'DEMO-01-DIC', num: 3, proj: proj1, date: '2026-12-09', apu: p1ItemsMap['02.01'], qty: 40 },
  ];

  for (const ac of actSpecs) {
    const existing = await api(`/api/collections/const_progress_acts/records?perPage=1&filter=${encodeURIComponent(`code="${ac.code}"`)}`);
    if (existing?.items?.length > 0) continue;

    const actRec = await api('/api/collections/const_progress_acts/records', 'POST', {
      project_id: ac.proj.id, act_number: ac.num, code: ac.code,
      date: ac.date, gross_amount: ac.qty * ac.apu.unit_price, status: 'approved',
      notes: 'Acta demo ' + ac.date + ' (sin emisión DIAN)',
    });
    await api('/api/collections/const_progress_act_lines/records', 'POST', {
      act_id: actRec.id, apu_item_id: ac.apu.id,
      prev_qty: 0, current_qty: ac.qty, unit_price: ac.apu.unit_price,
      line_total: ac.qty * ac.apu.unit_price,
    });
    const invRes = await api(`/api/const/acts/${actRec.id}/invoice`, 'POST');
    console.log(`Acta facturada localmente: ${ac.code} -> Neto: $${invRes?.breakdown?.net_payable || 0}`);
  }

  console.log('✅ Seed Demo 3 Meses (Inmobiliaria + Construcción) completado en ' + BASE_URL);
}

main().catch((err) => {
  console.error('❌ Error en seed:', err.message || err);
  process.exit(1);
});
