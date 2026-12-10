/**
 * GRAVY v2.0 — Sembrado Demo (Septiembre 2026 - Diciembre 10, 2026)
 * Módulos: Inmobiliarias (inmo_*) y Construcción (const_*)
 * Destino: empresas/empresa_8096/pb_data/data.db (Puerto 8096)
 */
const path = require('path');
const sqlite3 = require('../node_modules/sqlite3');

const DB_PATH = path.resolve(__dirname, '../empresas/empresa_8096/pb_data/data.db');

function pbId(prefix, n) {
  const p = String(prefix).toLowerCase().replace(/[^a-z0-9]/g, '0');
  const numLen = Math.max(1, 15 - p.length);
  return `${p}${String(n).padStart(numLen, '0')}`.slice(0, 15);
}

function openDb(filePath) {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(filePath, sqlite3.OPEN_READWRITE, (err) => {
      if (err) reject(err);
      else resolve(db);
    });
  });
}

function run(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

function all(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function insertRow(db, table, obj) {
  const keys = Object.keys(obj);
  const placeholders = keys.map(() => '?').join(', ');
  const cols = keys.map((k) => `"${k}"`).join(', ');
  const vals = keys.map((k) => obj[k]);
  await run(db, `INSERT OR IGNORE INTO "${table}" (${cols}) VALUES (${placeholders})`, vals);
}

async function main() {
  const db = await openDb(DB_PATH);
  await run(db, 'PRAGMA busy_timeout = 10000');

  const thirdParties = await all(db, 'SELECT id, name FROM third_parties ORDER BY rowid LIMIT 10');
  if (thirdParties.length < 6) {
    throw new Error('Se requieren al menos 6 terceros en empresa_8096 para sembrar.');
  }
  const tp = thirdParties.map((r) => r.id);

  const branches = await all(db, 'SELECT id FROM branches LIMIT 1');
  const warehouses = await all(db, 'SELECT id FROM warehouses LIMIT 1');
  const costCenters = await all(db, 'SELECT id FROM cost_centers LIMIT 1');
  const branchId = branches[0]?.id || '';
  const warehouseId = warehouses[0]?.id || '';
  const costCenterId = costCenters[0]?.id || '';

  const findAcc = async (codePrefix) => {
    const rows = await all(db, 'SELECT id FROM accounts WHERE code LIKE ? ORDER BY length(code), code LIMIT 1', [`${codePrefix}%`]);
    return rows[0]?.id || '';
  };

  const accIncome = await findAcc('4135') || await findAcc('41');
  const accClient = await findAcc('1305') || await findAcc('13');
  const accAdv = await findAcc('2805') || await findAcc('28') || accClient;
  const accRet = await findAcc('1355') || accClient;
  const accCost = await findAcc('61') || await findAcc('51') || '';
  const accInv = await findAcc('1435') || await findAcc('14') || '';

  await run(db, 'BEGIN IMMEDIATE TRANSACTION');

  try {
    // ══════════════════════════════════════════════════════════════════════════
    // 0. PRODUCTOS / INSUMOS BASE DE CONSTRUCCIÓN (si no existen)
    // ══════════════════════════════════════════════════════════════════════════
    const materials = [
      { id: pbId('mat', 1), code: 'MAT-001', name: 'Cemento Portland Gris x 50kg', unit: 'UND', cost: 32000, base: 36500 },
      { id: pbId('mat', 2), code: 'MAT-002', name: 'Acero Corrugado 1/2" x 6m', unit: 'UND', cost: 28500, base: 33000 },
      { id: pbId('mat', 3), code: 'MAT-003', name: 'Ladrillo Estructural Prensado', unit: 'UND', cost: 1650, base: 2100 },
      { id: pbId('mat', 4), code: 'MAT-004', name: 'Concreto Premezclado 3000 PSI', unit: 'M3', cost: 410000, base: 465000 },
      { id: pbId('mat', 5), code: 'MAT-005', name: 'Cable Eléctrico Cobre #12 THHN (Rollo)', unit: 'ROLLO', cost: 185000, base: 220000 }
    ];

    for (const m of materials) {
      await insertRow(db, 'products', {
        id: m.id, code: m.code, name: m.name, description: m.name, type: 'PRODUCTO', unit: m.unit,
        base_price: m.base, cost_price: m.cost, iva_rate: 19, active: 1,
        income_account_id: accIncome, cost_account_id: accCost, inventory_account_id: accInv,
        ean_code: '', unspsc_code: '', presentacion: m.unit, categoria: 'CONSTRUCCION', linea: 'OBRA',
        precio_venta_2: 0, precio_venta_3: 0, peso: 0, cajas_en_pallet: 0, und_empaque: 1, peso_x_und_empaque: 0,
        is_combo: 0, posicion_arancelaria: '', arancel_rate_default: 0, pais_origen: 'Colombia',
        marca: 'Nacional', modelo: '', visto_bueno_required: 0, visto_bueno_entidad: '', registro_sanitario: '',
        peso_neto: 0, peso_bruto: 0, stock_min: 10, stock_max: 1000, manifest_pdf: '', image: '',
        largo_cm: 0, ancho_cm: 0, alto_cm: 0, is_consigned: 0, consignment_supplier_id: '', consignment_cost: 0,
        auto_calc_price: 0, margin_factor: 0, margin_type: 'markup', rounding_type: 'none',
        track_lots: 0, track_pallets: 0, inc_rate: 0, bag_tax_per_unit: 0, other_tax_rate: 0
      });
    }

    // ══════════════════════════════════════════════════════════════════════════
    // 1. MÓDULO DE INMOBILIARIAS (Sep 2026 - Dic 10, 2026)
    // ══════════════════════════════════════════════════════════════════════════
    const props = [
      { id: pbId('inmp', 1), code: 'INM-001', title: 'Apartamento Ciudad Jardín Piso 6', type: 'APARTAMENTO', address: 'Cra 102 # 14-55 Apto 602', city: 'Cali', neighborhood: 'Ciudad Jardín', owner_id: tp[0], rental_price: 3200000, sale_price: 520000000, commission_rate: 10, status: 'ARRENDADO', social_stratum: 6, area_sqm: 138, rooms: 3, bathrooms: 3, parking_spaces: 2, admon_price: 480000, year_built: 2021, has_elevator: 1, has_pool: 1, has_gym: 1, has_balcony: 1, has_storage: 1, pet_friendly: 1 },
      { id: pbId('inmp', 2), code: 'INM-002', title: 'Local Comercial Av. Granada', type: 'LOCAL', address: 'Av 9N # 15-40 Local 2', city: 'Cali', neighborhood: 'Granada', owner_id: tp[1], rental_price: 5800000, sale_price: 890000000, commission_rate: 10, status: 'ARRENDADO', social_stratum: 5, area_sqm: 95, rooms: 1, bathrooms: 2, parking_spaces: 1, admon_price: 350000, year_built: 2018, has_elevator: 0, has_pool: 0, has_gym: 0, has_balcony: 0, has_storage: 1, pet_friendly: 0 },
      { id: pbId('inmp', 3), code: 'INM-003', title: 'Casa Campestre Condominio Pance', type: 'CASA', address: 'Calle 18 # 122-80 Casa 14', city: 'Cali', neighborhood: 'Pance', owner_id: tp[2], rental_price: 6500000, sale_price: 1250000000, commission_rate: 8, status: 'ARRENDADO', social_stratum: 6, area_sqm: 310, rooms: 4, bathrooms: 5, parking_spaces: 4, admon_price: 780000, year_built: 2020, has_elevator: 0, has_pool: 1, has_gym: 0, has_balcony: 1, has_storage: 1, pet_friendly: 1 },
      { id: pbId('inmp', 4), code: 'INM-004', title: 'Oficina Ejecutiva Centro Empresa', type: 'OFICINA', address: 'Calle 64N # 5B-146 Of 408', city: 'Cali', neighborhood: 'Chipichape', owner_id: tp[9] || tp[3], rental_price: 2900000, sale_price: 410000000, commission_rate: 10, status: 'ARRENDADO', social_stratum: 5, area_sqm: 72, rooms: 2, bathrooms: 1, parking_spaces: 1, admon_price: 420000, year_built: 2019, has_elevator: 1, has_pool: 0, has_gym: 0, has_balcony: 0, has_storage: 0, pet_friendly: 0 },
      { id: pbId('inmp', 5), code: 'INM-005', title: 'Bodega Industrial Acopi Yumbo', type: 'BODEGA', address: 'Cra 32 # 12-90 Bodega 7', city: 'Yumbo', neighborhood: 'Acopi', owner_id: tp[4], rental_price: 7400000, sale_price: 1100000000, commission_rate: 8, status: 'DISPONIBLE', social_stratum: 3, area_sqm: 450, rooms: 2, bathrooms: 3, parking_spaces: 4, admon_price: 0, year_built: 2017, has_elevator: 0, has_pool: 0, has_gym: 0, has_balcony: 0, has_storage: 1, pet_friendly: 0 },
      { id: pbId('inmp', 6), code: 'INM-006', title: 'Apartamento El Ingenio III', type: 'APARTAMENTO', address: 'Cra 83 # 16-22 Apto 301', city: 'Cali', neighborhood: 'El Ingenio', owner_id: tp[5], rental_price: 2150000, sale_price: 360000000, commission_rate: 10, status: 'MANTENIMIENTO', social_stratum: 5, area_sqm: 98, rooms: 3, bathrooms: 2, parking_spaces: 1, admon_price: 320000, year_built: 2015, has_elevator: 1, has_pool: 1, has_gym: 0, has_balcony: 1, has_storage: 0, pet_friendly: 1 }
    ];

    for (const p of props) {
      await insertRow(db, 'inmo_properties', { ...p, notes: 'Inmueble de portafolio demo 8096', active: 1 });
    }

    const contracts = [
      { id: pbId('inmc', 1), number: 'CTO-2026-01', property_id: props[0].id, tenant_id: tp[6], lessor_id: tp[0], start_date: '2026-09-01', end_date: '2027-08-31', monthly_rent: 3200000, increment_percentage: 9.28, status: 'VIGENTE', type: 'ARRENDAMIENTO', description: 'Contrato vivienda urbana 12 meses', term_months: 12 },
      { id: pbId('inmc', 2), number: 'CTO-2026-02', property_id: props[1].id, tenant_id: tp[7], lessor_id: tp[1], start_date: '2026-09-01', end_date: '2027-08-31', monthly_rent: 5800000, increment_percentage: 10, status: 'VIGENTE', type: 'ARRENDAMIENTO', description: 'Contrato local comercial con IVA', term_months: 12 },
      { id: pbId('inmc', 3), number: 'CTO-2026-03', property_id: props[2].id, tenant_id: tp[8], lessor_id: tp[2], start_date: '2026-09-01', end_date: '2027-08-31', monthly_rent: 6500000, increment_percentage: 9.28, status: 'VIGENTE', type: 'ARRENDAMIENTO', description: 'Contrato vivienda campestre', term_months: 12 },
      { id: pbId('inmc', 4), number: 'CTO-2026-04', property_id: props[3].id, tenant_id: tp[3], lessor_id: tp[9] || tp[3], start_date: '2026-09-01', end_date: '2027-08-31', monthly_rent: 2900000, increment_percentage: 9.5, status: 'VIGENTE', type: 'ARRENDAMIENTO', description: 'Contrato oficina comercial', term_months: 12 },
      { id: pbId('inmc', 5), number: 'CTO-2025-11', property_id: props[5].id, tenant_id: tp[4], lessor_id: tp[5], start_date: '2025-10-01', end_date: '2026-09-30', monthly_rent: 2050000, increment_percentage: 9.28, status: 'FINALIZADO', type: 'ARRENDAMIENTO', description: 'Contrato finalizado en sep 2026', term_months: 12 }
    ];

    for (const c of contracts) {
      await insertRow(db, 'inmo_contracts', {
        ...c, notes: 'Contrato demo Sep-Dic 2026', active: c.status === 'VIGENTE' ? 1 : 0,
        implicit_interest_rate: 0, right_of_use_value: 0, lease_liability_value: 0, amortization_table: '[]'
      });
    }

    // Facturas mensuales de arrendamiento: 2026-09, 2026-10, 2026-11, 2026-12
    const periods = [
      { period: '2026-09', date: '2026-09-05', due: '2026-09-15', status: 'paid' },
      { period: '2026-10', date: '2026-10-05', due: '2026-10-15', status: 'paid' },
      { period: '2026-11', date: '2026-11-05', due: '2026-11-15', status: 'posted' },
      { period: '2026-12', date: '2026-12-05', due: '2026-12-15', status: 'posted' }
    ];
    let invCounter = 1;
    for (const pInfo of periods) {
      for (let idx = 0; idx < 4; idx++) {
        const c = contracts[idx];
        const prop = props[idx];
        const rent = c.monthly_rent;
        const isCommercial = prop.type === 'LOCAL' || prop.type === 'OFICINA';
        const tax = isCommercial ? Math.round(rent * 0.19) : 0;
        const admon = prop.admon_price || 0;
        const comm = Math.round(rent * ((prop.commission_rate || 10) / 100));
        const total = rent + tax + admon;
        const netToOwner = rent - comm;
        const invId = pbId('inmi', invCounter);
        const invNum = `IA-${pInfo.period.replace('-', '')}-${String(invCounter).padStart(3, '0')}`;
        const status = (pInfo.period === '2026-12' && idx === 3) ? 'draft' : pInfo.status;

        await insertRow(db, 'inmo_invoices', {
          id: invId, number: invNum, period: pInfo.period, contract_id: c.id,
          date: pInfo.date, due_date: pInfo.due, rent_amount: rent, other_amount: admon,
          tax_amount: tax, commission_amount: comm, net_to_owner: netToOwner, total,
          status, tx_id: '', payout_tx_id: '', notes: `Arriendo ${prop.title} - ${pInfo.period}`
        });

        await insertRow(db, 'inmo_invoice_lines', {
          id: pbId('inml', invCounter * 2 - 1), invoice_id: invId,
          description: `Canon de arrendamiento ${pInfo.period}`, amount: rent,
          account_code: '413505', line_order: 1
        });
        if (admon > 0) {
          await insertRow(db, 'inmo_invoice_lines', {
            id: pbId('inml', invCounter * 2), invoice_id: invId,
            description: `Cuota administración ${pInfo.period}`, amount: admon,
            account_code: '281505', line_order: 2
          });
        }
        invCounter++;
      }
    }

    const maintenances = [
      { id: pbId('inmm', 1), code: 'MNT-2026-01', property_id: props[0].id, contract_id: contracts[0].id, provider_id: tp[4], title: 'Mantenimiento preventivo A/A', type: 'PREVENTIVO', status: 'COMPLETADO', scheduled_date: '2026-09-18', completed_date: '2026-09-19', estimated_cost: 350000, actual_cost: 340000, charged_to: 'PROPIETARIO', is_deducted: 1, description: 'Limpieza y recarga de gas aire acondicionado sala.' },
      { id: pbId('inmm', 2), code: 'MNT-2026-02', property_id: props[1].id, contract_id: contracts[1].id, provider_id: tp[4], title: 'Reparación cortina metálica acceso', type: 'CORRECTIVO', status: 'COMPLETADO', scheduled_date: '2026-10-11', completed_date: '2026-10-12', estimated_cost: 620000, actual_cost: 650000, charged_to: 'INQUILINO', is_deducted: 0, description: 'Cambio de resorte y lubricación riel principal.' },
      { id: pbId('inmm', 3), code: 'MNT-2026-03', property_id: props[2].id, contract_id: contracts[2].id, provider_id: tp[5], title: 'Impermeabilización terraza', type: 'LOCATIVO', status: 'COMPLETADO', scheduled_date: '2026-11-08', completed_date: '2026-11-12', estimated_cost: 1850000, actual_cost: 1790000, charged_to: 'PROPIETARIO', is_deducted: 1, description: 'Aplicación de manto asfáltico en zona húmeda.' },
      { id: pbId('inmm', 4), code: 'MNT-2026-04', property_id: props[5].id, contract_id: contracts[4].id, provider_id: tp[4], title: 'Pintura y resane entrega inmueble', type: 'ENTREGA_DESALOJO', status: 'EN_EJECUCION', scheduled_date: '2026-12-04', completed_date: '', estimated_cost: 1200000, actual_cost: 0, charged_to: 'PROPIETARIO', is_deducted: 0, description: 'Adecuación general tras finalización de contrato.' },
      { id: pbId('inmm', 5), code: 'MNT-2026-05', property_id: props[3].id, contract_id: contracts[3].id, provider_id: tp[5], title: 'Revisión tablero eléctrico oficina', type: 'PREVENTIVO', status: 'PROGRAMADO', scheduled_date: '2026-12-10', completed_date: '', estimated_cost: 280000, actual_cost: 0, charged_to: 'INMOBILIARIA', is_deducted: 0, description: 'Inspección de breakers y luminarias LED.' }
    ];
    const nowIso = '2026-12-10 15:00:00.000Z';
    for (const m of maintenances) {
      await insertRow(db, 'inmo_maintenance', { ...m, attachments: '[]', created: nowIso, updated: nowIso });
    }

    // ══════════════════════════════════════════════════════════════════════════
    // 2. MÓDULO DE CONSTRUCCIÓN (Sep 2026 - Dic 10, 2026)
    // ══════════════════════════════════════════════════════════════════════════
    const projects = [
      {
        id: pbId('cprj', 1), code: 'OBRA-2026-01', name: 'Edificio Residencial Mirador del Sur',
        client_id: tp[9] || tp[0], cost_center_id: costCenterId, warehouse_id: warehouseId, branch_id: branchId,
        contract_type: 'AIU', pct_admin: 10, pct_imprevistos: 5, pct_utilidad: 10,
        advance_pct: 20, advance_total: 170000000, advance_amortized: 68000000,
        retention_pct: 5, retefuente_pct: 2, contract_value: 850000000,
        start_date: '2026-09-01', end_date: '2027-06-30', status: 'active',
        account_cost_id: accCost, account_inv_id: accInv, account_advance_id: accAdv,
        account_retention_id: accRet, account_income_id: accIncome,
        notes: 'Proyecto multifamiliar 6 pisos bajo modalidad AIU.'
      },
      {
        id: pbId('cprj', 2), code: 'OBRA-2026-02', name: 'Adecuación Bodega Logística Norte',
        client_id: tp[1], cost_center_id: costCenterId, warehouse_id: warehouseId, branch_id: branchId,
        contract_type: 'TODO_COSTO', pct_admin: 0, pct_imprevistos: 0, pct_utilidad: 0,
        advance_pct: 30, advance_total: 72000000, advance_amortized: 36000000,
        retention_pct: 5, retefuente_pct: 2, contract_value: 240000000,
        start_date: '2026-09-15', end_date: '2027-01-31', status: 'active',
        account_cost_id: accCost, account_inv_id: accInv, account_advance_id: accAdv,
        account_retention_id: accRet, account_income_id: accIncome,
        notes: 'Reforzamiento de piso industrial, cubierta y red eléctrica.'
      }
    ];
    for (const p of projects) {
      await insertRow(db, 'const_projects', { ...p, created: nowIso, updated: nowIso });
    }

    const chapters = [
      { id: pbId('cchp', 1), project_id: projects[0].id, code: '01', name: 'Preliminares y Cimentación', order_index: 1 },
      { id: pbId('cchp', 2), project_id: projects[0].id, code: '02', name: 'Estructura en Concreto', order_index: 2 },
      { id: pbId('cchp', 3), project_id: projects[0].id, code: '03', name: 'Mampostería y Acabados', order_index: 3 },
      { id: pbId('cchp', 4), project_id: projects[1].id, code: '01', name: 'Demoliciones y Preparación', order_index: 1 },
      { id: pbId('cchp', 5), project_id: projects[1].id, code: '02', name: 'Pisos Industriales', order_index: 2 },
      { id: pbId('cchp', 6), project_id: projects[1].id, code: '03', name: 'Cubierta y Redes Eléctricas', order_index: 3 }
    ];
    for (const ch of chapters) {
      await insertRow(db, 'const_chapters', { ...ch, created: nowIso, updated: nowIso });
    }

    const apuItems = [
      { id: pbId('capu', 1), project_id: projects[0].id, chapter_id: chapters[0].id, code: '01.01', description: 'Localización, replanteo y cerramiento', unit: 'M2', budget_qty: 800, unit_price: 45000, budget_total: 36000000, executed_qty: 800 },
      { id: pbId('capu', 2), project_id: projects[0].id, chapter_id: chapters[0].id, code: '01.02', description: 'Excavación mecánica y zapatas', unit: 'M3', budget_qty: 220, unit_price: 285000, budget_total: 62700000, executed_qty: 220 },
      { id: pbId('capu', 3), project_id: projects[0].id, chapter_id: chapters[1].id, code: '02.01', description: 'Columnas y vigas concreto 3000 PSI', unit: 'M3', budget_qty: 340, unit_price: 780000, budget_total: 265200000, executed_qty: 210 },
      { id: pbId('capu', 4), project_id: projects[0].id, chapter_id: chapters[1].id, code: '02.02', description: 'Acero de refuerzo fy=420 MPa', unit: 'KG', budget_qty: 38000, unit_price: 6800, budget_total: 258400000, executed_qty: 24000 },
      { id: pbId('capu', 5), project_id: projects[0].id, chapter_id: chapters[2].id, code: '03.01', description: 'Muro en ladrillo estructural e=15cm', unit: 'M2', budget_qty: 1400, unit_price: 92000, budget_total: 128800000, executed_qty: 420 },
      { id: pbId('capu', 6), project_id: projects[1].id, chapter_id: chapters[3].id, code: '01.01', description: 'Demolición placa deteriorada y retiro', unit: 'M2', budget_qty: 450, unit_price: 55000, budget_total: 24750000, executed_qty: 450 },
      { id: pbId('capu', 7), project_id: projects[1].id, chapter_id: chapters[4].id, code: '02.01', description: 'Placa piso industrial MR-42 e=18cm', unit: 'M2', budget_qty: 450, unit_price: 265000, budget_total: 119250000, executed_qty: 320 },
      { id: pbId('capu', 8), project_id: projects[1].id, chapter_id: chapters[5].id, code: '03.01', description: 'Acometida eléctrica trifásica y luminarias', unit: 'GLB', budget_qty: 1, unit_price: 48000000, budget_total: 48000000, executed_qty: 0.5 }
    ];
    for (const a of apuItems) {
      await insertRow(db, 'const_apu_items', { ...a, created: nowIso, updated: nowIso });
    }

    const resources = [
      { id: pbId('cres', 1), apu_item_id: apuItems[2].id, resource_type: 'MATERIAL', product_id: materials[3].id, description: 'Concreto Premezclado 3000 PSI', unit: 'M3', yield_qty: 1.05, unit_cost: 410000, subtotal: 430500 },
      { id: pbId('cres', 2), apu_item_id: apuItems[2].id, resource_type: 'MANO_OBRA', product_id: '', description: 'Cuadrilla oficial + ayudante estructura', unit: 'DIA', yield_qty: 0.8, unit_cost: 220000, subtotal: 176000 },
      { id: pbId('cres', 3), apu_item_id: apuItems[2].id, resource_type: 'EQUIPO', product_id: '', description: 'Vibrador de concreto y formaleta metálica', unit: 'DIA', yield_qty: 0.5, unit_cost: 140000, subtotal: 70000 },
      { id: pbId('cres', 4), apu_item_id: apuItems[3].id, resource_type: 'MATERIAL', product_id: materials[1].id, description: 'Acero Corrugado 1/2" x 6m', unit: 'UND', yield_qty: 0.16, unit_cost: 28500, subtotal: 4560 },
      { id: pbId('cres', 5), apu_item_id: apuItems[4].id, resource_type: 'MATERIAL', product_id: materials[2].id, description: 'Ladrillo Estructural Prensado', unit: 'UND', yield_qty: 28, unit_cost: 1650, subtotal: 46200 },
      { id: pbId('cres', 6), apu_item_id: apuItems[4].id, resource_type: 'MATERIAL', product_id: materials[0].id, description: 'Cemento Portland Gris x 50kg', unit: 'UND', yield_qty: 0.35, unit_cost: 32000, subtotal: 11200 },
      { id: pbId('cres', 7), apu_item_id: apuItems[6].id, resource_type: 'MATERIAL', product_id: materials[3].id, description: 'Concreto Premezclado 3000 PSI', unit: 'M3', yield_qty: 0.2, unit_cost: 410000, subtotal: 82000 },
      { id: pbId('cres', 8), apu_item_id: apuItems[7].id, resource_type: 'MATERIAL', product_id: materials[4].id, description: 'Cable Eléctrico Cobre #12 THHN', unit: 'ROLLO', yield_qty: 25, unit_cost: 185000, subtotal: 4625000 }
    ];
    for (const r of resources) {
      await insertRow(db, 'const_apu_resources', { ...r, created: nowIso, updated: nowIso });
    }

    // Actas de Avance de Obra (Sep, Oct, Nov, Dic 2026)
    const acts = [
      {
        id: pbId('cact', 1), project_id: projects[0].id, act_number: 1, code: 'ACTA-OB1-01',
        date: '2026-09-30', period_from: '2026-09-01', period_to: '2026-09-30',
        gross_amount: 98700000, status: 'invoiced', isAiu: true,
        lines: [
          { id: pbId('caln', 1), apu_item_id: apuItems[0].id, prev_qty: 0, current_qty: 800, unit_price: 45000, line_total: 36000000 },
          { id: pbId('caln', 2), apu_item_id: apuItems[1].id, prev_qty: 0, current_qty: 220, unit_price: 285000, line_total: 62700000 }
        ]
      },
      {
        id: pbId('cact', 2), project_id: projects[0].id, act_number: 2, code: 'ACTA-OB1-02',
        date: '2026-10-31', period_from: '2026-10-01', period_to: '2026-10-31',
        gross_amount: 175600000, status: 'invoiced', isAiu: true,
        lines: [
          { id: pbId('caln', 3), apu_item_id: apuItems[2].id, prev_qty: 0, current_qty: 120, unit_price: 780000, line_total: 93600000 },
          { id: pbId('caln', 4), apu_item_id: apuItems[3].id, prev_qty: 0, current_qty: 12058.82, unit_price: 6800, line_total: 82000000 }
        ]
      },
      {
        id: pbId('cact', 3), project_id: projects[0].id, act_number: 3, code: 'ACTA-OB1-03',
        date: '2026-11-30', period_from: '2026-11-01', period_to: '2026-11-30',
        gross_amount: 151400000, status: 'approved', isAiu: true,
        lines: [
          { id: pbId('caln', 5), apu_item_id: apuItems[2].id, prev_qty: 120, current_qty: 90, unit_price: 780000, line_total: 70200000 },
          { id: pbId('caln', 6), apu_item_id: apuItems[3].id, prev_qty: 12058.82, current_qty: 11941.18, unit_price: 6800, line_total: 81200000 }
        ]
      },
      {
        id: pbId('cact', 4), project_id: projects[0].id, act_number: 4, code: 'ACTA-OB1-04',
        date: '2026-12-09', period_from: '2026-12-01', period_to: '2026-12-10',
        gross_amount: 38640000, status: 'pending_billing', isAiu: true,
        lines: [
          { id: pbId('caln', 7), apu_item_id: apuItems[4].id, prev_qty: 0, current_qty: 420, unit_price: 92000, line_total: 38640000 }
        ]
      },
      {
        id: pbId('cact', 5), project_id: projects[1].id, act_number: 1, code: 'ACTA-OB2-01',
        date: '2026-10-30', period_from: '2026-09-15', period_to: '2026-10-30',
        gross_amount: 109550000, status: 'invoiced', isAiu: false,
        lines: [
          { id: pbId('caln', 8), apu_item_id: apuItems[5].id, prev_qty: 0, current_qty: 450, unit_price: 55000, line_total: 24750000 },
          { id: pbId('caln', 9), apu_item_id: apuItems[6].id, prev_qty: 0, current_qty: 320, unit_price: 265000, line_total: 84800000 }
        ]
      }
    ];

    for (const act of acts) {
      const admin = act.isAiu ? Math.round(act.gross_amount * 0.10) : 0;
      const imp = act.isAiu ? Math.round(act.gross_amount * 0.05) : 0;
      const util = act.isAiu ? Math.round(act.gross_amount * 0.10) : 0;
      const iva = act.isAiu ? Math.round(util * 0.19) : Math.round(act.gross_amount * 0.19);
      const rete = Math.round(act.gross_amount * 0.02);
      const advAmort = Math.round(act.gross_amount * 0.20);
      const retGar = Math.round(act.gross_amount * 0.05);
      const net = act.gross_amount + admin + imp + util + iva - rete - advAmort - retGar;

      await insertRow(db, 'const_progress_acts', {
        id: act.id, project_id: act.project_id, act_number: act.act_number, code: act.code,
        date: act.date, period_from: act.period_from, period_to: act.period_to,
        gross_amount: act.gross_amount, admin_amount: admin, imprevistos_amount: imp,
        utilidad_amount: util, iva_amount: iva, retefuente_amount: rete,
        advance_amortization: advAmort, retention_amount: retGar, net_payable: net,
        invoice_id: '', tx_id: '', status: act.status,
        notes: `Acta de avance de obra ${act.code}`, created: nowIso, updated: nowIso
      });

      for (const ln of act.lines) {
        await insertRow(db, 'const_progress_act_lines', {
          ...ln, act_id: act.id, created: nowIso, updated: nowIso
        });
      }
    }

    // Requisiciones de obra (Sep - Dic 2026)
    const reqs = [
      { id: pbId('creq', 1), number: 'REQ-2026-001', project_id: projects[0].id, warehouse_id: warehouseId, date: '2026-09-22', requested_by: 'Ing. Residente Obra 1', status: 'approved', total_cost: 28700000, lines: [{ id: pbId('crln', 1), apu_item_id: apuItems[2].id, product_id: materials[3].id, qty: 70, unit_cost: 410000, line_total: 28700000 }] },
      { id: pbId('creq', 2), number: 'REQ-2026-002', project_id: projects[0].id, warehouse_id: warehouseId, date: '2026-10-18', requested_by: 'Ing. Residente Obra 1', status: 'approved', total_cost: 19950000, lines: [{ id: pbId('crln', 2), apu_item_id: apuItems[3].id, product_id: materials[1].id, qty: 700, unit_cost: 28500, line_total: 19950000 }] },
      { id: pbId('creq', 3), number: 'REQ-2026-003', project_id: projects[0].id, warehouse_id: warehouseId, date: '2026-11-24', requested_by: 'Maestro General', status: 'approved', total_cost: 12150000, lines: [{ id: pbId('crln', 3), apu_item_id: apuItems[4].id, product_id: materials[2].id, qty: 5000, unit_cost: 1650, line_total: 8250000 }, { id: pbId('crln', 4), apu_item_id: apuItems[4].id, product_id: materials[0].id, qty: 121.875, unit_cost: 32000, line_total: 3900000 }] },
      { id: pbId('creq', 4), number: 'REQ-2026-004', project_id: projects[1].id, warehouse_id: warehouseId, date: '2026-12-08', requested_by: 'Coord. Eléctrico', status: 'draft', total_cost: 4625000, lines: [{ id: pbId('crln', 5), apu_item_id: apuItems[7].id, product_id: materials[4].id, qty: 25, unit_cost: 185000, line_total: 4625000 }] }
    ];

    for (const rq of reqs) {
      await insertRow(db, 'const_requisitions', {
        id: rq.id, number: rq.number, project_id: rq.project_id, warehouse_id: rq.warehouse_id,
        date: rq.date, requested_by: rq.requested_by, status: rq.status,
        inv_movement_id: '', tx_id: '', total_cost: rq.total_cost,
        notes: `Requisición de materiales ${rq.number}`, created: nowIso, updated: nowIso
      });
      for (const ln of rq.lines) {
        await insertRow(db, 'const_requisition_lines', {
          ...ln, requisition_id: rq.id, created: nowIso, updated: nowIso
        });
      }
    }

    await run(db, 'COMMIT');
    console.log('[SEED-8096] Sembrado completado con éxito (Sep 2026 - Dic 10, 2026).');
  } catch (err) {
    await run(db, 'ROLLBACK');
    throw err;
  } finally {
    db.close();
  }
}

main().catch((err) => {
  console.error('[SEED-8096] Error:', err);
  process.exit(1);
});
