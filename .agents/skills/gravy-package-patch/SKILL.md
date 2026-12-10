---
name: gravy-package-patch
description: >-
  Empaqueta los archivos modificados o nuevos de Gravy en un archivo .zip
  respetando exactamente la estructura y jerarquía de carpetas del proyecto
  (por ejemplo hub/drive-uploader.js, pb_hooks/..., frontend/...).
  Úsalo cuando el usuario pida empaquetar cambios, generar un parche .zip de
  actualización o después de finalizar modificaciones en el proyecto.
---

# Empaquetador de Parches de Gravy (`gravy-package-patch`)

Este skill permite generar un archivo `.zip` listo para desplegar en servidores o PCs de clientes, incluyendo **únicamente** los archivos modificados o indicados, manteniendo su ruta relativa exacta desde la raíz de Gravy.

## Cuándo usarlo

- Cuando el usuario pida *"empaquetar los cambios"*, *"generar el zip de actualización"* o *"preparar parche"*.
- Después de completar una modificación de código si el usuario solicita el paquete de entrega.

## Cómo ejecutarlo

Usa el script ubicado en `.agents/skills/gravy-package-patch/scripts/package_patch.js`:

### Opción 1: Empaquetar archivos específicos (Recomendado tras una tarea puntual)
Pasa las rutas relativas (o absolutas dentro del repo) de los archivos modificados/creados:

```powershell
node .agents/skills/gravy-package-patch/scripts/package_patch.js hub/drive-uploader.js hub/backup-service.js
```

### Opción 2: Detectar automáticamente cambios recientes con Git
Para empaquetar todos los archivos modificados/nuevos en el árbol de trabajo actual (excluyendo `pb_data`, `node_modules`, `scratch`, `.agents`, `respaldos`, `patches`, `*.zip`):

```powershell
node .agents/skills/gravy-package-patch/scripts/package_patch.js --git
```

### Opción 3: Especificar nombre o ruta de salida
```powershell
node .agents/skills/gravy-package-patch/scripts/package_patch.js --out patches/update_drive_backup.zip hub/drive-uploader.js
```

## Resultado
- Por defecto genera el `.zip` en `patches/gravy_patch_YYYYMMDD_HHMMSS.zip`.
- Dentro del `.zip` solo van las carpetas y archivos respetando la jerarquía exacta de Gravy (ej. `hub/drive-uploader.js`), sin archivos extra.
- Informa siempre al usuario la ruta clicable del `.zip` generado y la lista de archivos incluidos.
