/// <reference path="../pb_data/types.d.ts" />
/**
 * GRAVY v2.0 — migrate_comisiones.pb.js
 * Módulo de Comisiones: Esquemas multi-método, reglas con prioridad,
 * liquidaciones/cierres anti-doble-pago, relaciones en facturas y terceros.
 */

onBootstrap((e) => {
  e.next();

  let tpCol;
  try {
    tpCol = $app.findCollectionByNameOrId("third_parties");
  } catch (err) {
    console.log("[GRAVY-COMISIONES] Error: no se pudo obtener la colección third_parties: " + err);
    return;
  }

  let productsCol = null;
  let invoicesCol = null;
  let txCol = null;
  let usersCol = null;
  try { productsCol = $app.findCollectionByNameOrId("products"); } catch (_) {}
  try { invoicesCol = $app.findCollectionByNameOrId("invoices"); } catch (_) {}
  try { txCol = $app.findCollectionByNameOrId("transactions"); } catch (_) {}
  try { usersCol = $app.findCollectionByNameOrId("users"); } catch (_) {}

  const adminRule = "@request.auth.collectionName = 'users' && (@request.auth.role = 'superadmin' || @request.auth.role = 'administrador' || @request.auth.role = 'admin' || @request.auth.role = 'contador')";
  const authRule = "@request.auth.id != ''";

  // 1. Crear colección commission_schemes si no existe
  let schemesCol = null;
  try {
    schemesCol = $app.findCollectionByNameOrId("commission_schemes");
  } catch (_) {
    try {
      schemesCol = new Collection({
        name: "commission_schemes",
        type: "base",
        listRule: authRule,
        viewRule: authRule,
        createRule: adminRule,
        updateRule: adminRule,
        deleteRule: adminRule,
        fields: [
          { name: "name", type: "text", required: true },
          { name: "basis", type: "select", required: true, values: ["venta_facturada", "recaudo_proporcional", "recaudo_escalonado"] },
          { name: "time_reference", type: "select", required: false, values: ["emision_factura", "vencimiento_mora"] },
          { name: "time_brackets", type: "json", required: false },
          { name: "tax_treatment", type: "select", required: false, values: ["neto_sin_iva"] },
          { name: "include_withholdings_as_collected", type: "bool", required: false },
          { name: "active", type: "bool", required: false }
        ]
      });
      $app.save(schemesCol);
      console.log("[GRAVY-COMISIONES] Colección commission_schemes creada con éxito.");
    } catch (err) {
      console.error("[GRAVY-COMISIONES] Error al crear commission_schemes:", err);
    }
  }

  // 2. Agregar commission_scheme_id y default_retefuente_rate a third_parties
  try {
    let needsSaveTp = false;
    if (schemesCol && !tpCol.fields.getByName("commission_scheme_id")) {
      tpCol.fields.add(new Field({
        name: "commission_scheme_id",
        type: "relation",
        required: false,
        collectionId: schemesCol.id,
        cascadeDelete: false
      }));
      needsSaveTp = true;
    }
    if (!tpCol.fields.getByName("commission_retefuente_rate")) {
      tpCol.fields.add(new Field({
        name: "commission_retefuente_rate",
        type: "number",
        required: false,
        min: 0
      }));
      needsSaveTp = true;
    }
    if (needsSaveTp) {
      $app.save(tpCol);
      console.log("[GRAVY-COMISIONES] Campos de esquema de comisión agregados a third_parties.");
    }
  } catch (err) {
    console.error("[GRAVY-COMISIONES] Error al modificar third_parties:", err);
  }

  // 3. Agregar campos seller_id, commission_rate y commission_amount a invoices
  if (invoicesCol) {
    try {
      let needsSaveInv = false;
      if (!invoicesCol.fields.getByName("seller_id")) {
        invoicesCol.fields.add(new Field({
          name: "seller_id",
          type: "relation",
          required: false,
          collectionId: tpCol.id,
          cascadeDelete: false
        }));
        needsSaveInv = true;
      }
      if (!invoicesCol.fields.getByName("commission_rate")) {
        invoicesCol.fields.add(new Field({
          name: "commission_rate",
          type: "number",
          required: false,
          min: 0
        }));
        needsSaveInv = true;
      }
      if (!invoicesCol.fields.getByName("commission_amount")) {
        invoicesCol.fields.add(new Field({
          name: "commission_amount",
          type: "number",
          required: false,
          min: 0
        }));
        needsSaveInv = true;
      }
      if (needsSaveInv) {
        $app.save(invoicesCol);
        console.log("[GRAVY-COMISIONES] Campos de vendedor y comisión agregados a invoices.");
      }
    } catch (err) {
      console.error("[GRAVY-COMISIONES] Error al modificar la colección invoices:", err);
    }
  }

  // 4. Crear o actualizar colección commission_rules
  let rulesCol = null;
  try {
    rulesCol = $app.findCollectionByNameOrId("commission_rules");
    let needsSaveRules = false;
    if (schemesCol && !rulesCol.fields.getByName("scheme_id")) {
      rulesCol.fields.add(new Field({
        name: "scheme_id",
        type: "relation",
        required: false,
        collectionId: schemesCol.id,
        cascadeDelete: false
      }));
      needsSaveRules = true;
    }
    if (!rulesCol.fields.getByName("category_name")) {
      rulesCol.fields.add(new Field({
        name: "category_name",
        type: "text",
        required: false
      }));
      needsSaveRules = true;
    }
    if (!rulesCol.fields.getByName("priority")) {
      rulesCol.fields.add(new Field({
        name: "priority",
        type: "number",
        required: false,
        min: 0
      }));
      needsSaveRules = true;
    }
    const typeField = rulesCol.fields.getByName("type");
    if (typeField && Array.isArray(typeField.values) && !typeField.values.includes("per_category")) {
      typeField.values = ["total_sale", "per_product", "per_category"];
      needsSaveRules = true;
    }
    if (needsSaveRules) {
      $app.save(rulesCol);
      console.log("[GRAVY-COMISIONES] Campos extendidos agregados a commission_rules.");
    }
  } catch (_) {
    try {
      const fields = [
        { name: "name", type: "text", required: true },
        { name: "type", type: "select", required: true, values: ["total_sale", "per_product", "per_category"] },
        { name: "rate", type: "number", required: true, min: 0 },
        { name: "seller_id", type: "relation", required: false, collectionId: tpCol.id, cascadeDelete: false },
        { name: "category_name", type: "text", required: false },
        { name: "priority", type: "number", required: false, min: 0 },
        { name: "active", type: "bool", required: false }
      ];
      if (productsCol) {
        fields.push({ name: "product_id", type: "relation", required: false, collectionId: productsCol.id, cascadeDelete: false });
      }
      if (schemesCol) {
        fields.push({ name: "scheme_id", type: "relation", required: false, collectionId: schemesCol.id, cascadeDelete: false });
      }
      const commissionRules = new Collection({
        name: "commission_rules",
        type: "base",
        listRule: authRule,
        viewRule: authRule,
        createRule: adminRule,
        updateRule: adminRule,
        deleteRule: adminRule,
        fields
      });
      $app.save(commissionRules);
      console.log("[GRAVY-COMISIONES] Colección commission_rules creada con éxito.");
    } catch (err) {
      console.error("[GRAVY-COMISIONES] Error al crear la colección commission_rules:", err);
    }
  }

  // 5. Crear colección commission_settlements si no existe
  let settlementsCol = null;
  try {
    settlementsCol = $app.findCollectionByNameOrId("commission_settlements");
    let needsSaveSettle = false;
    if (!settlementsCol.fields.getByName("created")) {
      settlementsCol.fields.add(new Field({ name: "created", type: "autodate", onCreate: true, onUpdate: false }));
      needsSaveSettle = true;
    }
    if (!settlementsCol.fields.getByName("updated")) {
      settlementsCol.fields.add(new Field({ name: "updated", type: "autodate", onCreate: true, onUpdate: true }));
      needsSaveSettle = true;
    }
    if (needsSaveSettle) {
      $app.save(settlementsCol);
    }
  } catch (_) {
    try {
      const sFields = [
        { name: "code", type: "text", required: true },
        { name: "seller_id", type: "relation", required: true, collectionId: tpCol.id, cascadeDelete: false },
        { name: "seller_type", type: "select", required: true, values: ["EMPLEADO", "INDEPENDIENTE"] },
        { name: "period_from", type: "text", required: true },
        { name: "period_to", type: "text", required: true },
        { name: "gross_commission", type: "number", required: false, min: 0 },
        { name: "retefuente_rate", type: "number", required: false, min: 0 },
        { name: "retefuente_amount", type: "number", required: false, min: 0 },
        { name: "net_payable", type: "number", required: false, min: 0 },
        { name: "status", type: "select", required: true, values: ["draft", "approved", "accounted", "paid", "voided"] },
        { name: "payroll_novelty_id", type: "text", required: false },
        { name: "notes", type: "text", required: false }
      ];
      if (txCol) {
        sFields.push({ name: "transaction_id", type: "relation", required: false, collectionId: txCol.id, cascadeDelete: false });
      }
      if (usersCol) {
        sFields.push({ name: "created_by", type: "relation", required: false, collectionId: usersCol.id, cascadeDelete: false });
      }
      settlementsCol = new Collection({
        name: "commission_settlements",
        type: "base",
        listRule: authRule,
        viewRule: authRule,
        createRule: adminRule,
        updateRule: adminRule,
        deleteRule: adminRule,
        fields: sFields
      });
      $app.save(settlementsCol);
      console.log("[GRAVY-COMISIONES] Colección commission_settlements creada con éxito.");
    } catch (err) {
      console.error("[GRAVY-COMISIONES] Error al crear commission_settlements:", err);
    }
  }

  // 6. Crear colección commission_settlement_items si no existe
  try {
    $app.findCollectionByNameOrId("commission_settlement_items");
  } catch (_) {
    if (settlementsCol && invoicesCol) {
      try {
        const itemsCol = new Collection({
          name: "commission_settlement_items",
          type: "base",
          listRule: authRule,
          viewRule: authRule,
          createRule: adminRule,
          updateRule: adminRule,
          deleteRule: adminRule,
          fields: [
            { name: "settlement_id", type: "relation", required: true, collectionId: settlementsCol.id, cascadeDelete: true },
            { name: "invoice_id", type: "relation", required: true, collectionId: invoicesCol.id, cascadeDelete: false },
            { name: "invoice_number", type: "text", required: false },
            { name: "receipt_tx_id", type: "text", required: false },
            { name: "receipt_number", type: "text", required: false },
            { name: "receipt_date", type: "text", required: false },
            { name: "base_amount", type: "number", required: false },
            { name: "collected_amount", type: "number", required: false },
            { name: "days_elapsed", type: "number", required: false },
            { name: "applied_rate", type: "number", required: false },
            { name: "commission_amount", type: "number", required: false },
            { name: "item_hash", type: "text", required: true }
          ]
        });
        $app.save(itemsCol);
        console.log("[GRAVY-COMISIONES] Colección commission_settlement_items creada con éxito.");
      } catch (err) {
        console.error("[GRAVY-COMISIONES] Error al crear commission_settlement_items:", err);
      }
    }
  }

  // 7. Índices de rendimiento para consultas de comisiones y cartera
  try {
    $app.db().newQuery("CREATE INDEX IF NOT EXISTS idx_invoices_seller_date_status ON invoices(seller_id, date, status)").execute();
    $app.db().newQuery("CREATE INDEX IF NOT EXISTS idx_tx_lines_cross_ref ON tx_lines(cross_doc_ref)").execute();
    $app.db().newQuery("CREATE INDEX IF NOT EXISTS idx_comm_items_hash ON commission_settlement_items(item_hash)").execute();
  } catch (err) {
    console.warn("[GRAVY-COMISIONES] Aviso al crear índices:", err);
  }
});
