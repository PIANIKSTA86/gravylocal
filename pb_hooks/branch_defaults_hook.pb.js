/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — branch_defaults_hook.pb.js
 *
 * Salvaguarda operativa y contable:
 * Garantiza que todo documento, movimiento o transacción creado vía API REST
 * (`onRecordCreateRequest`) o internamente desde hooks del servidor (`onRecordCreate`)
 * sin `branch_id` explícito herede automáticamente:
 *   1. Para `tx_lines`: el `branch_id` de su cabecera `transactions` (`tx_id`).
 *   2. La sucursal predefinida (`default_branch_id`) del usuario autenticado o
 *      del `user_id` del registro.
 *   3. Como último respaldo, la primera sucursal activa registrada en `branches`.
 *
 * Nota PocketBase JSVM: cada handler se ejecuta en un contexto aislado, por lo que
 * toda la lógica de resolución debe vivir dentro del propio callback sin depender
 * de funciones definidas en el scope superior del archivo.
 */

onRecordCreateRequest((e) => {
  const rec = e.record;
  if (!rec) {
    e.next();
    return;
  }

  try {
    const col = rec.collection();
    const hasBranchField = col && col.fields && typeof col.fields.getByName === "function"
      ? Boolean(col.fields.getByName("branch_id"))
      : true;

    if (hasBranchField) {
      const currentBranch = String(rec.get("branch_id") || "").trim();
      if (!/^[a-z0-9]{15}$/.test(currentBranch)) {
        let resolvedBranch = "";

        // 1. Para tx_lines, heredar primero de la transacción padre si existe
        if (String(col.name) === "tx_lines") {
          const txId = String(rec.get("tx_id") || "").trim();
          if (txId) {
            try {
              const parentTx = $app.findRecordById("transactions", txId);
              const parentBranch = parentTx ? String(parentTx.getString("branch_id") || "").trim() : "";
              if (/^[a-z0-9]{15}$/.test(parentBranch)) {
                resolvedBranch = parentBranch;
              }
            } catch (_) {}
          }
        }

        // 2. Fallback a la sucursal predefinida del usuario autenticado
        if (!resolvedBranch) {
          const authRecord = e.auth || (typeof $apis !== "undefined" ? $apis.requestInfo(e).authRecord : null);
          if (authRecord && typeof authRecord.getString === "function") {
            const defBranch = String(authRecord.getString("default_branch_id") || "").trim();
            if (/^[a-z0-9]{15}$/.test(defBranch)) {
              resolvedBranch = defBranch;
            }
          }
        }

        // 3. Fallback al user_id del propio registro si existe
        if (!resolvedBranch) {
          const recUserId = String(rec.get("user_id") || "").trim();
          if (/^[a-z0-9]{15}$/.test(recUserId)) {
            try {
              const uRec = $app.findRecordById("users", recUserId);
              const uBranch = uRec ? String(uRec.getString("default_branch_id") || "").trim() : "";
              if (/^[a-z0-9]{15}$/.test(uBranch)) {
                resolvedBranch = uBranch;
              }
            } catch (_) {}
          }
        }

        // 4. Último respaldo: primera sucursal activa (o primera sucursal registrada)
        if (!resolvedBranch) {
          try {
            const activeBranches = $app.findRecordsByFilter("branches", "active = true", "code ASC, created ASC", 1);
            if (activeBranches && activeBranches.length > 0) {
              resolvedBranch = activeBranches[0].id;
            } else {
              const anyBranches = $app.findRecordsByFilter("branches", "", "created ASC", 1);
              if (anyBranches && anyBranches.length > 0) {
                resolvedBranch = anyBranches[0].id;
              }
            }
          } catch (_) {}
        }

        if (resolvedBranch) {
          rec.set("branch_id", resolvedBranch);
        }
      }
    }
  } catch (err) {
    console.log("[branch_defaults_hook] Advertencia al resolver branch_id (request): " + err);
  }

  e.next();
},
  "transactions",
  "tx_lines",
  "invoices",
  "purchase_invoices",
  "inventory_movements",
  "payroll_periods",
  "pos_registers",
  "pos_shifts",
  "sales_orders",
  "purchase_orders",
  "support_documents",
  "ph_invoices",
  "inmo_invoices",
  "merchandise_returns",
  "financial_notes"
);

onRecordCreate((e) => {
  const rec = e.record;
  if (!rec) {
    e.next();
    return;
  }

  try {
    const col = rec.collection();
    const hasBranchField = col && col.fields && typeof col.fields.getByName === "function"
      ? Boolean(col.fields.getByName("branch_id"))
      : true;

    if (hasBranchField) {
      const currentBranch = String(rec.get("branch_id") || "").trim();
      if (!/^[a-z0-9]{15}$/.test(currentBranch)) {
        let resolvedBranch = "";

        // 1. Para tx_lines, heredar primero de la transacción padre si existe
        if (String(col.name) === "tx_lines") {
          const txId = String(rec.get("tx_id") || "").trim();
          if (txId) {
            try {
              const parentTx = $app.findRecordById("transactions", txId);
              const parentBranch = parentTx ? String(parentTx.getString("branch_id") || "").trim() : "";
              if (/^[a-z0-9]{15}$/.test(parentBranch)) {
                resolvedBranch = parentBranch;
              }
            } catch (_) {}
          }
        }

        // 2. Fallback al user_id del propio registro si existe
        if (!resolvedBranch) {
          const recUserId = String(rec.get("user_id") || "").trim();
          if (/^[a-z0-9]{15}$/.test(recUserId)) {
            try {
              const uRec = $app.findRecordById("users", recUserId);
              const uBranch = uRec ? String(uRec.getString("default_branch_id") || "").trim() : "";
              if (/^[a-z0-9]{15}$/.test(uBranch)) {
                resolvedBranch = uBranch;
              }
            } catch (_) {}
          }
        }

        // 3. Último respaldo: primera sucursal activa (o primera sucursal registrada)
        if (!resolvedBranch) {
          try {
            const activeBranches = $app.findRecordsByFilter("branches", "active = true", "code ASC, created ASC", 1);
            if (activeBranches && activeBranches.length > 0) {
              resolvedBranch = activeBranches[0].id;
            } else {
              const anyBranches = $app.findRecordsByFilter("branches", "", "created ASC", 1);
              if (anyBranches && anyBranches.length > 0) {
                resolvedBranch = anyBranches[0].id;
              }
            }
          } catch (_) {}
        }

        if (resolvedBranch) {
          rec.set("branch_id", resolvedBranch);
        }
      }
    }
  } catch (err) {
    console.log("[branch_defaults_hook] Advertencia al resolver branch_id (internal): " + err);
  }

  e.next();
},
  "transactions",
  "tx_lines",
  "invoices",
  "purchase_invoices",
  "inventory_movements",
  "payroll_periods",
  "pos_registers",
  "pos_shifts",
  "sales_orders",
  "purchase_orders",
  "support_documents",
  "ph_invoices",
  "inmo_invoices",
  "merchandise_returns",
  "financial_notes"
);
