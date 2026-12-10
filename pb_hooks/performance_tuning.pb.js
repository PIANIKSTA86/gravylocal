/// <reference path="../pb_data/types.d.ts" />

/**
 * GRAVY v2.0 — performance_tuning.pb.js
 *
 * Aplica PRAGMAs de alto rendimiento en SQLite (WAL, busy_timeout, cache_size, temp_store)
 * y asegura índices compuestos críticos al arranque de cada instancia/tenant.
 */
onBootstrap((e) => {
  e.next();

  const pragmas = [
    "PRAGMA journal_mode = WAL",
    "PRAGMA synchronous = NORMAL",
    "PRAGMA busy_timeout = 10000",
    "PRAGMA temp_store = MEMORY",
    "PRAGMA cache_size = -32000"
  ];

  for (const p of pragmas) {
    try {
      $app.nonconcurrentDB().newQuery(p).execute();
    } catch (_) {}
    try {
      $app.db().newQuery(p).execute();
    } catch (_) {}
  }

  const indexes = [
    "CREATE INDEX IF NOT EXISTS idx_inv_mov_lines_mov_id ON inventory_movement_lines (movement_id)",
    "CREATE INDEX IF NOT EXISTS idx_inv_mov_lines_prod_id ON inventory_movement_lines (product_id)",
    "CREATE INDEX IF NOT EXISTS idx_inv_mov_status_date ON inventory_movements (status, date)",
    "CREATE INDEX IF NOT EXISTS idx_inv_mov_branch_id ON inventory_movements (branch_id)",
    "CREATE INDEX IF NOT EXISTS idx_transactions_status_date ON transactions (status, date)",
    "CREATE INDEX IF NOT EXISTS idx_transactions_branch_id ON transactions (branch_id)",
    "CREATE INDEX IF NOT EXISTS idx_transactions_third_party_id ON transactions (third_party_id)",
    "CREATE INDEX IF NOT EXISTS idx_transactions_book_type ON transactions (book_type)",
    "CREATE INDEX IF NOT EXISTS idx_tx_lines_branch_id ON tx_lines (branch_id)",
    "CREATE INDEX IF NOT EXISTS idx_tx_lines_cost_center_id ON tx_lines (cost_center_id)",
    "CREATE INDEX IF NOT EXISTS idx_ph_invoices_tx_id ON ph_invoices (tx_id)",
    "CREATE INDEX IF NOT EXISTS idx_ph_invoices_number ON ph_invoices (number)"
  ];

  for (const sql of indexes) {
    try {
      $app.nonconcurrentDB().newQuery(sql).execute();
    } catch (_) {}
  }

  console.log("[GRAVY-PERF] SQLite PRAGMAs e índices de rendimiento aplicados.");
});
