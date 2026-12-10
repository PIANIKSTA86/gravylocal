/**
 * Seed Demo Completo 3 Meses (Oct, Nov, Dic 2026) — VITALIA & HUELLAS S.A.S.
 * Puerto: 8097 (sin envío real a DIAN, ambiente pruebas = 2)
 *
 * Cubre los 12 módulos:
 *  1. Inventarios (sedes, bodegas, listas de precios, productos/servicios, stock, movimientos)
 *  2. Clientes (third_parties + clientes)
 *  3. Proveedores (third_parties)
 *  4. Empleados (third_parties + users por rol)
 *  5. Compras (purchase_orders + purchase_invoices + stock + PUC)
 *  6. Ventas POS (pos_registers + pos_shifts + sales_orders + ventas POS)
 *  7. Facturación (dian_resolutions + invoices FV/POS + payments + cartera)
 *  8. Contabilidad (cost_centers + bank_accounts + bank_movements + transactions/tx_lines 100% cuadrados)
 *  9. Nómina (payroll_periods + payroll_novelties + payroll_lines + causación PUC)
 * 10. Activos Fijos NIIF (niif_asset_categories + niif_assets + niif_asset_events + depreciación PUC)
 * 11. Spa de Animales (pets + appointments)
 * 12. Spa de Humanos (spa_clients + appointments)
 *
 * Uso:
 *   node scripts/seed_8097_vitalia_demo.mjs [baseUrl] [email] [password]
 */

const BASE_URL = (process.argv[2] || process.env.PB_URL || 'http://127.0.0.1:8097').replace(/\/$/, '');
const EMAIL = process.argv[3] || process.env.PB_EMAIL || 'admin@vitaliayhuellas.demo';
const PASSWORD = process.argv[4] || process.env.PB_PASSWORD || 'Vitalia2026!';

let TOKEN = '';
let ACCOUNTS = [];
let TX_TYPES = [];
let REAL_USER_ID = '';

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
        console.log(`✅ Autenticado vía ${endpoint} (${EMAIL})`);
        return res.record;
      }
    } catch (_) {}
  }
  throw new Error(`No fue posible autenticar en ${BASE_URL} con ${EMAIL}`);
}

async function findOrCreate(collection, filter, payload) {
  const existing = await api(`/api/collections/${collection}/records?perPage=1&filter=${encodeURIComponent(filter)}`);
  if (existing?.items?.length > 0) return existing.items[0];
  return await api(`/api/collections/${collection}/records`, 'POST', payload);
}

function findAcc(prefixes) {
  const list = Array.isArray(prefixes) ? prefixes : [prefixes];
  for (const p of list) {
    // Prefer exact match, then startsWith
    const exact = ACCOUNTS.find(a => String(a.code) === p && a.active !== false);
    if (exact) return exact.id;
    const pref = ACCOUNTS.find(a => String(a.code || '').startsWith(p) && a.active !== false);
    if (pref) return pref.id;
  }
  return ACCOUNTS[0]?.id || null;
}

function findTxType(code, prefix = null) {
  if (prefix) {
    const exact = TX_TYPES.find(t => t.code === code && t.prefix === prefix);
    if (exact) return exact.id;
  }
  return TX_TYPES.find(t => t.code === code)?.id || TX_TYPES[0]?.id;
}

async function createBalancedTx({ txTypeCode, txPrefix, number, date, description, thirdPartyId, branchId, lines, posShiftId = null }) {
  const txTypeId = findTxType(txTypeCode, txPrefix);
  const existing = await api(`/api/collections/transactions/records?perPage=1&filter=${encodeURIComponent(`number="${number}"`)}`);
  if (existing?.items?.length > 0) return existing.items[0];

  let totalD = 0;
  let totalC = 0;
  for (const l of lines) {
    totalD += Math.round(l.debit || 0);
    totalC += Math.round(l.credit || 0);
  }
  // Auto-balance 1-peso rounding diff if any
  const diff = totalD - totalC;
  if (diff !== 0 && lines.length > 0) {
    if (diff > 0) lines[lines.length - 1].credit = Math.round(lines[lines.length - 1].credit || 0) + diff;
    else lines[lines.length - 1].debit = Math.round(lines[lines.length - 1].debit || 0) + Math.abs(diff);
  }

  const txPayload = {
    tx_type_id: txTypeId,
    number,
    date,
    description,
    third_party_id: thirdPartyId || null,
    branch_id: branchId || null,
    user_id: REAL_USER_ID || null,
    status: 'active',
  };
  if (posShiftId) txPayload.pos_shift_id = posShiftId;

  let tx;
  try {
    tx = await api('/api/collections/transactions/records', 'POST', txPayload);
  } catch (err) {
    console.error('TX FAIL PAYLOAD:', JSON.stringify(txPayload));
    throw err;
  }
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l.accountId || ((l.debit || 0) === 0 && (l.credit || 0) === 0)) continue;
    await api('/api/collections/tx_lines/records', 'POST', {
      tx_id: tx.id,
      account_id: l.accountId,
      debit: Math.round(l.debit || 0),
      credit: Math.round(l.credit || 0),
      description: l.description || description,
      line_order: i + 1,
      third_party_id: l.thirdPartyId || thirdPartyId || null,
      branch_id: branchId || null,
      cost_center_id: l.costCenterId || null,
      cross_doc_ref: l.crossDocRef || '',
    });
  }
  return tx;
}

async function main() {
  console.log(`🚀 Iniciando Seed Demo VITALIA & HUELLAS S.A.S. en ${BASE_URL}...`);
  const adminUser = await authenticate();

  // Cargar catálogos contables PUC y tipos de documento
  const accRes = await api('/api/collections/accounts/records?perPage=500');
  ACCOUNTS = accRes.items || [];
  const ttRes = await api('/api/collections/transaction_types/records?perPage=100');
  TX_TYPES = ttRes.items || [];

  // Cuentas PUC clave (Colombia)
  const PUC = {
    CAJA: findAcc(['110505', '1105']),
    BANCOLOMBIA: findAcc(['11100501', '111005', '1110']),
    DAVIVIENDA: findAcc(['11100502', '111005', '1110']),
    CXC_CLIENTES: findAcc(['130505', '1305']),
    INVENTARIO: findAcc(['143505', '1435', '14']),
    ACT_MAQ: findAcc(['152005', '1520']),
    ACT_MUEBLES: findAcc(['152405', '1524']),
    ACT_COMPUTO: findAcc(['152805', '1528']),
    DEP_ACUM: findAcc(['1592', '159215', '159220']),
    CXP_PROV: findAcc(['220505', '2205']),
    RETEFUENTE_CXP: findAcc(['236540', '2365']),
    RETEICA_CXP: findAcc(['236805', '2368']),
    APORTES_SALUD_PENSION: findAcc(['237005', '2370']),
    FONDO_PENSION_CXP: findAcc(['238030', '2380']),
    IVA_GENERADO: findAcc(['240805', '2408']),
    IVA_DESCONTABLE: findAcc(['240810', '2408']),
    SALARIOS_PAGO: findAcc(['250505', '2505']),
    PROV_PRESTACIONES: findAcc(['261005', '2610']),
    CAPITAL_SOCIAL: findAcc(['311505', '310505', '31']),
    ING_COMERCIO: findAcc(['4135', '413505', '41']),
    ING_SERVICIOS: findAcc(['4155', '4170', '41']),
    GASTO_NOMINA: findAcc(['510506', '5105']),
    GASTO_DEPRECIACION: findAcc(['516015', '5160']),
    GASTO_SERVICIOS: findAcc(['5135', '5195', '51']),
    COSTO_VENTAS: findAcc(['6135', '613505', '61']),
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // 1. SEDES, BODEGAS, CENTROS DE COSTO Y BANCOS
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 1. Sedes, Bodegas, Centros de Costo y Bancos ---');
  const brPoblado = await findOrCreate('branches', 'code="SED-POB"', { code: 'SED-POB', name: 'Sede Principal El Poblado', active: true });
  const brLaureles = await findOrCreate('branches', 'code="SED-LAU"', { code: 'SED-LAU', name: 'Sede Laureles', active: true });

  const whPoblado = await findOrCreate('warehouses', 'code="BOD-POB"', {
    code: 'BOD-POB', name: 'Bodega El Poblado', address: 'Cra 43A # 11-45, Medellín', active: true, branch_id: brPoblado.id,
  });
  const whLaureles = await findOrCreate('warehouses', 'code="BOD-LAU"', {
    code: 'BOD-LAU', name: 'Bodega Laureles', address: 'Circular 4 # 70-18, Medellín', active: true, branch_id: brLaureles.id,
  });

  const ccAdmin = await findOrCreate('cost_centers', 'code="CC-ADM"', { code: 'CC-ADM', name: 'Administración y Dirección', active: true });
  const ccTienda = await findOrCreate('cost_centers', 'code="CC-TND"', { code: 'CC-TND', name: 'Tienda Comercial & POS', active: true });
  const ccSpaMasc = await findOrCreate('cost_centers', 'code="CC-SPAM"', { code: 'CC-SPAM', name: 'Spa & Peluquería de Mascotas', active: true });
  const ccSpaHum = await findOrCreate('cost_centers', 'code="CC-SPAH"', { code: 'CC-SPAH', name: 'Spa & Estética de Humanos', active: true });

  const bankBancolombia = await findOrCreate('bank_accounts', 'number="245-884120-01"', {
    name: 'Bancolombia Cuenta Corriente', bank: 'Bancolombia', number: '245-884120-01',
    account_id: PUC.BANCOLOMBIA, currency: 'COP', active: true,
  });
  const bankDavivienda = await findOrCreate('bank_accounts', 'number="0045-691234-88"', {
    name: 'Davivienda Cuenta Ahorros', bank: 'Davivienda', number: '0045-691234-88',
    account_id: PUC.DAVIVIENDA, currency: 'COP', active: true,
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. USUARIOS DE DEMOSTRACIÓN POR ROL
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 2. Usuarios de sistema por rol ---');
  const demoUsers = [
    { email: 'cajero.poblado@vitaliayhuellas.demo', role: 'cajero', full_name: 'Valentina Montoya (Cajera Poblado)', branch: brPoblado.id, wh: whPoblado.id },
    { email: 'cajero.laureles@vitaliayhuellas.demo', role: 'cajero', full_name: 'Mateo Londoño (Cajero Laureles)', branch: brLaureles.id, wh: whLaureles.id },
    { email: 'spa@vitaliayhuellas.demo', role: 'vendedor', full_name: 'Camila Ospina (Estilista & Spa)', branch: brPoblado.id, wh: whPoblado.id },
    { email: 'contador@vitaliayhuellas.demo', role: 'contador', full_name: 'Carlos Eduardo Mejía (Contador)', branch: brPoblado.id, wh: whPoblado.id },
  ];
  const userMap = { admin: adminUser.id };
  for (const u of demoUsers) {
    const existing = await api(`/api/collections/users/records?perPage=1&filter=${encodeURIComponent(`email="${u.email}"`)}`);
    if (existing?.items?.length > 0) {
      userMap[u.email] = existing.items[0].id;
    } else {
      const created = await api('/api/collections/users/records', 'POST', {
        email: u.email, password: PASSWORD, passwordConfirm: PASSWORD,
        role: u.role, full_name: u.full_name, active: true,
        default_branch_id: u.branch, default_warehouse_id: u.wh,
      });
      userMap[u.email] = created.id;
    }
  }
  const allUsersRes = await api('/api/collections/users/records?perPage=20');
  const validUser = (allUsersRes.items || []).find(u => u.email === 'admin@vitaliayhuellas.demo') || (allUsersRes.items || [])[0];
  REAL_USER_ID = validUser?.id || userMap['contador@vitaliayhuellas.demo'];
  userMap.admin = REAL_USER_ID;

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. TERCEROS: CLIENTES (20), PROVEEDORES (10), EMPLEADOS (8)
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 3. Terceros (Clientes, Proveedores, Empleados) ---');
  const clientesData = [
    { doc: '43850120', type: 'CC', name: 'María Fernanda Pérez Jaramillo', email: 'mf.perez@correo.co', phone: '3104561122', city: 'Medellín', addr: 'Cra 43B # 14-20', limit: 2500000 },
    { doc: '71780345', type: 'CC', name: 'Juan Pablo Aristizábal Gómez', email: 'jparistizabal@correo.co', phone: '3115672233', city: 'Medellín', addr: 'Calle 10 # 38-15', limit: 3000000 },
    { doc: '1037612480', type: 'CC', name: 'Laura Catalina Vélez Correa', email: 'laura.velez@correo.co', phone: '3126783344', city: 'Envigado', addr: 'Cra 43A # 36 Sur-10', limit: 2000000 },
    { doc: '1017205911', type: 'CC', name: 'Sebastián Cardona Restrepo', email: 'sebas.cardona@correo.co', phone: '3147894455', city: 'Medellín', addr: 'Circular 5 # 68-42', limit: 1800000 },
    { doc: '43912870', type: 'CC', name: 'Natalia Echeverri Saldarriaga', email: 'naty.echeverri@correo.co', phone: '3158905566', city: 'Medellín', addr: 'Transversal 39B # 74-18', limit: 3500000 },
    { doc: '900654321', type: 'NIT', dv: '4', name: 'Pet Lovers Boutique S.A.S.', email: 'compras@petlovers.co', phone: '6043214567', city: 'Medellín', addr: 'Av. Las Vegas # 18-90', limit: 15000000, regime: 'COMUN' },
    { doc: '901234567', type: 'NIT', dv: '8', name: 'Club Campestre El Rodeo S.A.', email: 'proveedores@elrodeo.co', phone: '6044441234', city: 'Medellín', addr: 'Calle 2 Sur # 65-20', limit: 20000000, regime: 'COMUN' },
    { doc: '1152448900', type: 'CC', name: 'Isabella Ramírez Ochoa', email: 'isa.ramirez@correo.co', phone: '3169016677', city: 'Sabaneta', addr: 'Cra 45 # 72 Sur-30', limit: 1500000 },
    { doc: '98540210', type: 'CC', name: 'Andrés Felipe Uribe Botero', email: 'af.uribe@correo.co', phone: '3170127788', city: 'Medellín', addr: 'Cra 35 # 7-45', limit: 2500000 },
    { doc: '1036645789', type: 'CC', name: 'Paula Andrea Posada Mesa', email: 'paula.posada@correo.co', phone: '3181238899', city: 'Envigado', addr: 'Calle 37 Sur # 27-14', limit: 2000000 },
    { doc: '1020456789', type: 'CC', name: 'Daniela Giraldo Betancur', email: 'dani.giraldo@correo.co', phone: '3002349900', city: 'Medellín', addr: 'Calle 33 # 78-12', limit: 1500000 },
    { doc: '71385412', type: 'CC', name: 'Santiago Mejía Alzate', email: 'santiago.mejia@correo.co', phone: '3013450011', city: 'Medellín', addr: 'Cra 80 # 44-50', limit: 2200000 },
    { doc: '43620987', type: 'CC', name: 'Claudia Patricia Toro Zapata', email: 'claudia.toro@correo.co', phone: '3024561122', city: 'Envigado', addr: 'Cra 48 # 26 Sur-60', limit: 2800000 },
    { doc: '901482910', type: 'NIT', dv: '2', name: 'Hotel & Spa Provenza S.A.S.', email: 'administracion@hotelprovenza.co', phone: '6045559012', city: 'Medellín', addr: 'Cra 34 # 8A-40', limit: 12000000, regime: 'COMUN' },
    { doc: '1039456123', type: 'CC', name: 'Esteban Quintero Ríos', email: 'esteban.q@correo.co', phone: '3045672233', city: 'Medellín', addr: 'Calle 50 # 64-15', limit: 1500000 },
    { doc: '43210654', type: 'CC', name: 'Juliana Sánchez Hoyos', email: 'juli.sanchez@correo.co', phone: '3056783344', city: 'Medellín', addr: 'Cra 43A # 5A-113', limit: 3000000 },
    { doc: '1128405612', type: 'CC', name: 'Manuela Castaño Suárez', email: 'manu.castano@correo.co', phone: '3107894455', city: 'Itagüí', addr: 'Calle 51 # 49-20', limit: 1200000 },
    { doc: '70560891', type: 'CC', name: 'Ricardo León Franco', email: 'ricardo.franco@correo.co', phone: '3118905566', city: 'Medellín', addr: 'Cra 70 # 32B-18', limit: 2000000 },
    { doc: '900778899', type: 'NIT', dv: '5', name: 'Guardería Canina Happy Paws S.A.S.', email: 'pagos@happypaws.co', phone: '6043337788', city: 'Envigado', addr: 'Loma del Escobero Km 2', limit: 10000000, regime: 'COMUN' },
    { doc: '222222222222', type: '13', name: 'Consumidor Final', email: 'pos@vitaliayhuellas.demo', phone: '6044448520', city: 'Medellín', addr: 'Mostrador POS', limit: 0 },
  ];

  const clients = [];
  for (const c of clientesData) {
    const tp = await findOrCreate('third_parties', `doc_number="${c.doc}"`, {
      type: 'CLIENTE', doc_type: c.type === 'NIT' ? '31' : '13', doc_number: c.doc, dv: c.dv || '',
      name: c.name, email: c.email, phone: c.phone, address: c.addr, city: c.city,
      department: 'Antioquia', country: 'Colombia', tax_regime: c.regime || 'NO_RESP',
      credit_limit: c.limit, payment_days: c.limit > 5000000 ? 30 : 0, active: true,
    });
    clients.push(tp);
    await findOrCreate('clientes', `documento="${c.doc}"`, {
      nombre: c.name, documento: c.doc, limite_credito: c.limit, saldo_actual: 0,
    });
  }

  const proveedoresData = [
    { doc: '890901234', dv: '1', name: 'Alimentos & Mascotas Colombia S.A.S.', email: 'ventas@alimascotas.co', phone: '6044441001', city: 'Medellín', ciiu: '4620' },
    { doc: '900112233', dv: '7', name: 'Laboratorios Dermocosméticos Andinos S.A.', email: 'cartera@dermoandinos.co', phone: '6013214002', city: 'Bogotá D.C.', ciiu: '4645' },
    { doc: '800445566', dv: '3', name: 'Distribuidora Veterinaria del Valle S.A.S.', email: 'pedidos@disvetvalle.co', phone: '6025552003', city: 'Cali', ciiu: '4645' },
    { doc: '901334455', dv: '9', name: 'Suministros Spa & Estética Ltda.', email: 'comercial@suministrosspa.co', phone: '6043123004', city: 'Medellín', ciiu: '4649' },
    { doc: '811023456', dv: '5', name: 'Importadora TechPOS Colombia S.A.S.', email: 'soporte@techpos.co', phone: '6042664005', city: 'Medellín', ciiu: '4651' },
    { doc: '900556677', dv: '2', name: 'Muebles & Diseño Clínico S.A.S.', email: 'proyectos@mueblesclinicos.co', phone: '6043815006', city: 'Itagüí', ciiu: '3110' },
    { doc: '890904567', dv: '8', name: 'Empresas Públicas de Medellín E.S.P.', email: 'facturacion@epm.com.co', phone: '6044444115', city: 'Medellín', ciiu: '3514' },
    { doc: '900887766', dv: '4', name: 'Aromaterapia & Esencias Naturales S.A.S.', email: 'ventas@aromanatural.co', phone: '6043116007', city: 'Envigado', ciiu: '2023' },
    { doc: '800223344', dv: '6', name: 'Papelería y Aseo Institucional Antioquia S.A.S.', email: 'pedidos@papeleriantioquia.co', phone: '6042327008', city: 'Medellín', ciiu: '4649' },
    { doc: '901667788', dv: '0', name: 'Equipos Médicos & Láser de Colombia S.A.S.', email: 'ventas@lasercolombia.co', phone: '6016108009', city: 'Bogotá D.C.', ciiu: '4659' },
  ];
  const suppliers = [];
  for (const p of proveedoresData) {
    const sp = await findOrCreate('third_parties', `doc_number="${p.doc}"`, {
      type: 'PROVEEDOR', doc_type: '31', doc_number: p.doc, dv: p.dv,
      name: p.name, email: p.email, phone: p.phone, address: 'Zona Industrial / Comercial',
      city: p.city, department: p.city === 'Bogotá D.C.' ? 'Bogotá D.C.' : 'Antioquia',
      country: 'Colombia', tax_regime: 'COMUN', is_retention_agent: true, ciiu: p.ciiu,
      payment_days: 30, active: true,
    });
    suppliers.push(sp);
  }

  const empleadosData = [
    { doc: '43120540', name: 'Sofía Restrepo Vélez', role: 'ADMINISTRATIVO', title: 'Gerente General', salary: 6800000, transport: 0, email: 'sofia.restrepo@vitaliayhuellas.demo' },
    { doc: '71980123', name: 'Carlos Eduardo Mejía Gómez', role: 'ADMINISTRATIVO', title: 'Contador Público', salary: 4200000, transport: 0, email: 'contador@vitaliayhuellas.demo' },
    { doc: '1037540981', name: 'Valentina Montoya López', role: 'CAJERO', title: 'Cajera & Asesora POS Poblado', salary: 1850000, transport: 200000, email: 'cajero.poblado@vitaliayhuellas.demo' },
    { doc: '1017189450', name: 'Mateo Londoño Salazar', role: 'CAJERO', title: 'Cajero & Asesor POS Laureles', salary: 1850000, transport: 200000, email: 'cajero.laureles@vitaliayhuellas.demo' },
    { doc: '1036920114', name: 'Camila Ospina Valderrama', role: 'ESTILISTA', title: 'Estilista Canina Senior', salary: 2300000, transport: 200000, email: 'camila.ospina@vitaliayhuellas.demo' },
    { doc: '1152198340', name: 'Tomás Arbeláez Jaramillo', role: 'ESTILISTA', title: 'Groomer & Auxiliar Veterinario', salary: 1950000, transport: 200000, email: 'tomas.arbelaez@vitaliayhuellas.demo' },
    { doc: '43890432', name: 'Lucía Fernanda Cárdenas', role: 'ESTILISTA', title: 'Cosmetóloga & Esteticista Facial', salary: 2600000, transport: 200000, email: 'lucia.cardenas@vitaliayhuellas.demo' },
    { doc: '1020771234', name: 'Sara Isabel Henao Mora', role: 'ESTILISTA', title: 'Masoterapeuta Spa', salary: 2400000, transport: 200000, email: 'sara.henao@vitaliayhuellas.demo' },
  ];
  const employees = [];
  for (const e of empleadosData) {
    const emp = await findOrCreate('third_parties', `doc_number="${e.doc}"`, {
      type: 'EMPLEADO', doc_type: '13', doc_number: e.doc, name: e.name,
      email: e.email, phone: '3001002030', address: 'Medellín', city: 'Medellín',
      department: 'Antioquia', country: 'Colombia', employee_roles: e.role, job_title: e.title,
      bank_name: 'Bancolombia', bank_account_type: 'Ahorros', bank_account: '912' + e.doc.slice(-7),
      active: true,
    });
    employees.push({ ...e, id: emp.id });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. PRODUCTOS, SERVICIOS, LISTAS DE PRECIOS E INVENTARIO INICIAL
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 4. Productos, Servicios, Listas de Precios y Stock ---');
  const lpGeneral = await findOrCreate('listas_precios', 'nombre="General"', { nombre: 'General', activo: true });
  const lpVip = await findOrCreate('listas_precios', 'nombre="Clientes VIP"', { nombre: 'Clientes VIP', activo: true });
  const lpMay = await findOrCreate('listas_precios', 'nombre="Mayorista"', { nombre: 'Mayorista', activo: true });

  const catalogDefs = [
    // TIENDA MASCOTAS (BIENES)
    { code: 'PET-ALM-01', name: 'Royal Canin Mini Adult 7.5kg', type: 'BIEN', cat: 'Alimento Mascotas', iva: 5, cost: 165000, price: 229000, qtyPob: 28, qtyLau: 16 },
    { code: 'PET-ALM-02', name: 'Hills Science Diet Adulto 6.8kg', type: 'BIEN', cat: 'Alimento Mascotas', iva: 5, cost: 178000, price: 245000, qtyPob: 22, qtyLau: 14 },
    { code: 'PET-ALM-03', name: 'Taste of the Wild Pacific Stream 6kg', type: 'BIEN', cat: 'Alimento Mascotas', iva: 5, cost: 192000, price: 268000, qtyPob: 18, qtyLau: 10 },
    { code: 'PET-ALM-04', name: 'Equilibrio Gato Castrado Salmón 1.5kg', type: 'BIEN', cat: 'Alimento Mascotas', iva: 5, cost: 48000, price: 69000, qtyPob: 35, qtyLau: 20 },
    { code: 'PET-SNK-01', name: 'Snacks Naturales Deshidratados Res 150g', type: 'BIEN', cat: 'Snacks Mascotas', iva: 19, cost: 14500, price: 26000, qtyPob: 60, qtyLau: 40 },
    { code: 'PET-SNK-02', name: 'Churu Atún & Salmón x 4 Sobres', type: 'BIEN', cat: 'Snacks Mascotas', iva: 19, cost: 11000, price: 19500, qtyPob: 75, qtyLau: 45 },
    { code: 'PET-ACC-01', name: 'Arnés Ergonómico Antitirones Talla M', type: 'BIEN', cat: 'Accesorios Mascotas', iva: 19, cost: 38000, price: 72000, qtyPob: 25, qtyLau: 15 },
    { code: 'PET-ACC-02', name: 'Cama Ortopédica Viscoelástica Mediana', type: 'BIEN', cat: 'Accesorios Mascotas', iva: 19, cost: 115000, price: 198000, qtyPob: 12, qtyLau: 8 },
    { code: 'PET-ACC-03', name: 'Juguete Kong Classic Mediano', type: 'BIEN', cat: 'Accesorios Mascotas', iva: 19, cost: 34000, price: 62000, qtyPob: 30, qtyLau: 18 },
    { code: 'PET-HIG-01', name: 'Shampoo Dermatológico Clorhexidina 500ml', type: 'BIEN', cat: 'Higiene Mascotas', iva: 19, cost: 32000, price: 58000, qtyPob: 40, qtyLau: 24 },
    { code: 'PET-HIG-02', name: 'Bravecto Antipulgas Perro 10-20kg', type: 'BIEN', cat: 'Salud Mascotas', iva: 0, cost: 88000, price: 128000, qtyPob: 20, qtyLau: 12 },
    { code: 'PET-HIG-03', name: 'Arena Sanitaria Bentonita Lavanda 10kg', type: 'BIEN', cat: 'Higiene Mascotas', iva: 19, cost: 24000, price: 42000, qtyPob: 45, qtyLau: 30 },

    // TIENDA SPA HUMANOS (BIENES)
    { code: 'SPA-COS-01', name: 'Sérum Facial Vitamina C + Ácido Ferúlico 30ml', type: 'BIEN', cat: 'Dermocosmética', iva: 19, cost: 64000, price: 125000, qtyPob: 30, qtyLau: 18 },
    { code: 'SPA-COS-02', name: 'Crema Hidratante Ácido Hialurónico 50ml', type: 'BIEN', cat: 'Dermocosmética', iva: 19, cost: 52000, price: 98000, qtyPob: 35, qtyLau: 22 },
    { code: 'SPA-COS-03', name: 'Protector Solar Toque Seco SPF 50+ 50ml', type: 'BIEN', cat: 'Dermocosmética', iva: 19, cost: 48000, price: 89000, qtyPob: 40, qtyLau: 25 },
    { code: 'SPA-COS-04', name: 'Aceite Esencial Lavanda Orgánica 30ml', type: 'BIEN', cat: 'Aromaterapia', iva: 19, cost: 28000, price: 56000, qtyPob: 42, qtyLau: 20 },
    { code: 'SPA-COS-05', name: 'Exfoliante Corporal Sales del Mar Muerto 400g', type: 'BIEN', cat: 'Cuidado Corporal', iva: 19, cost: 36000, price: 74000, qtyPob: 26, qtyLau: 14 },
    { code: 'SPA-COS-06', name: 'Mascarilla Facial Arcilla Volcánica 120g', type: 'BIEN', cat: 'Dermocosmética', iva: 19, cost: 31000, price: 65000, qtyPob: 32, qtyLau: 18 },
    { code: 'SPA-COS-07', name: 'Vela Masaje Manteca de Karité & Vainilla', type: 'BIEN', cat: 'Aromaterapia', iva: 19, cost: 25000, price: 52000, qtyPob: 38, qtyLau: 20 },
    { code: 'SPA-COS-08', name: 'Kit Home Spa Relajación Total (4 piezas)', type: 'BIEN', cat: 'Kits Regalo', iva: 19, cost: 112000, price: 215000, qtyPob: 15, qtyLau: 10 },

    // SERVICIOS SPA ANIMALES
    { code: 'SRV-PET-01', name: 'Baño y Peluquería Perro Pequeño', type: 'SERVICIO', cat: 'Spa Mascotas', iva: 19, cost: 22000, price: 68000 },
    { code: 'SRV-PET-02', name: 'Baño y Peluquería Perro Mediano', type: 'SERVICIO', cat: 'Spa Mascotas', iva: 19, cost: 28000, price: 85000 },
    { code: 'SRV-PET-03', name: 'Baño y Peluquería Perro Grande', type: 'SERVICIO', cat: 'Spa Mascotas', iva: 19, cost: 38000, price: 115000 },
    { code: 'SRV-PET-04', name: 'Baño Medicado Dermatológico & Ozonoterapia', type: 'SERVICIO', cat: 'Spa Mascotas', iva: 19, cost: 32000, price: 95000 },
    { code: 'SRV-PET-05', name: 'Spa Relajante Canino (Hidromasaje + Aromaterapia)', type: 'SERVICIO', cat: 'Spa Mascotas', iva: 19, cost: 40000, price: 130000 },
    { code: 'SRV-PET-06', name: 'Baño Gato Sin Estrés + Deslanado', type: 'SERVICIO', cat: 'Spa Mascotas', iva: 19, cost: 25000, price: 78000 },
    { code: 'SRV-PET-07', name: 'Corte de Uñas, Limpieza Oídos y Glándulas', type: 'SERVICIO', cat: 'Spa Mascotas', iva: 19, cost: 8000, price: 28000 },

    // SERVICIOS SPA HUMANOS
    { code: 'SRV-HUM-01', name: 'Masaje Relajante Corporal 60 Minutos', type: 'SERVICIO', cat: 'Spa Humanos', iva: 19, cost: 45000, price: 145000 },
    { code: 'SRV-HUM-02', name: 'Limpieza Facial Profunda + Hidratación LED', type: 'SERVICIO', cat: 'Spa Humanos', iva: 19, cost: 52000, price: 165000 },
    { code: 'SRV-HUM-03', name: 'Drenaje Linfático Manual 60 Minutos', type: 'SERVICIO', cat: 'Spa Humanos', iva: 19, cost: 42000, price: 138000 },
    { code: 'SRV-HUM-04', name: 'Ritual Piedras Calientes & Aromaterapia 75 Min', type: 'SERVICIO', cat: 'Spa Humanos', iva: 19, cost: 58000, price: 185000 },
    { code: 'SRV-HUM-05', name: 'Manicure & Pedicure Spa Semi-permanente', type: 'SERVICIO', cat: 'Spa Humanos', iva: 19, cost: 30000, price: 95000 },
    { code: 'SRV-HUM-06', name: 'Sesión Depilación Láser Diodo (Zona Grande)', type: 'SERVICIO', cat: 'Spa Humanos', iva: 19, cost: 65000, price: 210000 },
    { code: 'SRV-HUM-07', name: 'Día de Spa Parejas VIP (Circuito + Masaje + Vino)', type: 'SERVICIO', cat: 'Spa Humanos', iva: 19, cost: 160000, price: 490000 },
  ];

  const products = [];
  let totalInitInvValue = 0;
  for (const d of catalogDefs) {
    const p = await findOrCreate('products', `code="${d.code}"`, {
      code: d.code, name: d.name, type: d.type, unit: d.type === 'BIEN' ? 'UND' : 'SRV',
      iva_rate: d.iva, cost_price: d.cost, base_price: d.price,
      precio_venta_2: Math.round(d.price * 0.92), precio_venta_3: Math.round(d.price * 0.85),
      categoria: d.cat, active: true, stock_min: d.type === 'BIEN' ? 5 : 0, stock_max: d.type === 'BIEN' ? 100 : 0,
      income_account_id: d.type === 'BIEN' ? PUC.ING_COMERCIO : PUC.ING_SERVICIOS,
      cost_account_id: PUC.COSTO_VENTAS,
      inventory_account_id: d.type === 'BIEN' ? PUC.INVENTARIO : null,
    });
    products.push({ ...d, id: p.id });

    // Precios por lista
    await findOrCreate('precios_producto', `producto_id="${p.id}" && lista_precio_id="${lpGeneral.id}"`, {
      producto_id: p.id, lista_precio_id: lpGeneral.id, precio: d.price,
    });
    await findOrCreate('precios_producto', `producto_id="${p.id}" && lista_precio_id="${lpVip.id}"`, {
      producto_id: p.id, lista_precio_id: lpVip.id, precio: Math.round(d.price * 0.92),
    });

    if (d.type === 'BIEN') {
      totalInitInvValue += (d.qtyPob + d.qtyLau) * d.cost;
      const stPob = await api(`/api/collections/inventory_stock/records?perPage=1&filter=${encodeURIComponent(`product_id="${p.id}" && warehouse_id="${whPoblado.id}"`)}`);
      if (!stPob?.items?.length) {
        await api('/api/collections/inventory_stock/records', 'POST', {
          product_id: p.id, warehouse_id: whPoblado.id, qty_on_hand: d.qtyPob, avg_cost: d.cost, last_mov_date: '2026-10-01',
        });
      }
      const stLau = await api(`/api/collections/inventory_stock/records?perPage=1&filter=${encodeURIComponent(`product_id="${p.id}" && warehouse_id="${whLaureles.id}"`)}`);
      if (!stLau?.items?.length) {
        await api('/api/collections/inventory_stock/records', 'POST', {
          product_id: p.id, warehouse_id: whLaureles.id, qty_on_hand: d.qtyLau, avg_cost: d.cost, last_mov_date: '2026-10-01',
        });
      }
    }
  }

  // Movimiento de Traslado de inventario demo entre bodegas
  const trExist = await api('/api/collections/inventory_movements/records?perPage=1&filter=number%3D%22TR-2026-001%22');
  if (!trExist?.items?.length) {
    const trMov = await api('/api/collections/inventory_movements/records', 'POST', {
      number: 'TR-2026-001', mov_type: 'TRASLADO', date: '2026-10-15',
      warehouse_id: whPoblado.id, dest_warehouse_id: whLaureles.id,
      notes: 'Traslado de mercancía de El Poblado a Sede Laureles', status: 'applied', branch_id: brPoblado.id,
    });
    await api('/api/collections/inventory_movement_lines/records', 'POST', {
      movement_id: trMov.id, product_id: products[0].id, qty: 4, unit_cost: products[0].cost, line_order: 1,
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. ACTIVOS FIJOS NIIF (4 Categorías, 8 Activos, Eventos) + APERTURA CONTABLE
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 5. Activos Fijos NIIF y Comprobante de Apertura ---');
  const catMaq = await findOrCreate('niif_asset_categories', 'code="CAT-MAQ"', {
    code: 'CAT-MAQ', name: 'Maquinaria y Equipo Spa / Peluquería', useful_life_niif_default: 120, useful_life_fiscal_default: 120,
    depreciation_method_default: 'linea_recta', residual_value_percent_default: 10, active: true,
    account_asset_id: PUC.ACT_MAQ, account_depr_accum_id: PUC.DEP_ACUM, account_depr_expense_id: PUC.GASTO_DEPRECIACION,
  });
  const catMue = await findOrCreate('niif_asset_categories', 'code="CAT-MUE"', {
    code: 'CAT-MUE', name: 'Muebles, Camillas y Enseres', useful_life_niif_default: 120, useful_life_fiscal_default: 120,
    depreciation_method_default: 'linea_recta', residual_value_percent_default: 5, active: true,
    account_asset_id: PUC.ACT_MUEBLES, account_depr_accum_id: PUC.DEP_ACUM, account_depr_expense_id: PUC.GASTO_DEPRECIACION,
  });
  const catComp = await findOrCreate('niif_asset_categories', 'code="CAT-CMP"', {
    code: 'CAT-CMP', name: 'Equipo de Cómputo y Terminales POS', useful_life_niif_default: 60, useful_life_fiscal_default: 60,
    depreciation_method_default: 'linea_recta', residual_value_percent_default: 0, active: true,
    account_asset_id: PUC.ACT_COMPUTO, account_depr_accum_id: PUC.DEP_ACUM, account_depr_expense_id: PUC.GASTO_DEPRECIACION,
  });

  const assetsDefs = [
    { code: 'AF-001', name: 'Equipo Láser Diodo Estético Soprano', cat: catMaq.id, cc: ccSpaHum.id, cost: 38000000, life: 120, res: 3800000, loc: 'Cabina Láser - El Poblado', brand: 'Alma Lasers', accId: PUC.ACT_MAQ },
    { code: 'AF-002', name: 'Bañera Hidráulica Acero Inox Mascotas #1', cat: catMaq.id, cc: ccSpaMasc.id, cost: 7200000, life: 120, res: 720000, loc: 'Zona Baño - El Poblado', brand: 'GroomPro', accId: PUC.ACT_MAQ },
    { code: 'AF-003', name: 'Bañera Hidráulica Acero Inox Mascotas #2', cat: catMaq.id, cc: ccSpaMasc.id, cost: 7200000, life: 120, res: 720000, loc: 'Zona Baño - Laureles', brand: 'GroomPro', accId: PUC.ACT_MAQ },
    { code: 'AF-004', name: 'Camilla Eléctrica Spa Humanos x 3', cat: catMue.id, cc: ccSpaHum.id, cost: 13500000, life: 120, res: 675000, loc: 'Cabinas 1-3 El Poblado', brand: 'MedSpa', accId: PUC.ACT_MUEBLES },
    { code: 'AF-005', name: 'Estantería & Recepción Diseño Vitrinas', cat: catMue.id, cc: ccTienda.id, cost: 11800000, life: 120, res: 590000, loc: 'Tienda Principal', brand: 'Muebles Clínicos', accId: PUC.ACT_MUEBLES },
    { code: 'AF-006', name: 'Terminal POS Táctil + Impresora + Cajón #1', cat: catComp.id, cc: ccTienda.id, cost: 4800000, life: 60, res: 0, loc: 'Caja El Poblado', brand: 'Epson / Sunmi', accId: PUC.ACT_COMPUTO },
    { code: 'AF-007', name: 'Terminal POS Táctil + Impresora + Cajón #2', cat: catComp.id, cc: ccTienda.id, cost: 4800000, life: 60, res: 0, loc: 'Caja Laureles', brand: 'Epson / Sunmi', accId: PUC.ACT_COMPUTO },
    { code: 'AF-008', name: 'Servidor Local & Workstations Administración', cat: catComp.id, cc: ccAdmin.id, cost: 8500000, life: 60, res: 0, loc: 'Oficina Gerencia', brand: 'Lenovo ThinkCentre', accId: PUC.ACT_COMPUTO },
  ];

  const assets = [];
  let totalAssetsCost = 0;
  let monthlyDepr = 0;
  for (const a of assetsDefs) {
    totalAssetsCost += a.cost;
    const depMonth = Math.round((a.cost - a.res) / a.life);
    monthlyDepr += depMonth;
    const rec = await findOrCreate('niif_assets', `code="${a.code}"`, {
      code: a.code, name: a.name, cost: a.cost, useful_life_niif: a.life, useful_life_fiscal: a.life,
      depreciation_method: 'linea_recta', residual_value: a.res, location: a.loc, active: true,
      cost_center_id: a.cc, category_id: a.cat, status: 'active', brand: a.brand,
      provider_id: suppliers[5].id, purchase_date: '2026-10-01', start_service_date: '2026-10-01',
      is_depreciable: true, accumulated_depreciation_niif: depMonth * 2, accumulated_depreciation_fiscal: depMonth * 2,
      last_depreciation_period: '2026-11', custodian_tp_id: employees[0].id,
    });
    assets.push(rec);
  }

  await findOrCreate('niif_asset_events', 'description="Asignación inicial a Cabina Láser El Poblado"', {
    date: '2026-10-02', event_type: 'traslado', description: 'Asignación inicial a Cabina Láser El Poblado',
    asset_id: assets[0].id, location_from: 'Bodega Recepción', location_to: 'Cabina Láser - El Poblado',
    cost_center_to_id: ccSpaHum.id, custodian_to_tp_id: employees[6].id,
  });

  // Asiento de Apertura AP-2026-001 (2026-10-01)
  const initCash = 12000000;
  const initBancolombia = 145000000;
  const initDavivienda = 65000000;
  const totalCapital = initCash + initBancolombia + initDavivienda + totalInitInvValue + totalAssetsCost;

  await createBalancedTx({
    txTypeCode: 'AP', txPrefix: 'AP', number: 'AP-2026-001', date: '2026-10-01',
    description: 'Asiento de Apertura Vitalia & Huellas S.A.S. (Capital, Bancos, Inventarios y Activos)',
    branchId: brPoblado.id,
    lines: [
      { accountId: PUC.CAJA, debit: initCash, description: 'Saldo inicial Caja General' },
      { accountId: PUC.BANCOLOMBIA, debit: initBancolombia, description: 'Saldo inicial Bancolombia Cte' },
      { accountId: PUC.DAVIVIENDA, debit: initDavivienda, description: 'Saldo inicial Davivienda Ahorros' },
      { accountId: PUC.INVENTARIO, debit: totalInitInvValue, description: 'Inventario inicial Tienda Mascotas y Spa' },
      { accountId: PUC.ACT_MAQ, debit: 52400000, description: 'Maquinaria y Equipo Spa' },
      { accountId: PUC.ACT_MUEBLES, debit: 25300000, description: 'Muebles y Enseres' },
      { accountId: PUC.ACT_COMPUTO, debit: 18100000, description: 'Equipo de Cómputo y POS' },
      { accountId: PUC.CAPITAL_SOCIAL, credit: totalCapital, description: 'Capital Suscrito y Pagado Socios' },
    ],
  });

  // Depreciación mensual Oct y Nov 2026
  for (const dep of [
    { num: 'DP-2026-10', date: '2026-10-31', label: 'Octubre 2026' },
    { num: 'DP-2026-11', date: '2026-11-30', label: 'Noviembre 2026' },
  ]) {
    await createBalancedTx({
      txTypeCode: 'NA', txPrefix: 'DP', number: dep.num, date: dep.date,
      description: `Depreciación mensual Activos Fijos NIIF ${dep.label}`,
      branchId: brPoblado.id,
      lines: [
        { accountId: PUC.GASTO_DEPRECIACION, debit: monthlyDepr, description: `Gasto depreciación ${dep.label}`, costCenterId: ccAdmin.id },
        { accountId: PUC.DEP_ACUM, credit: monthlyDepr, description: `Depreciación acumulada ${dep.label}` },
      ],
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 6. COMPRAS (12 Órdenes y Facturas de Compra Oct, Nov, Dic 2026)
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 6. Módulo de Compras (OC + Facturas Compra + PUC) ---');
  const purchaseSpecs = [
    { num: 'FC-2026-1001', po: 'OC-2026-1001', date: '2026-10-05', supIdx: 0, prodIdx: 0, qty: 12, paid: true },
    { num: 'FC-2026-1002', po: 'OC-2026-1002', date: '2026-10-12', supIdx: 1, prodIdx: 12, qty: 15, paid: true },
    { num: 'FC-2026-1003', po: 'OC-2026-1003', date: '2026-10-19', supIdx: 2, prodIdx: 10, qty: 15, paid: true },
    { num: 'FC-2026-1004', po: 'OC-2026-1004', date: '2026-10-25', supIdx: 3, prodIdx: 15, qty: 20, paid: true },
    { num: 'FC-2026-1101', po: 'OC-2026-1101', date: '2026-11-04', supIdx: 0, prodIdx: 1, qty: 10, paid: true },
    { num: 'FC-2026-1102', po: 'OC-2026-1102', date: '2026-11-11', supIdx: 1, prodIdx: 13, qty: 18, paid: true },
    { num: 'FC-2026-1103', po: 'OC-2026-1103', date: '2026-11-18', supIdx: 7, prodIdx: 18, qty: 20, paid: true },
    { num: 'FC-2026-1104', po: 'OC-2026-1104', date: '2026-11-26', supIdx: 2, prodIdx: 9, qty: 25, paid: false },
    { num: 'FC-2026-1201', po: 'OC-2026-1201', date: '2026-12-02', supIdx: 0, prodIdx: 2, qty: 10, paid: false },
    { num: 'FC-2026-1202', po: 'OC-2026-1202', date: '2026-12-05', supIdx: 1, prodIdx: 19, qty: 12, paid: false },
    { num: 'FC-2026-1203', po: 'OC-2026-1203', date: '2026-12-07', supIdx: 3, prodIdx: 16, qty: 15, paid: false },
    { num: 'FC-2026-1204', po: 'OC-2026-1204', date: '2026-12-09', supIdx: 8, prodIdx: 11, qty: 30, paid: false },
  ];

  for (const ps of purchaseSpecs) {
    const prod = products[ps.prodIdx];
    const sup = suppliers[ps.supIdx];
    const sub = prod.cost * ps.qty;
    const iva = Math.round(sub * (prod.iva / 100));
    const rete = sub >= 1000000 ? Math.round(sub * 0.025) : 0;
    const total = sub + iva;
    const payable = total - rete;

    const poRec = await findOrCreate('purchase_orders', `number="${ps.po}"`, {
      number: ps.po, supplier_id: sup.id, warehouse_id: whPoblado.id, date: ps.date,
      due_date: ps.date, subtotal: sub, iva_total: iva, total, status: 'invoiced',
      user_id: REAL_USER_ID, branch_id: brPoblado.id, notes: `Orden de compra reposición ${prod.name}`,
    });
    await findOrCreate('purchase_order_lines', `purchase_order_id="${poRec.id}" && line_order=1`, {
      purchase_order_id: poRec.id, line_order: 1, product_id: prod.id, description: prod.name,
      qty: ps.qty, unit_price: prod.cost, iva_rate: prod.iva, iva_amount: iva, subtotal: sub, total,
    });

    const existingPi = await api(`/api/collections/purchase_invoices/records?perPage=1&filter=${encodeURIComponent(`number="${ps.num}"`)}`);
    if (!existingPi?.items?.length) {
      const txFc = await createBalancedTx({
        txTypeCode: 'FC', txPrefix: 'FC', number: ps.num, date: ps.date,
        description: `Compra ${prod.name} - ${sup.name}`, thirdPartyId: sup.id, branchId: brPoblado.id,
        lines: [
          { accountId: PUC.INVENTARIO, debit: sub, description: `Ingreso inventario ${prod.name}` },
          { accountId: PUC.IVA_DESCONTABLE, debit: iva, description: `IVA descontable ${prod.iva}%` },
          { accountId: PUC.RETEFUENTE_CXP, credit: rete, description: `Retefuente 2.5% compras` },
          { accountId: PUC.CXP_PROV, credit: payable, description: `CxP Proveedor ${sup.name}`, crossDocRef: ps.num },
        ],
      });

      const pi = await api('/api/collections/purchase_invoices/records', 'POST', {
        number: ps.num, date: ps.date, due_date: ps.date, supplier_id: sup.id,
        supplier_ref: `PROV-${ps.num.slice(-4)}`, warehouse_id: whPoblado.id,
        status: 'posted', subtotal: sub, iva_total: iva, total, ret_total: rete,
        payable_total: payable, tx_id: txFc.id, tx_number: ps.num, branch_id: brPoblado.id,
        iva_treatment: 'DESCONTABLE',
      });
      await api('/api/collections/purchase_invoice_lines/records', 'POST', {
        invoice_id: pi.id, product_id: prod.id, account_id: PUC.INVENTARIO,
        description: prod.name, qty: ps.qty, unit_price: prod.cost,
        iva_rate: prod.iva, subtotal: sub, iva_amount: iva, total, line_order: 1,
      });

      if (ps.paid) {
        const ceNum = `CG-${ps.num.slice(-4)}`;
        await createBalancedTx({
          txTypeCode: 'NA', txPrefix: 'AC', number: ceNum, date: ps.date,
          description: `Pago a proveedor ${sup.name} (${ps.num})`, thirdPartyId: sup.id, branchId: brPoblado.id,
          lines: [
            { accountId: PUC.CXP_PROV, debit: payable, description: `Cancelación ${ps.num}`, crossDocRef: ps.num },
            { accountId: PUC.BANCOLOMBIA, credit: payable, description: `Transferencia Bancolombia` },
          ],
        });
        await api('/api/collections/bank_movements/records', 'POST', {
          bank_account_id: bankBancolombia.id, date: ps.date,
          description: `Pago Proveedor ${sup.name} - ${ps.num}`, debit: 0, credit: payable,
          ref: ceNum, reconciled: true,
        });
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 7. RESOLUCIONES DIAN (SIMULADAS), CAJAS POS, TURNOS, VENTAS POS Y FACTURAS
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 7. Resoluciones DIAN, Cajas POS, Turnos y Facturación ---');
  await findOrCreate('dian_resolutions', 'prefix="VHFE"', {
    document_type: 'FV', prefix: 'VHFE', resolution_number: '18764082104512',
    resolution_date: '2026-09-01', number_from: 1, number_to: 5000, current_number: 15,
    expiration_date: '2028-09-01', active: true,
  });
  const regPob = await findOrCreate('pos_registers', 'terminal_key="POS-POB-01"', {
    name: 'Caja Principal El Poblado', terminal_key: 'POS-POB-01', active: true, branch_id: brPoblado.id,
  });
  const regLau = await findOrCreate('pos_registers', 'terminal_key="POS-LAU-01"', {
    name: 'Caja Sede Laureles', terminal_key: 'POS-LAU-01', active: true, branch_id: brLaureles.id,
  });
  await findOrCreate('dian_resolutions', 'prefix="VHPOS"', {
    document_type: 'POS', prefix: 'VHPOS', resolution_number: '18764082104599',
    resolution_date: '2026-09-01', number_from: 1, number_to: 10000, current_number: 25,
    expiration_date: '2028-09-01', pos_register_id: regPob.id, active: true,
  });

  // Turnos POS (cerrados Oct/Nov/Dic y 1 turno ABIERTO hoy 2026-12-10)
  const shiftOct = await findOrCreate('pos_shifts', 'opened_at="2026-10-15 08:00:00"', {
    user_id: userMap['cajero.poblado@vitaliayhuellas.demo'], opened_at: '2026-10-15 08:00:00',
    closed_at: '2026-10-15 19:00:00', cash_initial: 500000, cash_sales: 1850000,
    cash_expected: 2350000, cash_actual: 2350000, status: 'closed',
    pos_register_id: regPob.id, branch_id: brPoblado.id, notes: 'Turno demo Octubre',
  });
  const shiftNov = await findOrCreate('pos_shifts', 'opened_at="2026-11-18 08:00:00"', {
    user_id: userMap['cajero.poblado@vitaliayhuellas.demo'], opened_at: '2026-11-18 08:00:00',
    closed_at: '2026-11-18 19:00:00', cash_initial: 500000, cash_sales: 2450000,
    cash_expected: 2950000, cash_actual: 2950000, status: 'closed',
    pos_register_id: regPob.id, branch_id: brPoblado.id, notes: 'Turno demo Noviembre',
  });
  const shiftToday = await findOrCreate('pos_shifts', 'opened_at="2026-12-10 08:00:00"', {
    user_id: userMap['cajero.poblado@vitaliayhuellas.demo'], opened_at: '2026-12-10 08:00:00',
    cash_initial: 600000, cash_sales: 940000, cash_expected: 1540000, status: 'open',
    pos_register_id: regPob.id, branch_id: brPoblado.id, notes: 'Turno activo hoy 10 Dic 2026',
  });

  // Generar 34 facturas (20 POS + 14 FV Electrónica simulada) en Oct, Nov, Dic 2026
  const saleDates = [
    '2026-10-03','2026-10-06','2026-10-09','2026-10-12','2026-10-15','2026-10-18','2026-10-21','2026-10-24','2026-10-27','2026-10-30',
    '2026-11-02','2026-11-05','2026-11-08','2026-11-11','2026-11-14','2026-11-18','2026-11-21','2026-11-24','2026-11-27','2026-11-29',
    '2026-12-01','2026-12-02','2026-12-03','2026-12-04','2026-12-05','2026-12-06','2026-12-07','2026-12-08','2026-12-09','2026-12-10',
    '2026-12-10','2026-12-10','2026-12-10','2026-12-10',
  ];

  const createdInvoices = [];
  for (let i = 0; i < saleDates.length; i++) {
    const isPOS = i < 20;
    const num = isPOS ? `VHPOS-${String(i + 1).padStart(4, '0')}` : `VHFE-${String(i - 19).padStart(4, '0')}`;
    const date = saleDates[i];
    const client = isPOS && i % 3 === 0 ? clients[clients.length - 1] : clients[i % (clients.length - 1)];
    const p1 = products[(i * 3) % products.length];
    const p2 = products[(i * 5 + 20) % products.length]; // mezcla producto + servicio spa!
    const q1 = (i % 2) + 1;
    const q2 = 1;

    const sub1 = p1.price * q1;
    const iva1 = Math.round(sub1 * (p1.iva / 100));
    const sub2 = p2.price * q2;
    const iva2 = Math.round(sub2 * (p2.iva / 100));
    const sub = sub1 + sub2;
    const iva = iva1 + iva2;
    const total = sub + iva;

    const payMethod = isPOS ? (i % 2 === 0 ? 'EFECTIVO' : 'TRANSFERENCIA') : (i % 4 === 0 ? 'CREDITO' : 'TRANSFERENCIA');
    const shiftId = date.startsWith('2026-10') ? shiftOct.id : (date.startsWith('2026-11') ? shiftNov.id : shiftToday.id);
    const branch = i % 3 === 1 ? brLaureles : brPoblado;
    const wh = i % 3 === 1 ? whLaureles : whPoblado;

    const existingInv = await api(`/api/collections/invoices/records?perPage=1&filter=${encodeURIComponent(`number="${num}"`)}`);
    if (existingInv?.items?.length > 0) {
      createdInvoices.push(existingInv.items[0]);
      continue;
    }

    // Costo de venta de bienes
    const cogs = (p1.type === 'BIEN' ? p1.cost * q1 : 0) + (p2.type === 'BIEN' ? p2.cost * q2 : 0);

    const txLines = [
      { accountId: PUC.CXC_CLIENTES, debit: total, description: `Causación venta ${num}`, crossDocRef: num },
      { accountId: p1.type === 'BIEN' ? PUC.ING_COMERCIO : PUC.ING_SERVICIOS, credit: sub1, description: p1.name },
      { accountId: p2.type === 'BIEN' ? PUC.ING_COMERCIO : PUC.ING_SERVICIOS, credit: sub2, description: p2.name },
      { accountId: PUC.IVA_GENERADO, credit: iva, description: `IVA generado ${num}` },
    ];
    if (cogs > 0) {
      txLines.push({ accountId: PUC.COSTO_VENTAS, debit: cogs, description: `Costo de ventas ${num}` });
      txLines.push({ accountId: PUC.INVENTARIO, credit: cogs, description: `Salida inventario ${num}` });
    }

    const txSale = await createBalancedTx({
      txTypeCode: isPOS ? 'POS' : 'FV',
      txPrefix: isPOS ? 'POS' : 'FV',
      number: num, date,
      description: `Venta ${isPOS ? 'POS' : 'Factura'} ${num} - ${client.name}`,
      thirdPartyId: client.id, branchId: branch.id,
      posShiftId: isPOS ? shiftId : null,
      lines: txLines,
    });

    const inv = await api('/api/collections/invoices/records', 'POST', {
      number: num, customer_id: client.id, warehouse_id: wh.id, date, due_date: date,
      subtotal: sub, iva_total: iva, ret_total: 0, total, payable_total: total,
      payment_method: payMethod, status: 'posted', tx_id: txSale.id, tx_number: num,
      pos_shift_id: isPOS ? shiftId : null, branch_id: branch.id,
      seller_id: employees[4].id, is_electronic: !isPOS,
      notes: isPOS ? 'Venta rápida POS (Demo)' : 'Factura de Venta Demo (sin emisión DIAN)',
    });
    createdInvoices.push(inv);

    await api('/api/collections/invoice_lines/records', 'POST', {
      invoice_id: inv.id, line_order: 1, product_id: p1.id, description: p1.name,
      qty: q1, unit_price: p1.price, iva_rate: p1.iva, iva_amount: iva1, subtotal: sub1, total: sub1 + iva1, warehouse_id: wh.id,
    });
    await api('/api/collections/invoice_lines/records', 'POST', {
      invoice_id: inv.id, line_order: 2, product_id: p2.id, description: p2.name,
      qty: q2, unit_price: p2.price, iva_rate: p2.iva, iva_amount: iva2, subtotal: sub2, total: sub2 + iva2, warehouse_id: wh.id,
    });

    // Recaudo inmediato si no es a crédito
    if (payMethod !== 'CREDITO') {
      await api('/api/collections/payments/records', 'POST', {
        invoice_id: inv.id, amount: total, payment_method: payMethod, date,
      });
      const rcNum = `RC-${num}`;
      const payAcc = payMethod === 'EFECTIVO' ? PUC.CAJA : PUC.BANCOLOMBIA;
      await createBalancedTx({
        txTypeCode: 'NA', txPrefix: 'AC', number: rcNum, date,
        description: `Recaudo ${num} (${payMethod})`, thirdPartyId: client.id, branchId: branch.id,
        lines: [
          { accountId: payAcc, debit: total, description: `Ingreso ${payMethod}` },
          { accountId: PUC.CXC_CLIENTES, credit: total, description: `Abono ${num}`, crossDocRef: num },
        ],
      });
      if (payMethod === 'TRANSFERENCIA') {
        await api('/api/collections/bank_movements/records', 'POST', {
          bank_account_id: bankBancolombia.id, date,
          description: `Recaudo Venta ${num} - ${client.name}`, debit: total, credit: 0,
          ref: rcNum, reconciled: true,
        });
      }
    }
  }

  // Órdenes de venta / pedidos comerciales
  for (let s = 1; s <= 6; s++) {
    const soNum = `PV-2026-00${s}`;
    const c = clients[s % 10];
    const p = products[s * 2];
    const sub = p.price * 2;
    const iva = Math.round(sub * (p.iva / 100));
    const so = await findOrCreate('sales_orders', `number="${soNum}"`, {
      number: soNum, customer_id: c.id, warehouse_id: whPoblado.id,
      date: `2026-12-0${s}`, due_date: `2026-12-1${s}`,
      subtotal: sub, iva_total: iva, total: sub + iva,
      status: s <= 3 ? 'invoiced' : 'pending',
      user_id: REAL_USER_ID, seller_id: employees[4].id,
      branch_id: brPoblado.id, fulfillment_status: s <= 3 ? 'FACTURADO' : 'PENDIENTE_ENTREGA',
    });
    await findOrCreate('sales_order_lines', `sales_order_id="${so.id}" && line_order=1`, {
      sales_order_id: so.id, line_order: 1, product_id: p.id, description: p.name,
      qty: 2, unit_price: p.price, iva_rate: p.iva, iva_amount: iva, subtotal: sub, total: sub + iva, warehouse_id: whPoblado.id,
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 8. NÓMINA COLOMBIANA (3 Períodos: Oct, Nov, Dic 2026 + Novedades + PUC)
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 8. Módulo de Nómina (Oct, Nov, Dic 2026) ---');
  const periodsDef = [
    { name: 'Nómina Mensual Octubre 2026', from: '2026-10-01', to: '2026-10-31', status: 'paid', nmNum: 'NM-2026-10' },
    { name: 'Nómina Mensual Noviembre 2026', from: '2026-11-01', to: '2026-11-30', status: 'paid', nmNum: 'NM-2026-11' },
    { name: 'Nómina Primera Quincena Diciembre 2026', from: '2026-12-01', to: '2026-12-15', status: 'approved', nmNum: 'NM-2026-12' },
  ];

  for (const pd of periodsDef) {
    const existingPer = await api(`/api/collections/payroll_periods/records?perPage=1&filter=${encodeURIComponent(`name="${pd.name}"`)}`);
    if (existingPer?.items?.length > 0) continue;

    const factor = pd.from === '2026-12-01' ? 0.5 : 1;
    const days = pd.from === '2026-12-01' ? 15 : 30;

    let sumGasto = 0;
    let sumNeto = 0;
    let sumSegSoc = 0;
    let sumProv = 0;

    const linesToCreate = [];
    for (let idx = 0; idx < employees.length; idx++) {
      const emp = employees[idx];
      const base = Math.round(emp.salary * factor);
      const transp = Math.round(emp.transport * factor);
      const overtime = idx >= 4 ? Math.round(120000 * factor) : 0;
      const ibc = base + overtime;

      const dedSalud = Math.round(ibc * 0.04);
      const dedPension = Math.round(ibc * 0.04);
      const netPay = ibc + transp - dedSalud - dedPension;

      const empSalud = Math.round(ibc * 0.085);
      const empPension = Math.round(ibc * 0.12);
      const empArl = Math.round(ibc * 0.00522);
      const caja = Math.round(ibc * 0.04);
      const sena = Math.round(ibc * 0.02);
      const icbf = Math.round(ibc * 0.03);

      const cesantias = Math.round((ibc + transp) * 0.0833);
      const intCes = Math.round(cesantias * 0.12);
      const prima = Math.round((ibc + transp) * 0.0833);
      const vacaciones = Math.round(base * 0.0417);

      sumGasto += ibc + transp + empSalud + empPension + empArl + caja + sena + icbf + cesantias + intCes + prima + vacaciones;
      sumNeto += netPay;
      sumSegSoc += dedSalud + dedPension + empSalud + empPension + empArl + caja + sena + icbf;
      sumProv += cesantias + intCes + prima + vacaciones;

      linesToCreate.push({
        employee_id: emp.id, salary_base: base, days_worked: days, overtime,
        transport_allowance: transp, deduction_health: dedSalud, deduction_pension: dedPension,
        deduction_other: 0, net_pay: netPay, employer_health: empSalud, employer_pension: empPension,
        employer_arl: empArl, sena, icbf, caja_comp: caja, cesantias, intereses_ces: intCes,
        prima, vacaciones, solidarity_fund: 0, withholding_tax: 0,
      });
    }

    const txNm = await createBalancedTx({
      txTypeCode: 'NM', txPrefix: 'NM', number: pd.nmNum, date: pd.to,
      description: `Causación ${pd.name}`, branchId: brPoblado.id,
      lines: [
        { accountId: PUC.GASTO_NOMINA, debit: sumGasto, description: `Gasto laboral y prestaciones ${pd.name}`, costCenterId: ccAdmin.id },
        { accountId: PUC.SALARIOS_PAGO, credit: sumNeto, description: `Salarios por pagar ${pd.name}` },
        { accountId: PUC.APORTES_SALUD_PENSION, credit: sumSegSoc, description: `Seguridad social y parafiscales por pagar` },
        { accountId: PUC.PROV_PRESTACIONES, credit: sumProv, description: `Provisión prestaciones sociales` },
      ],
    });

    const periodRec = await api('/api/collections/payroll_periods/records', 'POST', {
      name: pd.name, date_from: pd.from, date_to: pd.to, status: 'draft', tx_id: txNm.id, branch_id: brPoblado.id,
    });
    for (const ln of linesToCreate) {
      await api('/api/collections/payroll_lines/records', 'POST', { ...ln, period_id: periodRec.id });
    }
    await api('/api/collections/payroll_novelties/records', 'POST', {
      period_id: periodRec.id, employee_id: employees[4].id, type: 'HORA_EXTRA_DIURNA',
      date_from: pd.from, qty: 6, amount: Math.round(120000 * factor),
      description: 'Horas extras fin de semana alta demanda Spa Mascotas', status: 'processed',
    });
    if (pd.status !== 'draft') {
      await api(`/api/collections/payroll_periods/records/${periodRec.id}`, 'PATCH', { status: pd.status });
    }

    if (pd.status === 'paid') {
      const ceNm = `CG-${pd.nmNum}`;
      await createBalancedTx({
        txTypeCode: 'NA', txPrefix: 'AC', number: ceNm, date: pd.to,
        description: `Pago ${pd.name}`, branchId: brPoblado.id,
        lines: [
          { accountId: PUC.SALARIOS_PAGO, debit: sumNeto, description: `Pago nómina empleados` },
          { accountId: PUC.BANCOLOMBIA, credit: sumNeto, description: `Dispersión nómina Bancolombia` },
        ],
      });
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 9. MÓDULO SPA DE ANIMALES (15 Mascotas + 24 Citas Oct-Dic 2026)
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 9. Módulo Spa de Animales (Mascotas + Citas) ---');
  const petServices = products.filter(p => p.code.startsWith('SRV-PET'));
  const petDefs = [
    { name: 'Max', species: 'PERRO', breed: 'Golden Retriever', ownerIdx: 0, allergies: 'Ninguna', notes: 'Muy dócil, ama el hidromasaje' },
    { name: 'Luna', species: 'PERRO', breed: 'Poodle Toy', ownerIdx: 1, allergies: 'Perfumes fuertes', notes: 'Usar shampoo hipoalergénico' },
    { name: 'Rocky', species: 'PERRO', breed: 'Bulldog Francés', ownerIdx: 2, allergies: 'Pollo', notes: 'Secado suave en pliegues faciales' },
    { name: 'Milo', species: 'GATO', breed: 'Persa', ownerIdx: 3, allergies: 'Ninguna', notes: 'Requiere manejo sin estrés y cepillado profundo' },
    { name: 'Coco', species: 'PERRO', breed: 'Shih Tzu', ownerIdx: 4, allergies: 'Ninguna', notes: 'Corte estilo cachorro cada 4 semanas' },
    { name: 'Simba', species: 'GATO', breed: 'Criollo', ownerIdx: 7, allergies: 'Ninguna', notes: 'Nervioso con secador ruidoso' },
    { name: 'Bella', species: 'PERRO', breed: 'Pomerania', ownerIdx: 8, allergies: 'Ninguna', notes: 'Deslanado cuidadoso, corte tijera' },
    { name: 'Zeus', species: 'PERRO', breed: 'Labrador Retriever', ownerIdx: 9, allergies: 'Picadura pulgas', notes: 'Baño medicado mensual' },
    { name: 'Nala', species: 'PERRO', breed: 'Beagle', ownerIdx: 10, allergies: 'Ninguna', notes: 'Limpieza de orejas prioritaria' },
    { name: 'Oliver', species: 'GATO', breed: 'Maine Coon', ownerIdx: 11, allergies: 'Ninguna', notes: 'Desenredado de manto largo' },
    { name: 'Toby', species: 'PERRO', breed: 'Schnauzer Mini', ownerIdx: 12, allergies: 'Ninguna', notes: 'Corte clásico Schnauzer' },
    { name: 'Kira', species: 'PERRO', breed: 'Husky Siberiano', ownerIdx: 14, allergies: 'Ninguna', notes: 'Deslanado estacional completo' },
    { name: 'Lola', species: 'PERRO', breed: 'Yorkshire Terrier', ownerIdx: 15, allergies: 'Clorhexidina alta', notes: 'Moño y corte puntas' },
    { name: 'Bruno', species: 'PERRO', breed: 'Pug', ownerIdx: 16, allergies: 'Ninguna', notes: 'Cuidado respiratorio en secado' },
    { name: 'Chloe', species: 'GATO', breed: 'Siamés', ownerIdx: 17, allergies: 'Ninguna', notes: 'Corte de uñas suave' },
  ];

  const pets = [];
  for (const pd of petDefs) {
    const owner = clients[pd.ownerIdx];
    const rec = await findOrCreate('pets', `name="${pd.name}" && owner_id="${owner.id}"`, {
      name: pd.name, owner_id: owner.id, species: pd.species, breed: pd.breed,
      birthdate: '2023-05-14', allergies: pd.allergies, behavior_notes: pd.notes,
    });
    pets.push({ ...rec, ownerId: owner.id });
  }

  const petApptDates = [
    { d: '2026-10-08', h: '09:00', st: 'completed' }, { d: '2026-10-14', h: '10:30', st: 'completed' },
    { d: '2026-10-20', h: '14:00', st: 'completed' }, { d: '2026-10-26', h: '15:30', st: 'completed' },
    { d: '2026-11-04', h: '09:30', st: 'completed' }, { d: '2026-11-10', h: '11:00', st: 'completed' },
    { d: '2026-11-16', h: '13:30', st: 'completed' }, { d: '2026-11-22', h: '16:00', st: 'completed' },
    { d: '2026-11-28', h: '10:00', st: 'completed' }, { d: '2026-12-02', h: '09:00', st: 'completed' },
    { d: '2026-12-04', h: '11:30', st: 'completed' }, { d: '2026-12-06', h: '14:00', st: 'completed' },
    { d: '2026-12-08', h: '15:00', st: 'completed' }, { d: '2026-12-09', h: '10:00', st: 'completed' },
    { d: '2026-12-10', h: '08:30', st: 'completed' }, { d: '2026-12-10', h: '10:00', st: 'completed' },
    { d: '2026-12-10', h: '14:30', st: 'in_progress' }, { d: '2026-12-10', h: '16:00', st: 'pending' },
    { d: '2026-12-11', h: '09:00', st: 'pending' }, { d: '2026-12-11', h: '11:00', st: 'pending' },
    { d: '2026-12-12', h: '10:00', st: 'pending' }, { d: '2026-12-12', h: '14:00', st: 'pending' },
    { d: '2026-12-14', h: '09:30', st: 'pending' }, { d: '2026-12-15', h: '15:00', st: 'pending' },
  ];

  for (let i = 0; i < petApptDates.length; i++) {
    const a = petApptDates[i];
    const pet = pets[i % pets.length];
    const srv = petServices[i % petServices.length];
    const start = `${a.d} ${a.h}:00`;
    const endHour = String(parseInt(a.h.split(':')[0], 10) + 1).padStart(2, '0') + ':' + a.h.split(':')[1];
    await findOrCreate('appointments', `pet_id="${pet.id}" && start_time="${start}"`, {
      pet_id: pet.id, client_id: pet.ownerId, service_id: srv.id,
      stylist_id: i % 2 === 0 ? employees[4].id : employees[5].id,
      start_time: start, end_time: `${a.d} ${endHour}:00`,
      status: a.st, notes: `Cita Spa Mascotas - ${pet.name} (${srv.name})`,
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 10. MÓDULO SPA DE HUMANOS (15 Fichas Clínicas + 24 Citas Oct-Dic 2026)
  // ═══════════════════════════════════════════════════════════════════════════
  console.log('--- 10. Módulo Spa de Humanos (Fichas Clínicas + Citas) ---');
  const humanServices = products.filter(p => p.code.startsWith('SRV-HUM'));
  const skinTypes = ['GRASA', 'SECA', 'MIXTA', 'SENSIBLE', 'NORMAL'];
  const spaClients = [];
  for (let i = 0; i < 15; i++) {
    const cl = clients[i];
    if (cl.doc_number === '222222222222' || cl.doc_type === '31') continue;
    const sc = await findOrCreate('spa_clients', `client_id="${cl.id}"`, {
      client_id: cl.id,
      skin_type: skinTypes[i % skinTypes.length],
      allergies: i % 3 === 0 ? 'Ácido salicílico concentrado' : 'Ninguna reportada',
      medical_conditions: i % 5 === 0 ? 'Sensibilidad lumbar leve' : 'Apto para tratamientos estéticos',
      treatment_notes: 'Protocolo de hidratación y relajación recomendado cada 3 semanas.',
      birthdate: `199${i % 9}-0${(i % 8) + 1}-15`,
    });
    spaClients.push({ ...sc, clientId: cl.id, clientName: cl.name });
  }

  const humanApptDates = [
    { d: '2026-10-05', h: '10:00', st: 'completed' }, { d: '2026-10-12', h: '14:00', st: 'completed' },
    { d: '2026-10-19', h: '16:00', st: 'completed' }, { d: '2026-10-25', h: '11:00', st: 'completed' },
    { d: '2026-11-03', h: '09:00', st: 'completed' }, { d: '2026-11-09', h: '15:00', st: 'completed' },
    { d: '2026-11-15', h: '11:30', st: 'completed' }, { d: '2026-11-21', h: '17:00', st: 'completed' },
    { d: '2026-11-27', h: '10:30', st: 'completed' }, { d: '2026-12-01', h: '14:30', st: 'completed' },
    { d: '2026-12-03', h: '16:00', st: 'completed' }, { d: '2026-12-05', h: '11:00', st: 'completed' },
    { d: '2026-12-07', h: '15:30', st: 'completed' }, { d: '2026-12-09', h: '17:00', st: 'completed' },
    { d: '2026-12-10', h: '09:00', st: 'completed' }, { d: '2026-12-10', h: '11:00', st: 'completed' },
    { d: '2026-12-10', h: '15:00', st: 'in_progress' }, { d: '2026-12-10', h: '17:00', st: 'pending' },
    { d: '2026-12-11', h: '10:00', st: 'pending' }, { d: '2026-12-11', h: '14:00', st: 'pending' },
    { d: '2026-12-12', h: '11:00', st: 'pending' }, { d: '2026-12-12', h: '16:00', st: 'pending' },
    { d: '2026-12-14', h: '10:00', st: 'pending' }, { d: '2026-12-15', h: '14:30', st: 'pending' },
  ];

  for (let i = 0; i < humanApptDates.length; i++) {
    const a = humanApptDates[i];
    const sc = spaClients[i % spaClients.length];
    const srv = humanServices[i % humanServices.length];
    const start = `${a.d} ${a.h}:00`;
    const endHour = String(parseInt(a.h.split(':')[0], 10) + 1).padStart(2, '0') + ':' + a.h.split(':')[1];
    await findOrCreate('appointments', `spa_client_id="${sc.id}" && start_time="${start}"`, {
      spa_client_id: sc.id, client_id: sc.clientId, service_id: srv.id,
      stylist_id: i % 2 === 0 ? employees[6].id : employees[7].id,
      start_time: start, end_time: `${a.d} ${endHour}:00`,
      status: a.st, notes: `Cita Spa Humanos - ${sc.clientName} (${srv.name})`,
    });
  }

  console.log('\n🎉 ¡Seed completo de VITALIA & HUELLAS S.A.S. finalizado con éxito!');
}

main().catch((err) => {
  console.error('❌ Error en seed:', err.message || err);
  process.exit(1);
});
