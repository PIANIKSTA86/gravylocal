/**
 * GRAVY v2.0 — drive-uploader.js
 * Módulo sin dependencias externas para cifrado en streaming (AES-256-GCM)
 * y subida resiliente por chunks (Resumable Upload) a Google Drive API v3.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
const crypto = require('crypto');

const CONFIG_PATH = path.join(__dirname, 'drive-backup-config.json');
const CHUNK_SIZE = 8 * 1024 * 1024; // 8 MB por chunk (múltiplo de 256 KB exigido por Google Drive)
const ENC_MAGIC = Buffer.from('GRAVYENC1'); // 9 bytes

let cachedToken = null;
let cachedTokenExpiry = 0;

/**
 * Carga la configuración de Google Drive desde variables de entorno o drive-backup-config.json.
 */
function loadConfig() {
  let fileCfg = {};
  if (fs.existsSync(CONFIG_PATH)) {
    try {
      fileCfg = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    } catch (err) {
      console.warn('[DRIVE] Error leyendo drive-backup-config.json:', err.message);
    }
  }

  const rawServerId = process.env.GRAVY_SERVER_ID || fileCfg.serverId || os.hostname() || 'gravy-server';
  const serverId = String(rawServerId).replace(/[^a-zA-Z0-9._-]/g, '_');

  return {
    enabled: process.env.GRAVY_DRIVE_ENABLED !== undefined
      ? process.env.GRAVY_DRIVE_ENABLED === 'true'
      : Boolean(fileCfg.enabled),
    clientId: process.env.GRAVY_DRIVE_CLIENT_ID || fileCfg.clientId || '',
    clientSecret: process.env.GRAVY_DRIVE_CLIENT_SECRET || fileCfg.clientSecret || '',
    refreshToken: process.env.GRAVY_DRIVE_REFRESH_TOKEN || fileCfg.refreshToken || '',
    rootFolderId: process.env.GRAVY_DRIVE_ROOT_FOLDER_ID || fileCfg.rootFolderId || 'root',
    rootFolderName: process.env.GRAVY_DRIVE_ROOT_FOLDER_NAME || fileCfg.rootFolderName || 'Gravy_Backups_Central',
    serverId,
    encryptionKey: process.env.GRAVY_BACKUP_ENCRYPTION_KEY || fileCfg.encryptionKey || '',
    driveRetentionDays: Number(process.env.GRAVY_DRIVE_RETENTION_DAYS || fileCfg.driveRetentionDays || 30),
    keepMonthlyBackups: fileCfg.keepMonthlyBackups !== false,
    cooldownMinutes: Number(process.env.GRAVY_BACKUP_COOLDOWN_MINUTES || fileCfg.cooldownMinutes || 5),
    targetHour: Number(process.env.GRAVY_BACKUP_HOUR ?? fileCfg.targetHour ?? 2)
  };
}

/**
 * Crea un archivo de configuración plantilla si no existe, sin sobrescribir uno existente.
 */
function ensureConfigTemplate() {
  if (fs.existsSync(CONFIG_PATH)) return;
  const template = {
    enabled: false,
    serverId: os.hostname().replace(/[^a-zA-Z0-9._-]/g, '_'),
    clientId: '',
    clientSecret: '',
    refreshToken: '',
    rootFolderId: 'root',
    rootFolderName: 'Gravy_Backups_Central',
    encryptionKey: '',
    cooldownMinutes: 5,
    targetHour: 2,
    driveRetentionDays: 30,
    keepMonthlyBackups: true
  };
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(template, null, 2), 'utf8');
  } catch (err) {
    console.warn('[DRIVE] No se pudo crear plantilla drive-backup-config.json:', err.message);
  }
}

function httpsRequest(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      const chunks = [];
      res.on('data', (d) => chunks.push(d));
      res.on('end', () => {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve({ status: res.statusCode, headers: res.headers, body: raw });
      });
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

/**
 * Obtiene un Access Token fresco usando OAuth2 Refresh Token.
 */
async function getAccessToken(cfg) {
  if (cachedToken && Date.now() < cachedTokenExpiry - 60000) {
    return cachedToken;
  }
  if (!cfg.clientId || !cfg.clientSecret || !cfg.refreshToken) {
    throw new Error('Faltan credenciales OAuth2 (clientId, clientSecret o refreshToken) en drive-backup-config.json');
  }

  const postData = new URLSearchParams({
    client_id: cfg.clientId,
    client_secret: cfg.clientSecret,
    refresh_token: cfg.refreshToken,
    grant_type: 'refresh_token'
  }).toString();

  const res = await httpsRequest({
    hostname: 'oauth2.googleapis.com',
    path: '/token',
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(postData)
    }
  }, postData);

  const data = JSON.parse(res.body || '{}');
  if (res.status !== 200 || !data.access_token) {
    throw new Error(`Error renovando token OAuth2 (${res.status}): ${data.error_description || data.error || res.body}`);
  }

  cachedToken = data.access_token;
  cachedTokenExpiry = Date.now() + (data.expires_in || 3600) * 1000;
  return cachedToken;
}

/**
 * Busca una carpeta por nombre dentro de parentId; si no existe, la crea.
 */
async function ensureFolder(accessToken, folderName, parentId = 'root') {
  const safeName = String(folderName).replace(/'/g, "\\'");
  const q = `mimeType='application/vnd.google-apps.folder' and name='${safeName}' and '${parentId}' in parents and trashed=false`;
  const searchPath = `/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=1`;

  const searchRes = await httpsRequest({
    hostname: 'www.googleapis.com',
    path: searchPath,
    method: 'GET',
    headers: { Authorization: `Bearer ${accessToken}` }
  });

  if (searchRes.status !== 200) {
    throw new Error(`Error buscando carpeta '${folderName}' (${searchRes.status}): ${searchRes.body}`);
  }

  const parsed = JSON.parse(searchRes.body || '{}');
  if (parsed.files && parsed.files.length > 0) {
    return parsed.files[0].id;
  }

  const meta = JSON.stringify({
    name: folderName,
    mimeType: 'application/vnd.google-apps.folder',
    parents: [parentId]
  });

  const createRes = await httpsRequest({
    hostname: 'www.googleapis.com',
    path: '/drive/v3/files?fields=id',
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(meta)
    }
  }, meta);

  if (createRes.status !== 200 && createRes.status !== 201) {
    throw new Error(`Error creando carpeta '${folderName}' (${createRes.status}): ${createRes.body}`);
  }
  return JSON.parse(createRes.body).id;
}

/**
 * Sube un archivo grande en streaming por chunks (8 MB) usando Resumable Upload API.
 */
async function uploadFileResumable(accessToken, localFilePath, remoteFileName, parentFolderId, mimeType = 'application/octet-stream') {
  const totalSize = fs.statSync(localFilePath).size;
  const initMeta = JSON.stringify({
    name: remoteFileName,
    parents: [parentFolderId]
  });

  const initRes = await httpsRequest({
    hostname: 'www.googleapis.com',
    path: '/upload/drive/v3/files?uploadType=resumable&fields=id,name,size',
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'Content-Length': Buffer.byteLength(initMeta),
      'X-Upload-Content-Type': mimeType,
      'X-Upload-Content-Length': String(totalSize)
    }
  }, initMeta);

  if (initRes.status !== 200 || !initRes.headers.location) {
    throw new Error(`Error iniciando Resumable Upload (${initRes.status}): ${initRes.body}`);
  }

  const uploadUrl = new URL(initRes.headers.location);
  const fd = fs.openSync(localFilePath, 'r');
  let offset = 0;

  try {
    while (offset < totalSize) {
      const length = Math.min(CHUNK_SIZE, totalSize - offset);
      const buffer = Buffer.allocUnsafe(length);
      fs.readSync(fd, buffer, 0, length, offset);

      const endByte = offset + length - 1;
      let attempts = 0;
      let chunkDone = false;

      while (!chunkDone && attempts < 3) {
        attempts++;
        const chunkRes = await httpsRequest({
          hostname: uploadUrl.hostname,
          path: uploadUrl.pathname + uploadUrl.search,
          method: 'PUT',
          headers: {
            'Content-Length': String(length),
            'Content-Range': `bytes ${offset}-${endByte}/${totalSize}`
          }
        }, buffer);

        if (chunkRes.status === 308 || chunkRes.status === 200 || chunkRes.status === 201) {
          chunkDone = true;
          if (chunkRes.status === 200 || chunkRes.status === 201) {
            return JSON.parse(chunkRes.body || '{}');
          }
        } else if (chunkRes.status >= 500 && attempts < 3) {
          await new Promise(r => setTimeout(r, 2000 * attempts));
        } else {
          throw new Error(`Error subiendo chunk ${offset}-${endByte} (${chunkRes.status}): ${chunkRes.body}`);
        }
      }

      offset += length;
    }
  } finally {
    fs.closeSync(fd);
  }

  throw new Error('La subida resumable finalizó sin confirmación HTTP 200/201.');
}

/**
 * Cifra un archivo en streaming con AES-256-GCM (consumo mínimo de RAM).
 * Formato: [GRAVYENC1 (9B)] [salt (16B)] [iv (12B)] [ciphertext...] [authTag (16B)]
 */
function encryptFileStream(inputPath, outputPath, secretKey) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16);
    const iv = crypto.randomBytes(12);
    const key = crypto.scryptSync(String(secretKey), salt, 32);
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

    const input = fs.createReadStream(inputPath);
    const output = fs.createWriteStream(outputPath);

    output.write(ENC_MAGIC);
    output.write(salt);
    output.write(iv);

    input.on('error', reject);
    cipher.on('error', reject);
    output.on('error', reject);

    input.pipe(cipher);
    cipher.on('data', (chunk) => {
      if (!output.write(chunk)) {
        cipher.pause();
        output.once('drain', () => cipher.resume());
      }
    });
    cipher.on('end', () => {
      output.write(cipher.getAuthTag());
      output.end();
    });
    output.on('finish', () => resolve(outputPath));
  });
}

/**
 * Aplica retención en Google Drive eliminando respaldos antiguos de una carpeta de instancia.
 * Conserva respaldos del día 01 de cada mes si keepMonthlyBackups está activo.
 */
async function applyDriveRetention(accessToken, folderId, retentionDays, keepMonthlyBackups = true) {
  if (!retentionDays || retentionDays <= 0) return 0;

  const q = `'${folderId}' in parents and name contains 'backup_' and trashed=false`;
  const listRes = await httpsRequest({
    hostname: 'www.googleapis.com',
    path: `/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,createdTime)&pageSize=200`,
    method: 'GET',
    headers: { Authorization: `Bearer ${accessToken}` }
  });

  if (listRes.status !== 200) return 0;

  const files = (JSON.parse(listRes.body || '{}').files) || [];
  const limitMs = retentionDays * 24 * 60 * 60 * 1000;
  const now = Date.now();
  let deleted = 0;

  for (const f of files) {
    const createdMs = new Date(f.createdTime).getTime();
    if (!createdMs || now - createdMs <= limitMs) continue;

    // Proteger respaldo del día 01 del mes (cierre mensual contable)
    if (keepMonthlyBackups && /_\d{4}-\d{2}-01-/.test(f.name)) {
      continue;
    }

    const delRes = await httpsRequest({
      hostname: 'www.googleapis.com',
      path: `/drive/v3/files/${encodeURIComponent(f.id)}`,
      method: 'DELETE',
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (delRes.status === 200 || delRes.status === 204) {
      deleted++;
    }
  }
  return deleted;
}

/**
 * Cifra (si hay encryptionKey) y sube un respaldo .zip a Google Drive bajo:
 * <RootFolder> / <serverId> / <instanceName> / <archivo>
 */
async function uploadBackupToDrive(zipPath, instanceName) {
  const cfg = loadConfig();
  if (!cfg.enabled) {
    return { skipped: true, reason: 'Drive backup deshabilitado en drive-backup-config.json' };
  }

  let fileToUpload = zipPath;
  let remoteName = path.basename(zipPath);
  let tempEncPath = null;

  try {
    if (cfg.encryptionKey) {
      tempEncPath = `${zipPath}.enc`;
      await encryptFileStream(zipPath, tempEncPath, cfg.encryptionKey);
      fileToUpload = tempEncPath;
      remoteName = `${remoteName}.enc`;
    }

    const accessToken = await getAccessToken(cfg);
    const rootId = cfg.rootFolderId && cfg.rootFolderId !== 'root'
      ? cfg.rootFolderId
      : await ensureFolder(accessToken, cfg.rootFolderName, 'root');
    const serverFolderId = await ensureFolder(accessToken, cfg.serverId, rootId);
    const instanceFolderId = await ensureFolder(accessToken, instanceName, serverFolderId);

    const uploaded = await uploadFileResumable(accessToken, fileToUpload, remoteName, instanceFolderId);
    const deletedOld = await applyDriveRetention(
      accessToken,
      instanceFolderId,
      cfg.driveRetentionDays,
      cfg.keepMonthlyBackups
    );

    console.log(`[DRIVE SUCCESS] ${remoteName} subido a Drive (id: ${uploaded.id}). Antiguos depurados: ${deletedOld}`);
    return { skipped: false, fileId: uploaded.id, remoteName, encrypted: Boolean(cfg.encryptionKey), deletedOld };
  } finally {
    if (tempEncPath && fs.existsSync(tempEncPath)) {
      try { fs.unlinkSync(tempEncPath); } catch (_) {}
    }
  }
}

module.exports = {
  CONFIG_PATH,
  loadConfig,
  ensureConfigTemplate,
  uploadBackupToDrive,
  encryptFileStream
};
