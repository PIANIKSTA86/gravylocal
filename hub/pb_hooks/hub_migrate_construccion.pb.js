onBootstrap((e) => {
  e.next();
  try {
    const col = $app.findCollectionByNameOrId("licenses");
    const field = col.fields.getByName("module_key");
    if (field && Array.isArray(field.values)) {
      if (!field.values.includes("construccion")) {
        field.values.push("construccion");
        $app.save(col);
        console.log("[GRAVY HUB] Campo module_key de licenses extendido con 'construccion'.");
      }
    }
  } catch (err) {
    console.log("[GRAVY HUB] Aviso migrando construccion en licenses: " + err);
  }
});
