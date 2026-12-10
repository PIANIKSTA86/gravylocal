/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const indexes = [
    // Inventarios (faltantes críticos)
    "CREATE INDEX IF NOT EXISTS idx_inv_mov_lines_mov_id ON inventory_movement_lines (movement_id)",
    "CREATE INDEX IF NOT EXISTS idx_inv_mov_lines_prod_id ON inventory_movement_lines (product_id)",
    "CREATE INDEX IF NOT EXISTS idx_inv_mov_status_date ON inventory_movements (status, date)",
    "CREATE INDEX IF NOT EXISTS idx_inv_mov_branch_id ON inventory_movements (branch_id)",

    // Transacciones y líneas contables (compuestos y filtros frecuentes)
    "CREATE INDEX IF NOT EXISTS idx_transactions_status_date ON transactions (status, date)",
    "CREATE INDEX IF NOT EXISTS idx_transactions_branch_id ON transactions (branch_id)",
    "CREATE INDEX IF NOT EXISTS idx_transactions_third_party_id ON transactions (third_party_id)",
    "CREATE INDEX IF NOT EXISTS idx_transactions_book_type ON transactions (book_type)",
    "CREATE INDEX IF NOT EXISTS idx_tx_lines_branch_id ON tx_lines (branch_id)",
    "CREATE INDEX IF NOT EXISTS idx_tx_lines_cost_center_id ON tx_lines (cost_center_id)",

    // PH Invoices (joins y subconsultas en reportes)
    "CREATE INDEX IF NOT EXISTS idx_ph_invoices_tx_id ON ph_invoices (tx_id)",
    "CREATE INDEX IF NOT EXISTS idx_ph_invoices_number ON ph_invoices (number)"
  ];

  for (const sql of indexes) {
    try {
      app.nonconcurrentDB().newQuery(sql).execute();
    } catch (_) {
      // Ignorar si alguna colección opcional aún no existe en este tenant
    }
  }
}, (app) => {
  const drops = [
    "DROP INDEX IF EXISTS idx_inv_mov_lines_mov_id",
    "DROP INDEX IF EXISTS idx_inv_mov_lines_prod_id",
    "DROP INDEX IF EXISTS idx_inv_mov_status_date",
    "DROP INDEX IF EXISTS idx_inv_mov_branch_id",
    "DROP INDEX IF EXISTS idx_transactions_status_date",
    "DROP INDEX IF EXISTS idx_transactions_branch_id",
    "DROP INDEX IF EXISTS idx_transactions_third_party_id",
    "DROP INDEX IF EXISTS idx_transactions_book_type",
    "DROP INDEX IF EXISTS idx_tx_lines_branch_id",
    "DROP INDEX IF EXISTS idx_tx_lines_cost_center_id",
    "DROP INDEX IF EXISTS idx_ph_invoices_tx_id",
    "DROP INDEX IF EXISTS idx_ph_invoices_number"
  ];
  for (const sql of drops) {
    try {
      app.nonconcurrentDB().newQuery(sql).execute();
    } catch (_) {}
  }
});
