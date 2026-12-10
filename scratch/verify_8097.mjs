import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('empresas/empresa_8097/pb_data/data.db', { readOnly: true });

const counts = {
  branches: db.prepare('SELECT COUNT(*) as c FROM branches').get().c,
  warehouses: db.prepare('SELECT COUNT(*) as c FROM warehouses').get().c,
  products: db.prepare('SELECT COUNT(*) as c FROM products').get().c,
  inventory_stock: db.prepare('SELECT COUNT(*) as c FROM inventory_stock').get().c,
  inventory_movements: db.prepare('SELECT COUNT(*) as c FROM inventory_movements').get().c,
  clientes_tp: db.prepare("SELECT COUNT(*) as c FROM third_parties WHERE type='CLIENTE'").get().c,
  proveedores_tp: db.prepare("SELECT COUNT(*) as c FROM third_parties WHERE type='PROVEEDOR'").get().c,
  empleados_tp: db.prepare("SELECT COUNT(*) as c FROM third_parties WHERE type='EMPLEADO'").get().c,
  users: db.prepare('SELECT COUNT(*) as c FROM users').get().c,
  purchase_orders: db.prepare('SELECT COUNT(*) as c FROM purchase_orders').get().c,
  purchase_invoices: db.prepare('SELECT COUNT(*) as c FROM purchase_invoices').get().c,
  pos_registers: db.prepare('SELECT COUNT(*) as c FROM pos_registers').get().c,
  pos_shifts: db.prepare('SELECT COUNT(*) as c FROM pos_shifts').get().c,
  sales_orders: db.prepare('SELECT COUNT(*) as c FROM sales_orders').get().c,
  invoices: db.prepare('SELECT COUNT(*) as c FROM invoices').get().c,
  payments: db.prepare('SELECT COUNT(*) as c FROM payments').get().c,
  dian_resolutions: db.prepare('SELECT COUNT(*) as c FROM dian_resolutions').get().c,
  cost_centers: db.prepare('SELECT COUNT(*) as c FROM cost_centers').get().c,
  bank_accounts: db.prepare('SELECT COUNT(*) as c FROM bank_accounts').get().c,
  bank_movements: db.prepare('SELECT COUNT(*) as c FROM bank_movements').get().c,
  transactions: db.prepare('SELECT COUNT(*) as c FROM transactions').get().c,
  tx_lines: db.prepare('SELECT COUNT(*) as c FROM tx_lines').get().c,
  payroll_periods: db.prepare('SELECT COUNT(*) as c FROM payroll_periods').get().c,
  payroll_lines: db.prepare('SELECT COUNT(*) as c FROM payroll_lines').get().c,
  payroll_novelties: db.prepare('SELECT COUNT(*) as c FROM payroll_novelties').get().c,
  niif_asset_categories: db.prepare('SELECT COUNT(*) as c FROM niif_asset_categories').get().c,
  niif_assets: db.prepare('SELECT COUNT(*) as c FROM niif_assets').get().c,
  niif_asset_events: db.prepare('SELECT COUNT(*) as c FROM niif_asset_events').get().c,
  pets: db.prepare('SELECT COUNT(*) as c FROM pets').get().c,
  spa_clients: db.prepare('SELECT COUNT(*) as c FROM spa_clients').get().c,
  appointments_pet: db.prepare("SELECT COUNT(*) as c FROM appointments WHERE pet_id != ''").get().c,
  appointments_human: db.prepare("SELECT COUNT(*) as c FROM appointments WHERE spa_client_id != ''").get().c,
};

const totals = db.prepare('SELECT SUM(debit) as total_debit, SUM(credit) as total_credit FROM tx_lines').get();
const unbalanced = db.prepare(`
  SELECT t.number, SUM(l.debit) as d, SUM(l.credit) as c
  FROM transactions t
  JOIN tx_lines l ON l.tx_id = t.id
  GROUP BY t.id
  HAVING ABS(SUM(l.debit) - SUM(l.credit)) > 0
`).all();

console.log('COUNTS:', JSON.stringify(counts, null, 2));
console.log('ACCOUNTING_TOTALS:', totals);
console.log('UNBALANCED_TXS:', unbalanced.length, unbalanced);

db.close();

// Test web user login on 8097
for (const email of ['admin@vitaliayhuellas.demo', 'cajero.poblado@vitaliayhuellas.demo', 'spa@vitaliayhuellas.demo', 'contador@vitaliayhuellas.demo']) {
  const res = await fetch('http://127.0.0.1:8097/api/collections/users/auth-with-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identity: email, password: 'Vitalia2026!' }),
  });
  console.log(`LOGIN ${email}:`, res.status);
}
