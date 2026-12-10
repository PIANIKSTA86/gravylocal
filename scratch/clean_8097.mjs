import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('empresas/empresa_8097/pb_data/data.db');

const tablesToClear = [
  'import_lines', 'imports', 'import_invoices', 'import_pallet_configs',
  'logistica_delivery_lines', 'logistica_deliveries', 'logistica_vehicles',
  'crm_interactions', 'crm_deals',
  'inmo_property_history', 'inmo_invoice_lines', 'inmo_invoices', 'inmo_contracts', 'inmo_properties',
  'ph_individual_charges', 'ph_pqrs', 'ph_reservations', 'ph_invoice_lines', 'ph_invoices',
  'ph_properties', 'ph_budgets', 'ph_budget_lines', 'ph_common_areas', 'ph_billing_concepts',
  'appointments', 'pets', 'spa_clients',
  'sales_reservation_lines', 'sales_reservations', 'sales_order_lines', 'sales_orders',
  'electronic_document_items', 'electronic_document_taxes', 'electronic_documents', 'einvoice_docs',
  'payments', 'invoice_lines', 'invoices',
  'purchase_invoice_lines', 'purchase_invoices', 'purchase_order_lines', 'purchase_orders',
  'inventory_stock', 'inventory_movement_lines', 'inventory_movements', 'inventory_lots', 'inventory_pallets',
  'payroll_lines', 'payroll_novelties', 'payroll_documents', 'electronic_payrolls', 'payroll_periods',
  'bank_movements', 'bank_accounts',
  'tx_lines', 'transactions',
  'pos_shifts', 'pos_registers',
  'product_components', 'precios_producto', 'listas_precios', 'products',
  'clientes', 'third_party_branches', 'third_parties',
  'niif_asset_events', 'niif_asset_inventories', 'niif_assets', 'niif_asset_categories', 'niif_leases', 'niif_policies',
  'warehouses', 'branches', 'cost_centers', 'dian_resolutions',
  'audit_log', 'licenses', 'agenda_vencimientos', 'commission_rules',
  'consignment_settlement_lines', 'consignment_settlements'
];

db.exec('PRAGMA foreign_keys = OFF;');
for (const t of tablesToClear) {
  try {
    const info = db.prepare(`DELETE FROM "${t}"`).run();
    if (info.changes > 0) console.log(`Cleared ${t}: ${info.changes}`);
  } catch (e) {
    // ignore if table doesn't exist
  }
}

// Keep only superadmin@gravy-ms.com or clear all users except superadmin so zz_seed_user seeds admin@vitaliayhuellas.demo
db.prepare("DELETE FROM users WHERE email != 'superadmin@gravy-ms.com'").run();

const settingsUpdates = {
  company_name: 'VITALIA & HUELLAS S.A.S.',
  company_nit: '901845320',
  company_dv: '1',
  company_address: 'Cra 43A # 11-45, El Poblado, Medellín',
  company_phone: '6044448520',
  company_email: 'admin@vitaliayhuellas.demo',
  representante_legal_name: 'Sofía Restrepo Vélez',
  contador_name: 'Carlos Eduardo Mejía Gómez',
  contador_license: 'TP-184520-T',
  dian_environment: '2',
  tenant_initialized: '1'
};

const upsertSetting = db.prepare(`
  INSERT INTO settings (id, key, value)
  VALUES (?, ?, ?)
  ON CONFLICT(key) DO UPDATE SET value = excluded.value
`);

for (const [k, v] of Object.entries(settingsUpdates)) {
  const existing = db.prepare('SELECT id FROM settings WHERE key = ?').get(k);
  if (existing) {
    db.prepare('UPDATE settings SET value = ? WHERE key = ?').run(v, k);
  } else {
    const id = 'set_' + k.slice(0, 11).padEnd(11, '0');
    db.prepare('INSERT INTO settings (id, key, value) VALUES (?, ?, ?)').run(id, k, v);
  }
}

db.exec('PRAGMA foreign_keys = ON;');
db.close();
console.log('✅ Clean & settings update complete for empresa_8097!');
