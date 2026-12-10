import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('empresas/empresa_8097/pb_data/data.db');
const target = new Set([
  'branches','warehouses','products','inventory_stock','inventory_concepts',
  'inventory_movements','inventory_movement_lines','third_parties','clientes','users',
  'purchase_orders','purchase_order_lines','purchase_invoices','purchase_invoice_lines',
  'pos_registers','pos_shifts','sales_orders','sales_order_lines',
  'invoices','invoice_lines','payments','dian_resolutions',
  'accounts','cost_centers','transactions','tx_lines','transaction_types','bank_accounts','bank_movements',
  'payroll_periods','payroll_documents','payroll_lines','payroll_novelties',
  'niif_asset_categories','niif_assets','niif_asset_events','niif_settings',
  'pets','spa_clients','appointments','listas_precios','precios_producto'
]);

const cols = db.prepare('SELECT name, fields FROM _collections').all();
for (const c of cols) {
  if (target.has(c.name)) {
    const f = JSON.parse(c.fields)
      .filter(x => !x.system)
      .map(x => x.name + ':' + x.type + (x.required ? '*' : '') + (x.values ? '[' + x.values.join('|') + ']' : ''));
    console.log(c.name + ' => ' + f.join(', '));
  }
}

console.log('\n--- SETTINGS ---');
console.log(db.prepare("SELECT key, value FROM settings WHERE key IN ('company_name','company_nit','tenant_initialized')").all());

console.log('\n--- COUNTS ---');
for (const t of ['third_parties','products','invoices','transactions','pets','spa_clients','appointments','niif_assets','payroll_documents','accounts','users']) {
  try { console.log(t, db.prepare('SELECT COUNT(*) as c FROM ' + t).get().c); } catch (e) { console.log(t, 'ERR:', e.message); }
}
db.close();
