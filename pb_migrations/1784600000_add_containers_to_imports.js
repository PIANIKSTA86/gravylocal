/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("imports");
  if (!collection) return null;

  let changed = false;
  const cdField = collection.fields.getByName("containers_detail");
  if (!cdField) {
    // Eliminar columna huérfana si fue creada previamente por ALTER TABLE manual sin registro en _collections
    try { app.db().newQuery("ALTER TABLE imports DROP COLUMN containers_detail").execute(); } catch (_) {}
    collection.fields.addAt(collection.fields.length, new Field({
      "id":          "json1784600001",
      "name":        "containers_detail",
      "type":        "json",
      "system":      false,
      "required":    false,
      "hidden":      false,
      "presentable": false,
      "protected":   false,
      "maxSize":     2000000
    }));
    changed = true;
  } else if (!cdField.maxSize || cdField.maxSize <= 0) {
    cdField.maxSize = 2000000;
    changed = true;
  }

  if (!collection.fields.getByName("containers_total")) {
    try { app.db().newQuery("ALTER TABLE imports DROP COLUMN containers_total").execute(); } catch (_) {}
    collection.fields.addAt(collection.fields.length, new Field({
      "id":          "num1784600002",
      "name":        "containers_total",
      "type":        "number",
      "system":      false,
      "required":    false,
      "hidden":      false,
      "presentable": false,
      "protected":   false,
      "min":         0,
      "max":         null,
      "onlyInt":     false
    }));
    changed = true;
  }

  if (changed) {
    return app.save(collection);
  }
  return null;
}, (app) => {
  const collection = app.findCollectionByNameOrId("imports");
  try {
    if (collection) {
      collection.fields.removeById("json1784600001");
      collection.fields.removeById("num1784600002");
      return app.save(collection);
    }
  } catch (e) {
    return null;
  }
});
