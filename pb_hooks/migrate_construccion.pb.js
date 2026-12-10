/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — migrate_construccion.pb.js
 * Módulo Vertical: Construcción y Contratistas de Obra (Colombia).
 * Crea las colecciones const_* de forma idempotente en onBootstrap y agrega
 * enlaces opcionales no disruptivos en purchase_orders y purchase_invoices.
 */

onBootstrap((e) => {
  e.next();

  let accountsId = '';
  let thirdPartiesId = '';
  let costCentersId = '';
  let warehousesId = '';
  let branchesId = '';
  let productsId = '';
  let transactionsId = '';
  let invMovementsId = '';
  let invoicesId = '';

  try {
    accountsId     = $app.findCollectionByNameOrId('accounts').id;
    thirdPartiesId = $app.findCollectionByNameOrId('third_parties').id;
    costCentersId  = $app.findCollectionByNameOrId('cost_centers').id;
    warehousesId   = $app.findCollectionByNameOrId('warehouses').id;
    branchesId     = $app.findCollectionByNameOrId('branches').id;
    productsId     = $app.findCollectionByNameOrId('products').id;
    transactionsId = $app.findCollectionByNameOrId('transactions').id;
    invMovementsId = $app.findCollectionByNameOrId('inventory_movements').id;
    invoicesId     = $app.findCollectionByNameOrId('invoices').id;
  } catch (err) {
    console.log('[GRAVY-CONST] Aviso: colecciones base aún no disponibles: ' + err);
    return;
  }

  const readRule   = "@request.auth.id != ''";
  const writeRule  = "@request.auth.collectionName = 'users' && (@request.auth.role = 'superadmin' || @request.auth.role = 'administrador' || @request.auth.role = 'admin' || @request.auth.role = 'contador' || @request.auth.role = 'auxiliar' || @request.auth.role = 'vendedor')";
  const deleteRule = "@request.auth.collectionName = 'users' && (@request.auth.role = 'superadmin' || @request.auth.role = 'administrador' || @request.auth.role = 'admin' || @request.auth.role = 'contador')";

  // 1. const_projects — Obras y Contratos
  let projectsId = '';
  try {
    projectsId = $app.findCollectionByNameOrId('const_projects').id;
  } catch (_) {
    const col = new Collection({
      name: 'const_projects',
      type: 'base',
      listRule: readRule,
      viewRule: readRule,
      createRule: writeRule,
      updateRule: writeRule,
      deleteRule: deleteRule,
      fields: [
        { name: 'code',               type: 'text',     required: true },
        { name: 'name',               type: 'text',     required: true },
        { name: 'client_id',          type: 'relation', required: true,  collectionId: thirdPartiesId, cascadeDelete: false },
        { name: 'cost_center_id',     type: 'relation', required: false, collectionId: costCentersId,  cascadeDelete: false },
        { name: 'warehouse_id',       type: 'relation', required: false, collectionId: warehousesId,   cascadeDelete: false },
        { name: 'branch_id',          type: 'relation', required: false, collectionId: branchesId,     cascadeDelete: false },
        { name: 'contract_type',      type: 'select',   required: true,  values: ['AIU', 'TODO_COSTO'] },
        { name: 'pct_admin',          type: 'number',   required: false, min: 0, max: 100 },
        { name: 'pct_imprevistos',    type: 'number',   required: false, min: 0, max: 100 },
        { name: 'pct_utilidad',       type: 'number',   required: false, min: 0, max: 100 },
        { name: 'advance_pct',        type: 'number',   required: false, min: 0, max: 100 },
        { name: 'advance_total',      type: 'number',   required: false, min: 0 },
        { name: 'advance_amortized',  type: 'number',   required: false, min: 0 },
        { name: 'retention_pct',      type: 'number',   required: false, min: 0, max: 100 },
        { name: 'retefuente_pct',     type: 'number',   required: false, min: 0, max: 100 },
        { name: 'contract_value',     type: 'number',   required: false, min: 0 },
        { name: 'start_date',         type: 'text',     required: false },
        { name: 'end_date',           type: 'text',     required: false },
        { name: 'status',             type: 'select',   required: true,  values: ['planning', 'active', 'suspended', 'closed'] },
        { name: 'account_cost_id',    type: 'relation', required: false, collectionId: accountsId,     cascadeDelete: false },
        { name: 'account_inv_id',     type: 'relation', required: false, collectionId: accountsId,     cascadeDelete: false },
        { name: 'account_advance_id', type: 'relation', required: false, collectionId: accountsId,     cascadeDelete: false },
        { name: 'account_retention_id', type: 'relation', required: false, collectionId: accountsId,   cascadeDelete: false },
        { name: 'account_income_id',  type: 'relation', required: false, collectionId: accountsId,     cascadeDelete: false },
        { name: 'notes',              type: 'text',     required: false },
      ],
      indexes: ['CREATE UNIQUE INDEX idx_const_proj_code ON const_projects (code)'],
    });
    $app.save(col);
    projectsId = col.id;
    console.log('[GRAVY-CONST] Colección const_projects creada.');
  }

  // 2. const_chapters — Capítulos de Obra
  let chaptersId = '';
  try {
    chaptersId = $app.findCollectionByNameOrId('const_chapters').id;
  } catch (_) {
    const col = new Collection({
      name: 'const_chapters',
      type: 'base',
      listRule: readRule,
      viewRule: readRule,
      createRule: writeRule,
      updateRule: writeRule,
      deleteRule: deleteRule,
      fields: [
        { name: 'project_id',  type: 'relation', required: true, collectionId: projectsId, cascadeDelete: true },
        { name: 'code',        type: 'text',     required: true },
        { name: 'name',        type: 'text',     required: true },
        { name: 'order_index', type: 'number',   required: false, min: 0 },
      ],
    });
    $app.save(col);
    chaptersId = col.id;
    console.log('[GRAVY-CONST] Colección const_chapters creada.');
  }

  // 3. const_apu_items — Ítems de Presupuesto / APU
  let apuItemsId = '';
  try {
    apuItemsId = $app.findCollectionByNameOrId('const_apu_items').id;
  } catch (_) {
    const col = new Collection({
      name: 'const_apu_items',
      type: 'base',
      listRule: readRule,
      viewRule: readRule,
      createRule: writeRule,
      updateRule: writeRule,
      deleteRule: deleteRule,
      fields: [
        { name: 'project_id',   type: 'relation', required: true,  collectionId: projectsId, cascadeDelete: true },
        { name: 'chapter_id',   type: 'relation', required: true,  collectionId: chaptersId, cascadeDelete: true },
        { name: 'code',         type: 'text',     required: true },
        { name: 'description',  type: 'text',     required: true },
        { name: 'unit',         type: 'text',     required: true },
        { name: 'budget_qty',   type: 'number',   required: false, min: 0 },
        { name: 'unit_price',   type: 'number',   required: false, min: 0 },
        { name: 'budget_total', type: 'number',   required: false, min: 0 },
        { name: 'executed_qty', type: 'number',   required: false, min: 0 },
      ],
    });
    $app.save(col);
    apuItemsId = col.id;
    console.log('[GRAVY-CONST] Colección const_apu_items creada.');
  }

  // 4. const_apu_resources — Insumos y Rendimientos de cada APU
  try {
    $app.findCollectionByNameOrId('const_apu_resources');
  } catch (_) {
    const col = new Collection({
      name: 'const_apu_resources',
      type: 'base',
      listRule: readRule,
      viewRule: readRule,
      createRule: writeRule,
      updateRule: writeRule,
      deleteRule: deleteRule,
      fields: [
        { name: 'apu_item_id',   type: 'relation', required: true,  collectionId: apuItemsId, cascadeDelete: true },
        { name: 'resource_type', type: 'select',   required: true,  values: ['MATERIAL', 'MANO_OBRA', 'EQUIPO', 'SUBCONTRATO'] },
        { name: 'product_id',    type: 'relation', required: false, collectionId: productsId, cascadeDelete: false },
        { name: 'description',   type: 'text',     required: true },
        { name: 'unit',          type: 'text',     required: true },
        { name: 'yield_qty',     type: 'number',   required: false, min: 0 },
        { name: 'unit_cost',     type: 'number',   required: false, min: 0 },
        { name: 'subtotal',      type: 'number',   required: false, min: 0 },
      ],
    });
    $app.save(col);
    console.log('[GRAVY-CONST] Colección const_apu_resources creada.');
  }

  // 5. const_requisitions — Requisiciones / Salidas de Bodega de Obra
  let reqsId = '';
  try {
    reqsId = $app.findCollectionByNameOrId('const_requisitions').id;
  } catch (_) {
    const col = new Collection({
      name: 'const_requisitions',
      type: 'base',
      listRule: readRule,
      viewRule: readRule,
      createRule: writeRule,
      updateRule: writeRule,
      deleteRule: deleteRule,
      fields: [
        { name: 'number',          type: 'text',     required: true },
        { name: 'project_id',      type: 'relation', required: true,  collectionId: projectsId,     cascadeDelete: false },
        { name: 'warehouse_id',    type: 'relation', required: true,  collectionId: warehousesId,   cascadeDelete: false },
        { name: 'date',            type: 'text',     required: true },
        { name: 'requested_by',    type: 'text',     required: false },
        { name: 'status',          type: 'select',   required: true,  values: ['draft', 'approved', 'voided'] },
        { name: 'inv_movement_id', type: 'relation', required: false, collectionId: invMovementsId, cascadeDelete: false },
        { name: 'tx_id',           type: 'relation', required: false, collectionId: transactionsId, cascadeDelete: false },
        { name: 'total_cost',      type: 'number',   required: false, min: 0 },
        { name: 'notes',           type: 'text',     required: false },
      ],
      indexes: ['CREATE UNIQUE INDEX idx_const_req_num ON const_requisitions (number)'],
    });
    $app.save(col);
    reqsId = col.id;
    console.log('[GRAVY-CONST] Colección const_requisitions creada.');
  }

  // 6. const_requisition_lines — Detalle de Materiales Entregados a Obra
  try {
    $app.findCollectionByNameOrId('const_requisition_lines');
  } catch (_) {
    const col = new Collection({
      name: 'const_requisition_lines',
      type: 'base',
      listRule: readRule,
      viewRule: readRule,
      createRule: writeRule,
      updateRule: writeRule,
      deleteRule: deleteRule,
      fields: [
        { name: 'requisition_id', type: 'relation', required: true,  collectionId: reqsId,     cascadeDelete: true },
        { name: 'apu_item_id',    type: 'relation', required: false, collectionId: apuItemsId, cascadeDelete: false },
        { name: 'product_id',     type: 'relation', required: true,  collectionId: productsId, cascadeDelete: false },
        { name: 'qty',            type: 'number',   required: false, min: 0 },
        { name: 'unit_cost',      type: 'number',   required: false, min: 0 },
        { name: 'line_total',     type: 'number',   required: false, min: 0 },
      ],
    });
    $app.save(col);
    console.log('[GRAVY-CONST] Colección const_requisition_lines creada.');
  }

  // 7. const_progress_acts — Actas de Avance de Obra y Liquidación AIU
  let actsId = '';
  try {
    actsId = $app.findCollectionByNameOrId('const_progress_acts').id;
  } catch (_) {
    const col = new Collection({
      name: 'const_progress_acts',
      type: 'base',
      listRule: readRule,
      viewRule: readRule,
      createRule: writeRule,
      updateRule: writeRule,
      deleteRule: deleteRule,
      fields: [
        { name: 'project_id',           type: 'relation', required: true,  collectionId: projectsId,     cascadeDelete: false },
        { name: 'act_number',           type: 'number',   required: true,  min: 1 },
        { name: 'code',                 type: 'text',     required: true },
        { name: 'date',                 type: 'text',     required: true },
        { name: 'period_from',          type: 'text',     required: false },
        { name: 'period_to',            type: 'text',     required: false },
        { name: 'gross_amount',         type: 'number',   required: false, min: 0 },
        { name: 'admin_amount',         type: 'number',   required: false, min: 0 },
        { name: 'imprevistos_amount',   type: 'number',   required: false, min: 0 },
        { name: 'utilidad_amount',      type: 'number',   required: false, min: 0 },
        { name: 'iva_amount',           type: 'number',   required: false, min: 0 },
        { name: 'retefuente_amount',    type: 'number',   required: false, min: 0 },
        { name: 'advance_amortization', type: 'number',   required: false, min: 0 },
        { name: 'retention_amount',     type: 'number',   required: false, min: 0 },
        { name: 'net_payable',          type: 'number',   required: false, min: 0 },
        { name: 'invoice_id',           type: 'relation', required: false, collectionId: invoicesId,     cascadeDelete: false },
        { name: 'tx_id',                type: 'relation', required: false, collectionId: transactionsId, cascadeDelete: false },
        { name: 'status',               type: 'select',   required: true,  values: ['draft', 'approved', 'pending_billing', 'invoiced', 'voided'] },
        { name: 'notes',                type: 'text',     required: false },
      ],
      indexes: ['CREATE UNIQUE INDEX idx_const_act_code ON const_progress_acts (code)'],
    });
    $app.save(col);
    actsId = col.id;
    console.log('[GRAVY-CONST] Colección const_progress_acts creada.');
  }

  // 8. const_progress_act_lines — Cantidades Ejecutadas por Ítem en el Acta
  try {
    $app.findCollectionByNameOrId('const_progress_act_lines');
  } catch (_) {
    const col = new Collection({
      name: 'const_progress_act_lines',
      type: 'base',
      listRule: readRule,
      viewRule: readRule,
      createRule: writeRule,
      updateRule: writeRule,
      deleteRule: deleteRule,
      fields: [
        { name: 'act_id',      type: 'relation', required: true, collectionId: actsId,     cascadeDelete: true },
        { name: 'apu_item_id', type: 'relation', required: true, collectionId: apuItemsId, cascadeDelete: false },
        { name: 'prev_qty',    type: 'number',   required: false, min: 0 },
        { name: 'current_qty', type: 'number',   required: false, min: 0 },
        { name: 'unit_price',  type: 'number',   required: false, min: 0 },
        { name: 'line_total',  type: 'number',   required: false, min: 0 },
      ],
    });
    $app.save(col);
    console.log('[GRAVY-CONST] Colección const_progress_act_lines creada.');
  }

  // 9. Campos opcionales no disruptivos en purchase_orders y purchase_invoices
  const addOptionalConstLinks = (colName) => {
    try {
      const col = $app.findCollectionByNameOrId(colName);
      let changed = false;
      if (!col.fields.getByName('const_project_id')) {
        col.fields.add(new RelationField({ name: 'const_project_id', collectionId: projectsId, maxSelect: 1, required: false }));
        changed = true;
      }
      if (!col.fields.getByName('const_apu_item_id')) {
        col.fields.add(new RelationField({ name: 'const_apu_item_id', collectionId: apuItemsId, maxSelect: 1, required: false }));
        changed = true;
      }
      if (changed) {
        $app.save(col);
        console.log('[GRAVY-CONST] Enlaces opcionales añadidos a ' + colName);
      }
    } catch (err) {
      console.log('[GRAVY-CONST] Aviso al enlazar ' + colName + ': ' + err);
    }
  };

  addOptionalConstLinks('purchase_orders');
  addOptionalConstLinks('purchase_invoices');

  // 10. Garantizar campos autodate (created/updated) en todas las colecciones const_*
  const constCols = [
    'const_projects', 'const_chapters', 'const_apu_items', 'const_apu_resources',
    'const_requisitions', 'const_requisition_lines', 'const_progress_acts', 'const_progress_act_lines'
  ];
  for (let i = 0; i < constCols.length; i++) {
    try {
      const c = $app.findCollectionByNameOrId(constCols[i]);
      let dirty = false;
      if (!c.fields.getByName('created')) {
        c.fields.add(new Field({ name: 'created', type: 'autodate', onCreate: true, onUpdate: false }));
        dirty = true;
      }
      if (!c.fields.getByName('updated')) {
        c.fields.add(new Field({ name: 'updated', type: 'autodate', onCreate: true, onUpdate: true }));
        dirty = true;
      }
      if (dirty) {
        $app.save(c);
        console.log('[GRAVY-CONST] Campos created/updated añadidos a ' + constCols[i]);
      }
    } catch (_) {}
  }

  // 11. Permitir valor 0 en campos numéricos (en PocketBase required:true rechaza 0 con HTTP 400)
  const zeroAllowedFields = {
    const_apu_items: ['budget_qty', 'unit_price'],
    const_apu_resources: ['yield_qty', 'unit_cost'],
    const_requisition_lines: ['qty'],
    const_progress_act_lines: ['current_qty', 'unit_price'],
  };
  for (const colName in zeroAllowedFields) {
    try {
      const c = $app.findCollectionByNameOrId(colName);
      let dirty = false;
      const targetFields = zeroAllowedFields[colName];
      for (let i = 0; i < targetFields.length; i++) {
        const f = c.fields.getByName(targetFields[i]);
        if (f && f.required) {
          f.required = false;
          dirty = true;
        }
      }
      if (dirty) {
        $app.save(c);
        console.log('[GRAVY-CONST] Campos numéricos actualizados (required=false para permitir 0) en ' + colName);
      }
    } catch (_) {}
  }
  // 12. Asegurar estado 'pending_billing' en const_progress_acts.status
  try {
    const actsCol = $app.findCollectionByNameOrId('const_progress_acts');
    const stField = actsCol.fields.getByName('status');
    if (stField && Array.isArray(stField.values) && stField.values.indexOf('pending_billing') === -1) {
      stField.values.push('pending_billing');
      $app.save(actsCol);
      console.log('[GRAVY-CONST] Estado pending_billing añadido a const_progress_acts.status');
    }
  } catch (_) {}
});
