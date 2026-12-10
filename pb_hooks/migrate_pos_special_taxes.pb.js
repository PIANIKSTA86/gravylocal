/// <reference path="../pb_data/types.d.ts" />

/**
 * GRAVY v2.0 — Migración: Impuestos Especiales DIAN en Productos y Líneas de Factura
 * Agrega inc_rate (Impoconsumo %), bag_tax_per_unit (Impuesto Nominal Bolsa $/und) y other_tax_rate (ICUI/IBUA %)
 * en `products` e `invoice_lines`.
 */
onBootstrap((e) => {
  e.next();

  const ensureNumberFields = (collectionName, fieldNames) => {
    try {
      const col = $app.findCollectionByNameOrId(collectionName);
      let changed = false;
      for (let i = 0; i < fieldNames.length; i++) {
        const fname = fieldNames[i];
        let exists = false;
        try {
          exists = !!col.fields.getByName(fname);
        } catch (_) {
          exists = String(col.fields || '').includes(fname);
        }
        if (!exists) {
          col.fields.add(new NumberField({ name: fname, required: false, min: 0 }));
          changed = true;
        }
      }
      if (changed) {
        $app.save(col);
        console.log('[GRAVY] Campos de impuestos especiales DIAN agregados a ' + collectionName + '.');
      }
    } catch (err) {
      console.log('[GRAVY] Aviso al migrar ' + collectionName + ' para impuestos especiales: ' + err);
    }
  };

  ensureNumberFields('products', ['inc_rate', 'bag_tax_per_unit', 'other_tax_rate']);
  ensureNumberFields('invoice_lines', [
    'inc_rate',
    'inc_amount',
    'bag_tax_per_unit',
    'bag_tax_amount',
    'other_tax_rate',
    'other_tax_amount'
  ]);
});
