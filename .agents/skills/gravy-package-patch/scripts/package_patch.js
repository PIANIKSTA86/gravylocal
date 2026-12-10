/**
 * GRAVY — package_patch.js
 * Empaqueta archivos específicos o modificados (vía git) en un .zip
 * respetando exactamente la jerarquía de carpetas desde la raíz de Gravy.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..', '..', '..', '..');
const AdmZip = require(path.join(ROOT_DIR, 'hub', 'node_modules', 'adm-zip'));

const EXCLUDED_PREFIXES = [
  '.git/',
  '.agents/',
  'node_modules/',
  'hub/node_modules/',
  'pb_data/',
  'respaldos/',
  'patches/',
  'scratch/',
  'logs/',
  'temp_pdfs/',
  'temp_zips/'
];

function isExcluded(relPath) {
  const norm = relPath.replace(/\\/g, '/').replace(/^\.\//, '');
  if (norm.endsWith('.zip') || norm.endsWith('.log')) return true;
  return EXCLUDED_PREFIXES.some(prefix => norm === prefix.slice(0, -1) || norm.startsWith(prefix));
}

function getGitChangedFiles() {
  const out = execSync('git status --porcelain', { cwd: ROOT_DIR, encoding: 'utf8' });
  const files = [];
  for (const line of out.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const status = line.slice(0, 2);
    if (status.includes('D')) continue; // Omitir archivos eliminados
    let filePart = line.slice(3).trim();
    if (filePart.includes(' -> ')) {
      filePart = filePart.split(' -> ').pop().trim();
    }
    filePart = filePart.replace(/^"|"$/g, '');
    if (!isExcluded(filePart)) {
      files.push(filePart);
    }
  }
  return files;
}

function normalizeToRelative(inputPath) {
  const abs = path.isAbsolute(inputPath)
    ? path.resolve(inputPath)
    : path.resolve(ROOT_DIR, inputPath);

  const rel = path.relative(ROOT_DIR, abs).replace(/\\/g, '/');
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error(`El archivo está fuera del proyecto Gravy: ${inputPath}`);
  }
  return rel;
}

function formatTimestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

async function main() {
  const args = process.argv.slice(2);
  let useGit = false;
  let outPath = null;
  const rawTargets = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--git') {
      useGit = true;
    } else if (arg === '--out' && args[i + 1]) {
      outPath = args[++i];
    } else {
      rawTargets.push(arg);
    }
  }

  let files = useGit ? getGitChangedFiles() : rawTargets.map(normalizeToRelative);
  files = Array.from(new Set(files)).filter(rel => {
    const full = path.join(ROOT_DIR, rel);
    return fs.existsSync(full) && fs.statSync(full).isFile();
  });

  if (files.length === 0) {
    console.error('No se encontraron archivos válidos para empaquetar.');
    process.exit(1);
  }

  const finalOut = outPath
    ? (path.isAbsolute(outPath) ? outPath : path.join(ROOT_DIR, outPath))
    : path.join(ROOT_DIR, 'patches', `gravy_patch_${formatTimestamp()}.zip`);

  fs.mkdirSync(path.dirname(finalOut), { recursive: true });

  const zip = new AdmZip();
  for (const rel of files) {
    const posixRel = rel.replace(/\\/g, '/');
    const dirInZip = path.posix.dirname(posixRel);
    const zipFolder = dirInZip === '.' ? '' : dirInZip;
    zip.addLocalFile(path.join(ROOT_DIR, rel), zipFolder);
  }
  zip.writeZip(finalOut);

  console.log(JSON.stringify({
    success: true,
    zipPath: finalOut,
    filesIncluded: files
  }, null, 2));
}

main().catch(err => {
  console.error('Error empaquetando parche:', err.message);
  process.exit(1);
});
