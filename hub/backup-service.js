/**
 * GRAVY v2.0 — backup-service.js
 * Módulo centralizado para el respaldo automático y desatendido de todas las instancias de PocketBase.
 * Utiliza SQL 'VACUUM INTO' para hot-backups consistentes, compresión en streaming (bajo uso de RAM),
 * pausa configurable entre instancias (5 min por defecto) y subida cifrada a Google Drive.
 */

const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const archiver = require('archiver');
const driveUploader = require('./drive-uploader');

// Rutas de directorios principales
const BASE_DIR = path.resolve(__dirname, '..');
const BACKUPS_DEST = path.join(BASE_DIR, 'respaldos');
const EMPRESAS_DIR = path.join(BASE_DIR, 'empresas');
const STATE_FILE = path.join(BACKUPS_DEST, 'backup_state.json');
const PENDING_UPLOADS_FILE = path.join(BACKUPS_DEST, 'pending_drive_uploads.json');
const DEFAULT_RETENTION_DAYS = 7;

// Asegurar que exista la carpeta de destino de respaldos
if (!fs.existsSync(BACKUPS_DEST)) {
  fs.mkdirSync(BACKUPS_DEST, { recursive: true });
}

driveUploader.ensureConfigTemplate();

let schedulerTimeout = null;
let catchupTimeout = null;
let isBackupRunning = false;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function readJsonFile(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch (_) {}
  return fallback;
}

function writeJsonFile(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.warn(`[BACKUP] No se pudo guardar ${path.basename(filePath)}:`, err.message);
  }
}

function enqueuePendingUpload(zipPath, instanceName) {
  const queue = readJsonFile(PENDING_UPLOADS_FILE, []);
  if (!queue.some(item => item.zipPath === zipPath)) {
    queue.push({ zipPath, instanceName, queuedAt: new Date().toISOString() });
    writeJsonFile(PENDING_UPLOADS_FILE, queue);
  }
}

async function processPendingUploads() {
  const queue = readJsonFile(PENDING_UPLOADS_FILE, []);
  if (!queue.length) return;

  const remaining = [];
  for (const item of queue) {
    if (!fs.existsSync(item.zipPath)) continue;
    try {
      const res = await driveUploader.uploadBackupToDrive(item.zipPath, item.instanceName);
      if (res && res.skipped) {
        remaining.push(item);
      }
    } catch (err) {
      console.warn(`[DRIVE RETRY] Falló reintento para ${path.basename(item.zipPath)}: ${err.message}`);
      remaining.push(item);
    }
  }
  writeJsonFile(PENDING_UPLOADS_FILE, remaining);
}

/**
 * Empaqueta archivos de BD y carpeta storage en streaming (evita picos de RAM en VPS).
 */
function createStreamingZip(zipPath, dbEntries, storageDir) {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 6 } });

    output.on('close', () => resolve(archive.pointer()));
    output.on('error', reject);
    archive.on('warning', (err) => {
      if (err.code !== 'ENOENT') console.warn('[BACKUP ZIP WARNING]', err.message);
    });
    archive.on('error', reject);

    archive.pipe(output);

    for (const entry of dbEntries) {
      archive.file(entry.tempPath, { name: entry.archiveName });
    }

    if (storageDir && fs.existsSync(storageDir)) {
      try {
        if (fs.readdirSync(storageDir).length > 0) {
          archive.directory(storageDir, 'storage');
        }
      } catch (storageErr) {
        console.warn(`[BACKUP WARNING] No se pudo leer storage (${storageDir}): ${storageErr.message}`);
      }
    }

    archive.finalize();
  });
}

/**
 * Realiza un hot backup de SQLite de forma segura y consistente sin bloquear lecturas/escrituras.
 * @param {string} sourceDbPath Ruta de la base de datos de origen
 * @param {string} destDbPath Ruta de la base de datos temporal de destino (no debe existir previamente)
 * @returns {Promise<boolean>} Retorna true si se respaldó correctamente
 */
function backupDatabase(sourceDbPath, destDbPath) {
  return new Promise((resolve, reject) => {
    // Si la base de datos de origen no existe, simplemente retornar false
    if (!fs.existsSync(sourceDbPath)) {
      return resolve(false);
    }

    // SQLite exige que el archivo destino de VACUUM INTO no exista previamente
    if (fs.existsSync(destDbPath)) {
      try {
        fs.unlinkSync(destDbPath);
      } catch (err) {
        return reject(new Error(`No se pudo limpiar el archivo temporal existente: ${err.message}`));
      }
    }

    // Abrir la base de datos en modo READONLY para evitar interferencias
    const db = new sqlite3.Database(sourceDbPath, sqlite3.OPEN_READONLY, (err) => {
      if (err) return reject(err);
    });

    // Formatear la ruta de destino usando barras diagonales (/) para SQLite en Windows
    const safeDestPath = destDbPath.replace(/\\/g, '/');
    const sql = `VACUUM INTO '${safeDestPath.replace(/'/g, "''")}'`;

    db.run(sql, function(err) {
      db.close();
      if (err) {
        return reject(err);
      }
      resolve(true);
    });
  });
}

/**
 * Respalda y empaqueta una instancia de PocketBase (Base de datos SQLite + carpeta storage)
 * @param {string} instanceName Nombre descriptivo de la instancia
 * @param {string} pbDataPath Ruta de la carpeta pb_data de la instancia
 * @returns {Promise<string|null>} Retorna la ruta del archivo zip generado o null si falla
 */
async function backupInstance(instanceName, pbDataPath) {
  if (!fs.existsSync(pbDataPath)) {
    console.warn(`[BACKUP WARNING] No se encontró el directorio de datos para ${instanceName}: ${pbDataPath}`);
    return null;
  }

  const timestamp = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 19);
  const zipFilename = `backup_${instanceName}_${timestamp}.zip`;
  const zipPath = path.join(BACKUPS_DEST, zipFilename);
  
  // Archivos temporales para los hot-backups de bases de datos
  const dbFilesToBackup = ['data.db', 'auxiliary.db', 'logs.db'];
  const tempFiles = [];
  const dbEntries = [];

  try {
    // 1. Respaldar bases de datos consistentemente usando VACUUM INTO
    for (const dbName of dbFilesToBackup) {
      const sourceDb = path.join(pbDataPath, dbName);
      if (fs.existsSync(sourceDb)) {
        const tempDest = path.join(BACKUPS_DEST, `temp_${instanceName}_${dbName}`);
        const success = await backupDatabase(sourceDb, tempDest);
        if (success && fs.existsSync(tempDest)) {
          dbEntries.push({ tempPath: tempDest, archiveName: dbName });
          tempFiles.push(tempDest);
        }
      }
    }

    if (dbEntries.length === 0) {
      console.warn(`[BACKUP WARNING] No se encontraron bases de datos válidas para respaldar en ${instanceName}`);
      return null;
    }

    // 2. Empaquetar BD + storage en streaming (bajo uso de RAM)
    const storageDir = path.join(pbDataPath, 'storage');
    await createStreamingZip(zipPath, dbEntries, storageDir);

    console.log(`[BACKUP SUCCESS] Respaldo creado con éxito para ${instanceName}: ${zipFilename}`);
    return zipFilename;
  } catch (err) {
    console.error(`[BACKUP ERROR] Error al realizar el respaldo para la instancia ${instanceName}:`, err);
    throw err;
  } finally {
    // Limpieza de todos los archivos de bases de datos temporales
    for (const tempFile of tempFiles) {
      if (fs.existsSync(tempFile)) {
        try {
          fs.unlinkSync(tempFile);
        } catch (delErr) {
          console.warn(`[BACKUP WARNING] No se pudo eliminar el archivo temporal ${tempFile}: ${delErr.message}`);
        }
      }
    }
  }
}

/**
 * Descubre todas las instancias de PocketBase a respaldar en orden de prioridad.
 */
function discoverInstances() {
  const targets = [
    { name: 'hub', pbDataPath: path.join(BASE_DIR, 'hub', 'pb_data') },
    { name: 'demo', pbDataPath: path.join(BASE_DIR, 'pb_data') }
  ];

  if (fs.existsSync(EMPRESAS_DIR)) {
    try {
      const items = fs.readdirSync(EMPRESAS_DIR).sort();
      for (const item of items) {
        const itemPath = path.join(EMPRESAS_DIR, item);
        if (fs.statSync(itemPath).isDirectory() && /^empresa_\d+$/.test(item)) {
          targets.push({ name: item, pbDataPath: path.join(itemPath, 'pb_data') });
        }
      }
    } catch (scanErr) {
      console.error('[BACKUP ERROR] Error al escanear el directorio de empresas:', scanErr);
    }
  }

  return targets;
}

/**
 * Escanea el sistema y ejecuta respaldos para todas las instancias detectadas
 * dejando un intervalo configurable (5 min por defecto) entre cada una para cuidar la RAM.
 * @param {object} [options]
 * @param {boolean} [options.skipCooldown=false] Omite la espera de 5 min (ej. respaldo manual urgente)
 * @returns {Promise<Array<object>>} Resultados de las operaciones de respaldo
 */
async function runAllBackups(options = {}) {
  if (isBackupRunning) {
    console.warn('[BACKUP] Ya hay un proceso de respaldo en ejecución. Se omite invocación simultánea.');
    return [{ instance: 'system', success: false, error: 'Respaldo ya en curso' }];
  }

  isBackupRunning = true;
  const results = [];
  const cfg = driveUploader.loadConfig();
  const cooldownMs = options.skipCooldown ? 0 : Math.max(0, cfg.cooldownMinutes) * 60 * 1000;

  console.log(`[BACKUP] Iniciando proceso de respaldos desatendidos (pausa entre instancias: ${cooldownMs / 60000} min)...`);

  try {
    // Reintentar subidas pendientes de ejecuciones previas sin internet
    await processPendingUploads();

    const targets = discoverInstances();
    for (let i = 0; i < targets.length; i++) {
      const target = targets[i];
      try {
        const zipName = await backupInstance(target.name, target.pbDataPath);
        if (zipName) {
          const zipPath = path.join(BACKUPS_DEST, zipName);
          let driveResult = { skipped: true };

          if (cfg.enabled) {
            try {
              driveResult = await driveUploader.uploadBackupToDrive(zipPath, target.name);
            } catch (driveErr) {
              console.error(`[DRIVE ERROR] Falló subida de ${zipName} (${driveErr.message}). Se encola para reintento.`);
              enqueuePendingUpload(zipPath, target.name);
              driveResult = { skipped: false, error: driveErr.message, queuedForRetry: true };
            }
          }

          results.push({ instance: target.name, success: true, file: zipName, drive: driveResult });
        }
      } catch (err) {
        results.push({ instance: target.name, success: false, error: err.message });
      }

      // Esperar 5 minutos antes de la siguiente carpeta/empresa para liberar RAM y caché de disco
      if (cooldownMs > 0 && i < targets.length - 1) {
        console.log(`[BACKUP COOLDOWN] Esperando ${cooldownMs / 60000} minutos antes de respaldar ${targets[i + 1].name}...`);
        await sleep(cooldownMs);
      }
    }

    // Aplicar política de retención local
    try {
      const deletedCount = applyRetentionPolicy();
      console.log(`[BACKUP RETENTION] Limpieza completada. Se eliminaron ${deletedCount} respaldos antiguos.`);
    } catch (retentionErr) {
      console.error('[BACKUP ERROR] Falló la política de retención de respaldos:', retentionErr);
    }

    writeJsonFile(STATE_FILE, {
      lastSuccessAt: new Date().toISOString(),
      instancesProcessed: results.length
    });
  } finally {
    isBackupRunning = false;
  }

  console.log('[BACKUP] Proceso de respaldos finalizado.');
  return results;
}

/**
 * Elimina respaldos locales antiguos según los días de retención definidos
 * @param {number} retentionDays Cantidad de días a conservar (por defecto 7)
 * @returns {number} Cantidad de archivos eliminados
 */
function applyRetentionPolicy(retentionDays = DEFAULT_RETENTION_DAYS) {
  if (!fs.existsSync(BACKUPS_DEST)) return 0;

  const files = fs.readdirSync(BACKUPS_DEST);
  const now = Date.now();
  const limitMs = retentionDays * 24 * 60 * 60 * 1000;
  let deletedCount = 0;

  for (const file of files) {
    if (file.startsWith('backup_') && file.endsWith('.zip')) {
      const filePath = path.join(BACKUPS_DEST, file);
      try {
        const stats = fs.statSync(filePath);
        const ageMs = now - stats.mtimeMs;
        if (ageMs > limitMs) {
          fs.unlinkSync(filePath);
          console.log(`[BACKUP RETENTION] Eliminado respaldo obsoleto: ${file}`);
          deletedCount++;
        }
      } catch (err) {
        console.warn(`[BACKUP RETENTION WARNING] No se pudo procesar archivo ${file} para retención:`, err.message);
      }
    }
  }

  return deletedCount;
}

/**
 * Configura la ejecución automática periódica (diaria) y catch-up para PCs locales
 * que permanecen apagadas durante la madrugada.
 * @param {number} targetHour Hora de ejecución (formato 0-23, por defecto 2 = 2:00 AM)
 */
function setupScheduler(targetHour = 2) {
  if (schedulerTimeout) {
    clearTimeout(schedulerTimeout);
  }
  if (catchupTimeout) {
    clearTimeout(catchupTimeout);
    catchupTimeout = null;
  }

  const cfg = driveUploader.loadConfig();
  const effectiveHour = Number.isFinite(cfg.targetHour) ? cfg.targetHour : targetHour;

  // Catch-up para PCs locales: si han pasado >24h desde el último respaldo exitoso,
  // ejecutar 10 minutos después de encender el equipo (y reintentar subidas pendientes).
  const state = readJsonFile(STATE_FILE, {});
  const lastMs = state.lastSuccessAt ? new Date(state.lastSuccessAt).getTime() : 0;
  const hoursSinceLast = lastMs ? (Date.now() - lastMs) / (1000 * 60 * 60) : Infinity;

  if (hoursSinceLast >= 24) {
    console.log('[BACKUP CATCH-UP] Último respaldo >24h (o inexistente). Programando respaldo de recuperación en 10 minutos...');
    catchupTimeout = setTimeout(() => {
      runAllBackups().catch(err => {
        console.error('[BACKUP CATCH-UP ERROR]', err);
      });
    }, 10 * 60 * 1000);
  } else {
    // Si hay subidas pendientes por falta de internet previo, reintentar a los 2 minutos
    const pending = readJsonFile(PENDING_UPLOADS_FILE, []);
    if (pending.length > 0 && cfg.enabled) {
      setTimeout(() => {
        processPendingUploads().catch(() => {});
      }, 2 * 60 * 1000);
    }
  }

  const now = new Date();
  const nextRun = new Date();
  nextRun.setHours(effectiveHour, 0, 0, 0);

  // Si ya pasó la hora hoy, programar para mañana
  if (now.getTime() >= nextRun.getTime()) {
    nextRun.setDate(nextRun.getDate() + 1);
  }

  const delayMs = nextRun.getTime() - now.getTime();
  const delayMinutes = Math.round(delayMs / 1000 / 60);
  
  console.log(`[BACKUP SCHEDULER] Programado el próximo respaldo automático diario para: ${nextRun.toLocaleString()} (en ${delayMinutes} minutos).`);

  schedulerTimeout = setTimeout(async () => {
    try {
      await runAllBackups();
    } catch (err) {
      console.error('[BACKUP SCHEDULER ERROR] Error ejecutando el respaldo programado:', err);
    }
    // Reprogramar para el día siguiente
    setupScheduler(effectiveHour);
  }, delayMs);
}

/**
 * Registra los endpoints REST de administración de respaldos en Express
 * @param {object} app Instancia del servidor Express
 */
function registerRoutes(app) {
  // POST /api/orchestrate/backup -> Disparar respaldo de todos los inquilinos bajo demanda
  app.post('/api/orchestrate/backup', async (req, res) => {
    try {
      const skipCooldown = req.query.skipCooldown === '1' || Boolean(req.body && req.body.skipCooldown);
      const results = await runAllBackups({ skipCooldown });
      res.json({
        success: true,
        message: 'Proceso de respaldos finalizado.',
        backups: results
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: 'Ocurrió un error al procesar los respaldos: ' + err.message
      });
    }
  });

  // GET /api/orchestrate/backup/drive-status -> Estado de sincronización con Google Drive
  app.get('/api/orchestrate/backup/drive-status', (req, res) => {
    const cfg = driveUploader.loadConfig();
    const state = readJsonFile(STATE_FILE, {});
    const pending = readJsonFile(PENDING_UPLOADS_FILE, []);
    res.json({
      success: true,
      driveEnabled: cfg.enabled,
      serverId: cfg.serverId,
      rootFolderName: cfg.rootFolderName,
      encrypted: Boolean(cfg.encryptionKey),
      cooldownMinutes: cfg.cooldownMinutes,
      targetHour: cfg.targetHour,
      driveRetentionDays: cfg.driveRetentionDays,
      isBackupRunning,
      lastSuccessAt: state.lastSuccessAt || null,
      pendingUploadsCount: pending.length
    });
  });

  // GET /api/orchestrate/backups -> Listar todos los respaldos generados
  app.get('/api/orchestrate/backups', (req, res) => {
    try {
      if (!fs.existsSync(BACKUPS_DEST)) {
        return res.json({ success: true, backups: [] });
      }

      const files = fs.readdirSync(BACKUPS_DEST);
      const backups = files
        .filter(file => file.startsWith('backup_') && file.endsWith('.zip'))
        .map(file => {
          const filePath = path.join(BACKUPS_DEST, file);
          const stats = fs.statSync(filePath);
          
          // Nombre de la instancia y fecha a partir del nombre del archivo
          const parts = file.replace('.zip', '').split('_');
          let instanceName = 'unknown';
          
          if (parts.length >= 3) {
            instanceName = parts.slice(1, parts.length - 1).join('_');
          } else if (parts.length === 2) {
            instanceName = parts[1];
          }

          return {
            filename: file,
            instance: instanceName,
            sizeBytes: stats.size,
            sizeMb: (stats.size / (1024 * 1024)).toFixed(2) + ' MB',
            createdAt: stats.birthtime || stats.mtime,
          };
        })
        .sort((a, b) => b.createdAt - a.createdAt); // Más reciente primero

      res.json({ success: true, backups });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // DELETE /api/orchestrate/backups/:filename -> Eliminar un respaldo específico
  app.delete('/api/orchestrate/backups/:filename', (req, res) => {
    try {
      const filename = req.params.filename;

      // Sanitizar el nombre del archivo para prevenir ataques de Path Traversal
      if (
        filename.includes('/') || 
        filename.includes('\\') || 
        !filename.startsWith('backup_') || 
        !filename.endsWith('.zip')
      ) {
        return res.status(400).json({ success: false, message: 'Nombre de archivo de respaldo inválido.' });
      }

      const filePath = path.join(BACKUPS_DEST, filename);
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ success: false, message: 'El archivo de respaldo especificado no existe.' });
      }

      fs.unlinkSync(filePath);
      console.log(`[BACKUP API] Archivo de respaldo eliminado por solicitud: ${filename}`);
      res.json({ success: true, message: `El respaldo ${filename} fue eliminado exitosamente.` });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  });
}

module.exports = {
  runAllBackups,
  applyRetentionPolicy,
  setupScheduler,
  registerRoutes
};
