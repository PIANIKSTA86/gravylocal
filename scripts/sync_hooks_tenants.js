/**
 * GRAVY v2.0 — Sincronizador de pb_hooks hacia sub-empresas (empresas/empresa_*)
 * Propaga todos los hooks de pb_hooks/ hacia cada tenant preservando los scripts locales zz_*.pb.js.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const srcHooksDir = path.join(ROOT, 'pb_hooks');
const empresasDir = path.join(ROOT, 'empresas');

if (!fs.existsSync(srcHooksDir) || !fs.existsSync(empresasDir)) {
  console.log('[SYNC-HOOKS] Directorios pb_hooks o empresas no encontrados.');
  process.exit(0);
}

const sourceEntries = fs.readdirSync(srcHooksDir, { withFileTypes: true });
const tenantDirs = fs.readdirSync(empresasDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^empresa_\d+$/.test(d.name));

let updatedTenants = 0;
for (const td of tenantDirs) {
  const destHooksDir = path.join(empresasDir, td.name, 'pb_hooks');
  fs.mkdirSync(destHooksDir, { recursive: true });
  for (const entry of sourceEntries) {
    if (entry.name.startsWith('zz_')) continue;
    const srcPath = path.join(srcHooksDir, entry.name);
    const destPath = path.join(destHooksDir, entry.name);
    if (entry.isDirectory()) {
      fs.cpSync(srcPath, destPath, { recursive: true });
    } else if (entry.isFile() && /\.(pb\.js|js)$/i.test(entry.name)) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
  updatedTenants++;
  console.log(`[SYNC-HOOKS] Hooks actualizados en ${td.name}`);
}
console.log(`[SYNC-HOOKS] Total sub-empresas sincronizadas: ${updatedTenants}`);
