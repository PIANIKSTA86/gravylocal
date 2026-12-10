/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — migrate_ph_docs.pb.js
 * Opción B: Gestión Documental y Cartelera Digital para Copropiedades (Web -> App Móvil):
 * - ph_announcements: Comunicados, anuncios, avisos y solicitudes con segmentación y vigencia
 * - ph_documents: Repositorio documental formal (Actas, Estados Financieros, Presupuestos, Resultados de Votación)
 * - ph_notice_reads: Acuses de lectura por usuario/unidad para trazabilidad (Ley 675 Art. 47)
 */

onBootstrap((e) => {
  e.next();

  let usersId = '';
  let phPropertiesId = '';
  try {
    usersId = $app.findCollectionByNameOrId('users').id;
    phPropertiesId = $app.findCollectionByNameOrId('ph_properties').id;
  } catch (err) {
    console.log('[GRAVY-PH-DOCS] Aviso: colecciones base no encontradas: ' + err);
    return;
  }

  const adminRule = "@request.auth.collectionName = 'users' && (@request.auth.role = 'admin' || @request.auth.role = 'contador' || @request.auth.role = 'superadmin' || @request.auth.role = 'auxiliar')";
  const authRule = "@request.auth.id != ''";

  // 1. ph_announcements — Cartelera de Comunicados y Avisos
  try {
    $app.findCollectionByNameOrId('ph_announcements');
  } catch (_) {
    const col = new Collection({
      name: 'ph_announcements',
      type: 'base',
      listRule: authRule,
      viewRule: authRule,
      createRule: adminRule,
      updateRule: adminRule,
      deleteRule: "@request.auth.collectionName = 'users' && (@request.auth.role = 'admin' || @request.auth.role = 'superadmin')",
      fields: [
        { name: 'code',            type: 'text',   required: false },
        { name: 'title',           type: 'text',   required: true  },
        { name: 'summary',         type: 'text',   required: false },
        { name: 'body',            type: 'text',   required: true  },
        { name: 'category',        type: 'select', required: true,
          values: ['ANUNCIO', 'AVISO', 'SOLICITUD', 'URGENTE'] },
        { name: 'audience_type',   type: 'select', required: false,
          values: ['ALL', 'TOWER', 'SPECIFIC_UNITS'] },
        { name: 'audience_target', type: 'text',   required: false },
        { name: 'attachments',     type: 'file',   required: false,
          maxSelect: 5, maxSize: 5242880,
          mimeTypes: ['image/*', 'application/pdf', 'text/plain', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'] },
        { name: 'is_pinned',       type: 'bool',   required: false },
        { name: 'published_at',    type: 'text',   required: false },
        { name: 'expires_at',      type: 'text',   required: false },
        { name: 'status',          type: 'select', required: true,
          values: ['draft', 'published', 'archived'] },
        { name: 'created_by',      type: 'text',   required: false },
      ],
      indexes: [
        'CREATE INDEX IF NOT EXISTS idx_ph_ann_status_pub ON ph_announcements (status, is_pinned, published_at)',
      ],
    });
    $app.save(col);
    console.log('[GRAVY-PH-DOCS] Colección ph_announcements creada.');
  }

  // 2. ph_documents — Biblioteca Documental PH
  try {
    $app.findCollectionByNameOrId('ph_documents');
  } catch (_) {
    const col = new Collection({
      name: 'ph_documents',
      type: 'base',
      listRule: authRule,
      viewRule: authRule,
      createRule: adminRule,
      updateRule: adminRule,
      deleteRule: "@request.auth.collectionName = 'users' && (@request.auth.role = 'admin' || @request.auth.role = 'superadmin')",
      fields: [
        { name: 'code',         type: 'text',   required: false },
        { name: 'title',        type: 'text',   required: true  },
        { name: 'description',  type: 'text',   required: false },
        { name: 'category',     type: 'select', required: true,
          values: ['ACTA_ASAMBLEA', 'ESTADO_FINANCIERO', 'PRESUPUESTO', 'REGLAMENTO', 'RESULTADO_VOTACION', 'OTRO'] },
        { name: 'fiscal_year',  type: 'number', required: false, min: 2000, max: 2100 },
        { name: 'period',       type: 'text',   required: false },
        { name: 'file',         type: 'file',   required: false,
          maxSelect: 1, maxSize: 10485760,
          mimeTypes: ['application/pdf', 'image/*', 'text/plain', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'] },
        { name: 'source_type',  type: 'text',   required: false },
        { name: 'source_id',    type: 'text',   required: false },
        { name: 'published_at', type: 'text',   required: false },
        { name: 'status',       type: 'select', required: true,
          values: ['draft', 'published', 'archived'] },
        { name: 'uploaded_by',  type: 'text',   required: false },
      ],
      indexes: [
        'CREATE INDEX IF NOT EXISTS idx_ph_docs_cat_year ON ph_documents (status, fiscal_year, category)',
      ],
    });
    $app.save(col);
    console.log('[GRAVY-PH-DOCS] Colección ph_documents creada.');
  }

  // 3. ph_notice_reads — Acuses de Lectura (App Móvil -> Escritorio)
  try {
    $app.findCollectionByNameOrId('ph_notice_reads');
  } catch (_) {
    const col = new Collection({
      name: 'ph_notice_reads',
      type: 'base',
      listRule: authRule,
      viewRule: authRule,
      createRule: authRule,
      updateRule: authRule,
      deleteRule: "@request.auth.collectionName = 'users' && @request.auth.role = 'admin'",
      fields: [
        { name: 'record_type', type: 'select',   required: true, values: ['announcement', 'document'] },
        { name: 'record_id',   type: 'text',     required: true },
        { name: 'user_id',     type: 'relation', required: true,  collectionId: usersId, cascadeDelete: true },
        { name: 'property_id', type: 'relation', required: false, collectionId: phPropertiesId, cascadeDelete: false },
        { name: 'read_at',     type: 'text',     required: true },
      ],
      indexes: [
        'CREATE UNIQUE INDEX IF NOT EXISTS idx_ph_read_unique ON ph_notice_reads (record_type, record_id, user_id)',
        'CREATE INDEX IF NOT EXISTS idx_ph_read_rec ON ph_notice_reads (record_type, record_id)',
      ],
    });
    $app.save(col);
    console.log('[GRAVY-PH-DOCS] Colección ph_notice_reads creada.');
  }
});
