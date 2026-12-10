/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — migrate_ph_mobile_auth.pb.js
 * Colección Auth separada exclusiva para la App Móvil de Copropiedades (Android/iOS):
 * - ph_mobile_users (type: 'auth') con relación a third_parties y ph_properties,
 *   control de active, expires_at y rol de residente (PROPIETARIO | INQUILINO | AUTORIZADO).
 * - Sincroniza reglas API y relaciones mobile_user_id en las colecciones PH.
 */

onBootstrap((e) => {
  e.next();

  let thirdPartiesId = '';
  let phPropertiesId = '';
  try {
    thirdPartiesId = $app.findCollectionByNameOrId('third_parties').id;
    phPropertiesId = $app.findCollectionByNameOrId('ph_properties').id;
  } catch (err) {
    console.log('[GRAVY-PH-MOBILE] Aviso: colecciones base no encontradas: ' + err);
    return;
  }

  const adminStaffExpr = "@request.auth.collectionName = 'users' && (@request.auth.role = 'admin' || @request.auth.role = 'contador' || @request.auth.role = 'superadmin' || @request.auth.role = 'auxiliar')";
  const adminOnlyExpr = "@request.auth.collectionName = 'users' && (@request.auth.role = 'admin' || @request.auth.role = 'superadmin')";
  const mobileActiveExpr = "@request.auth.collectionName = 'ph_mobile_users' && @request.auth.active = true && (@request.auth.expires_at = '' || @request.auth.expires_at >= @now)";
  const phReadRule = `(@request.auth.collectionName = 'users' || (${mobileActiveExpr}))`;

  // 1. Crear o actualizar colección Auth ph_mobile_users (createRule restringido a admin/staff)
  let mobileUsersCol = null;
  try {
    mobileUsersCol = $app.findCollectionByNameOrId('ph_mobile_users');
    if (mobileUsersCol.createRule !== adminStaffExpr) {
      mobileUsersCol.createRule = adminStaffExpr;
      $app.save(mobileUsersCol);
      console.log('[GRAVY-PH-MOBILE] createRule de ph_mobile_users restringido a admin/staff.');
    }
  } catch (_) {
    mobileUsersCol = new Collection({
      name: 'ph_mobile_users',
      type: 'auth',
      listRule:   `id = @request.auth.id || (${adminStaffExpr})`,
      viewRule:   `id = @request.auth.id || (${adminStaffExpr})`,
      createRule: adminStaffExpr,
      updateRule: `id = @request.auth.id || (${adminStaffExpr})`,
      deleteRule: adminOnlyExpr,
      fields: [
        { name: 'full_name',        type: 'text',     required: true  },
        { name: 'doc_number',       type: 'text',     required: true  },
        { name: 'phone',            type: 'text',     required: false },
        { name: 'resident_type',    type: 'select',   required: true,
          values: ['PROPIETARIO', 'INQUILINO', 'AUTORIZADO'] },
        { name: 'third_party_id',   type: 'relation', required: false,
          collectionId: thirdPartiesId, cascadeDelete: false },
        { name: 'property_ids',     type: 'relation', required: false,
          collectionId: phPropertiesId, maxSelect: 20, cascadeDelete: false },
        { name: 'can_view_billing', type: 'bool',     required: false },
        { name: 'can_vote',         type: 'bool',     required: false },
        { name: 'active',           type: 'bool',     required: false },
        { name: 'expires_at',       type: 'text',     required: false },
        { name: 'notes',            type: 'text',     required: false },
      ],
      indexes: [
        'CREATE INDEX IF NOT EXISTS idx_ph_mob_doc ON ph_mobile_users (doc_number)',
        'CREATE INDEX IF NOT EXISTS idx_ph_mob_tp ON ph_mobile_users (third_party_id)',
      ],
    });
    $app.save(mobileUsersCol);
    console.log('[GRAVY-PH-MOBILE] Colección Auth ph_mobile_users creada.');
  }

  const mobileUsersId = mobileUsersCol.id;

  // 2. Habilitar lectura/escritura controlada para ph_mobile_users activos en colecciones PH
  // Colecciones generales (visibles a toda la copropiedad)
  const publicWithinPh = [
    'ph_common_areas', 'ph_assemblies', 'ph_polls', 'ph_announcements', 'ph_documents',
  ];
  for (const colName of publicWithinPh) {
    try {
      const col = $app.findCollectionByNameOrId(colName);
      let changed = false;
      if (col.listRule !== phReadRule) { col.listRule = phReadRule; changed = true; }
      if (col.viewRule !== phReadRule) { col.viewRule = phReadRule; changed = true; }
      if (changed) $app.save(col);
    } catch (_) {}
  }

  // Unidades: residente solo ve sus unidades asignadas
  try {
    const propCol = $app.findCollectionByNameOrId('ph_properties');
    const propRead = `(@request.auth.collectionName = 'users') || ((${mobileActiveExpr}) && id ?= @request.auth.property_ids)`;
    let changed = false;
    if (propCol.listRule !== propRead) { propCol.listRule = propRead; changed = true; }
    if (propCol.viewRule !== propRead) { propCol.viewRule = propRead; changed = true; }
    if (changed) $app.save(propCol);
  } catch (_) {}

  // Facturas y líneas: solo unidades propias + can_view_billing = true
  try {
    const invCol = $app.findCollectionByNameOrId('ph_invoices');
    const invRead = `(@request.auth.collectionName = 'users') || ((${mobileActiveExpr}) && @request.auth.can_view_billing = true && property_id ?= @request.auth.property_ids)`;
    let changed = false;
    if (invCol.listRule !== invRead) { invCol.listRule = invRead; changed = true; }
    if (invCol.viewRule !== invRead) { invCol.viewRule = invRead; changed = true; }
    if (changed) $app.save(invCol);
  } catch (_) {}

  try {
    const invLineCol = $app.findCollectionByNameOrId('ph_invoice_lines');
    const invLineRead = `(@request.auth.collectionName = 'users') || ((${mobileActiveExpr}) && @request.auth.can_view_billing = true && invoice_id.property_id ?= @request.auth.property_ids)`;
    let changed = false;
    if (invLineCol.listRule !== invLineRead) { invLineCol.listRule = invLineRead; changed = true; }
    if (invLineCol.viewRule !== invLineRead) { invLineCol.viewRule = invLineRead; changed = true; }
    if (changed) $app.save(invLineCol);
  } catch (_) {}

  // Reservas: residente solo ve/crea/cancela reservas de sus propias unidades
  try {
    const resCol = $app.findCollectionByNameOrId('ph_reservations');
    const resOwnRule = `(@request.auth.collectionName = 'users') || ((${mobileActiveExpr}) && property_id ?= @request.auth.property_ids)`;
    const resUpdate = `(${adminStaffExpr}) || ((${mobileActiveExpr}) && property_id ?= @request.auth.property_ids)`;
    let changed = false;
    if (resCol.listRule !== resOwnRule) { resCol.listRule = resOwnRule; changed = true; }
    if (resCol.viewRule !== resOwnRule) { resCol.viewRule = resOwnRule; changed = true; }
    if (resCol.createRule !== resOwnRule) { resCol.createRule = resOwnRule; changed = true; }
    if (resCol.updateRule !== resUpdate) { resCol.updateRule = resUpdate; changed = true; }
    if (changed) $app.save(resCol);
  } catch (_) {}

  // PQRS: residente solo ve/crea PQRS de sus propias unidades
  try {
    const pqrsCol = $app.findCollectionByNameOrId('ph_pqrs');
    const pqrsOwnRule = `(@request.auth.collectionName = 'users') || ((${mobileActiveExpr}) && property_id ?= @request.auth.property_ids)`;
    let changed = false;
    if (pqrsCol.listRule !== pqrsOwnRule) { pqrsCol.listRule = pqrsOwnRule; changed = true; }
    if (pqrsCol.viewRule !== pqrsOwnRule) { pqrsCol.viewRule = pqrsOwnRule; changed = true; }
    if (pqrsCol.createRule !== pqrsOwnRule) { pqrsCol.createRule = pqrsOwnRule; changed = true; }
    if (changed) $app.save(pqrsCol);
  } catch (_) {}

  // Votaciones y Acuses: agregar relación mobile_user_id y reglas de creación móvil
  const addMobileRel = (colName, allowMobileCreate, voteOnly = false) => {
    try {
      const col = $app.findCollectionByNameOrId(colName);
      const fields = new Set(col.fields.fieldNames());
      let changed = false;
      if (!fields.has('mobile_user_id')) {
        col.fields.add(new RelationField({
          name: 'mobile_user_id',
          required: false,
          collectionId: mobileUsersId,
          cascadeDelete: false,
        }));
        changed = true;
      }
      if (colName === 'ph_notice_reads' && fields.has('user_id')) {
        const uidField = col.fields.getByName('user_id');
        if (uidField && uidField.required) {
          uidField.required = false;
          changed = true;
        }
      }
      if (col.listRule !== phReadRule) { col.listRule = phReadRule; changed = true; }
      if (col.viewRule !== phReadRule) { col.viewRule = phReadRule; changed = true; }
      if (allowMobileCreate) {
        const cRule = voteOnly
          ? `(@request.auth.collectionName = 'users' || ((${mobileActiveExpr}) && @request.auth.can_vote = true))`
          : phReadRule;
        if (col.createRule !== cRule) { col.createRule = cRule; changed = true; }
      }
      if (changed) $app.save(col);
    } catch (_) {}
  };

  addMobileRel('ph_proxies', true, false);
  addMobileRel('ph_assembly_attendees', true, false);
  addMobileRel('ph_votes', true, true);
  addMobileRel('ph_notice_reads', true, false);
});
