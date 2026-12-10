/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — migrate_employee_roles.pb.js
 * Migración idempotente: agrega campos de segmentación laboral y operativa en third_parties:
 *  - employee_roles (select múltiple: VENDEDOR, CAJERO, CONDUCTOR, ESTILISTA, OPERATIVO, ADMINISTRATIVO)
 *  - job_title (text: cargo o título del trabajador)
 *  - payroll_group (text: id del grupo de nómina para mapeo PUC y filtros)
 */

onBootstrap((e) => {
  e.next();

  try {
    const col = $app.findCollectionByNameOrId('third_parties');
    const existing = new Set(col.fields.fieldNames());
    let changed = false;

    const allowedRoles = ['VENDEDOR', 'CAJERO', 'CONDUCTOR', 'ESTILISTA', 'OPERATIVO', 'ADMINISTRATIVO'];
    const rolesField = col.fields.getByName('employee_roles');
    if (!rolesField) {
      col.fields.add(new Field({
        name: 'employee_roles',
        type: 'select',
        required: false,
        maxSelect: allowedRoles.length,
        values: allowedRoles,
      }));
      changed = true;
    } else {
      const currentVals = rolesField.values || [];
      const missing = allowedRoles.some((r) => !currentVals.includes(r));
      if (missing || rolesField.maxSelect < allowedRoles.length) {
        rolesField.values = allowedRoles;
        rolesField.maxSelect = allowedRoles.length;
        col.fields.add(rolesField);
        changed = true;
      }
    }

    if (!existing.has('job_title')) {
      col.fields.add(new Field({ name: 'job_title', type: 'text', required: false }));
      changed = true;
    }

    if (!existing.has('payroll_group')) {
      col.fields.add(new Field({ name: 'payroll_group', type: 'text', required: false }));
      changed = true;
    }

    if (changed) {
      $app.save(col);
      console.log('[GRAVY] Migración third_parties: employee_roles, job_title y payroll_group asegurados.');
    }
  } catch (err) {
    console.error('[GRAVY] Error en migración migrate_employee_roles:', String(err));
  }
});
