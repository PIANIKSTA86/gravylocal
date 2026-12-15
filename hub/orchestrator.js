const express = require('express');
const { exec, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const forge = require('node-forge');
const AdmZip = require('adm-zip');
const https = require('https');
const http = require('http');
const PDFDocument = require('pdfkit');
const backupService = require('./backup-service');
const imapService = require('./imap-service');
const crypto = require('crypto');

/**
 * hashFtechPassword: Returns SHA-256 hex of the password.
 * If the password is ALREADY a 64-char hex string (pre-hashed), use it as-is.
 * This prevents double-hashing when the password was saved already hashed.
 */
function hashFtechPassword(ftechPassword) {
  const isAlreadyHashed = /^[0-9a-f]{64}$/i.test(String(ftechPassword || ''));
  if (isAlreadyHashed) return String(ftechPassword);
  return crypto.createHash('sha256').update(ftechPassword).digest('hex');
}

/**
 * writeDocumentLog: Appends details of a transaction to a log file dedicated to the document number.
 */
function writeDocumentLog(documentNumber, action, details) {
  try {
    const logDir = path.resolve(__dirname, '..', 'logs', 'dian');
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    const sanitized = String(documentNumber || 'unknown').replace(/[^a-zA-Z0-9_\-]/g, '_');
    const logFilePath = path.join(logDir, `${sanitized}_log.txt`);
    
    const timestamp = new Date().toISOString();
    let logContent = `\n==================================================\n`;
    logContent += `TIMESTAMP: ${timestamp}\n`;
    logContent += `ACTION: ${action}\n`;
    logContent += `==================================================\n`;
    
    for (const [key, val] of Object.entries(details)) {
      if (typeof val === 'object') {
        logContent += `${key}:\n${JSON.stringify(val, null, 2)}\n`;
      } else {
        logContent += `${key}: ${val}\n`;
      }
    }
    logContent += `\n`;
    
    fs.appendFileSync(logFilePath, logContent, 'utf8');
    console.log(`[GRAVY LOG] Log written to ${logFilePath}`);
  } catch (err) {
    console.error('[GRAVY LOG] Error writing document log:', err);
  }
}

/**
 * writeCrashLog: Persists fatal errors (uncaught exceptions / unhandled promise
 * rejections) to logs/dian/orchestrator_crash.log so we can diagnose crashes
 * that happen unattended on a server (no visible console).
 */
function writeCrashLog(kind, err) {
  try {
    const logDir = path.resolve(__dirname, '..', 'logs', 'dian');
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    const logFilePath = path.join(logDir, 'orchestrator_crash.log');
    const timestamp = new Date().toISOString();
    const message = err && err.stack ? err.stack : String(err);
    const entry = `\n==================================================\nTIMESTAMP: ${timestamp}\nKIND: ${kind}\n${message}\n`;
    fs.appendFileSync(logFilePath, entry, 'utf8');
  } catch (logErr) {
    console.error('[GRAVY ORCHESTRATOR] No se pudo escribir el log de crash:', logErr);
  }
  console.error(`[GRAVY ORCHESTRATOR] ${kind}:`, err);
}

// IMPORTANT: Without these handlers, ANY unhandled promise rejection or
// synchronous throw outside a try/catch (e.g. inside a callback, timer, or
// stream event) terminates the entire Node.js process by default on Node
// >=15. That takes down the whole orchestrator (port 8088) on a single
// failed SOAP/firma request, even though the same code may only log a
// warning on an older local Node install. Keep the process alive whenever
// it's safe to do so, and always leave a trace of what happened.
process.on('unhandledRejection', (reason) => {
  writeCrashLog('UNHANDLED_REJECTION', reason);
});

process.on('uncaughtException', (err) => {
  writeCrashLog('UNCAUGHT_EXCEPTION', err);
});

process.on('exit', (code) => {
  writeCrashLog('PROCESS_EXIT', new Error(`Process exited with code ${code}`));
});
process.on('SIGTERM', () => {
  writeCrashLog('SIGNAL_SIGTERM', new Error('Received SIGTERM'));
});
process.on('SIGINT', () => {
  writeCrashLog('SIGNAL_SIGINT', new Error('Received SIGINT'));
});

const app = express();
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Enable CORS for frontend requests
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

const BASE_DIR = path.resolve(__dirname, '..');
const EMPRESAS_DIR = path.join(BASE_DIR, 'empresas');
const PB_HOOKS_DIR = path.join(BASE_DIR, 'pb_hooks');
const PB_PUBLIC_DIR = path.join(BASE_DIR, 'pb_public');
const PB_MIGRATIONS_DIR = path.join(BASE_DIR, 'pb_migrations');

if (!fs.existsSync(EMPRESAS_DIR)) {
  fs.mkdirSync(EMPRESAS_DIR);
}

// Store active processes
const activeProcesses = {};

/**
 * Resolves the PocketBase binary path for the current OS (Windows vs Linux/macOS).
 */
function getPocketBaseExe() {
  if (process.env.POCKETBASE_BIN) {
    return path.resolve(process.env.POCKETBASE_BIN);
  }
  const binaryName = process.platform === 'win32' ? 'pocketbase.exe' : 'pocketbase';
  return path.join(BASE_DIR, binaryName);
}

/**
 * Stops any process listening on the given port across Windows, Linux, and macOS.
 */
async function killProcessOnPort(port) {
  const procInfo = activeProcesses[port];
  if (procInfo) {
    try {
      if (procInfo.process && typeof procInfo.process.kill === 'function') {
        procInfo.process.kill('SIGKILL');
      } else if (procInfo.pid) {
        process.kill(procInfo.pid, 'SIGKILL');
      }
    } catch (_) {}
    delete activeProcesses[port];
  }

  await new Promise((resolve) => {
    let killCmd;
    if (process.platform === 'win32') {
      killCmd = `powershell -NoProfile -ExecutionPolicy Bypass -Command "$p = Get-NetTCPConnection -LocalPort ${port} -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique; if ($p) { Stop-Process -Id $p -Force -ErrorAction SilentlyContinue; write-host 'Proceso detenido.' } else { write-host 'No hay procesos en ese puerto.' }"`;
    } else if (process.platform === 'darwin') {
      killCmd = `lsof -ti :${port} | xargs kill -9 2>/dev/null || true`;
    } else {
      killCmd = `fuser -k ${port}/tcp 2>/dev/null || lsof -ti :${port} | xargs -r kill -9 2>/dev/null || true`;
    }

    exec(killCmd, (err, stdout) => {
      const outMsg = (stdout || '').trim();
      console.log(`[ORCHESTRATOR] Detener proceso ${port}: ${outMsg || 'Completado'}`);
      resolve();
    });
  });
}

app.post('/api/orchestrate/create', async (req, res) => {
  try {
    const { name, nit, color, modules, email, password } = req.body;
    
    // Find next available port starting from 8091
    let port = 8091;
    while (true) {
      const isTaken = Object.values(activeProcesses).some(p => p.port === port);
      if (!isTaken) {
        // Double check if directory exists
        if (!fs.existsSync(path.join(EMPRESAS_DIR, `empresa_${port}`))) {
          break;
        }
      }
      port++;
    }

    const companyDir = path.join(EMPRESAS_DIR, `empresa_${port}`);
    const companyPbData = path.join(companyDir, 'pb_data');
    const companyPbHooks = path.join(companyDir, 'pb_hooks');
    
    fs.mkdirSync(companyDir, { recursive: true });
    fs.mkdirSync(companyPbData, { recursive: true });

    // Copy base database schema (data.db) from the main instance if it exists
    const baseDbPath = path.join(BASE_DIR, 'pb_data', 'data.db');
    if (fs.existsSync(baseDbPath)) {
      console.log(`[ORCHESTRATOR] Copying template database schema from ${baseDbPath} to ${path.join(companyPbData, 'data.db')}`);
      fs.copyFileSync(baseDbPath, path.join(companyPbData, 'data.db'));
    }
    const baseAuxDbPath = path.join(BASE_DIR, 'pb_data', 'auxiliary.db');
    if (fs.existsSync(baseAuxDbPath)) {
      fs.copyFileSync(baseAuxDbPath, path.join(companyPbData, 'auxiliary.db'));
    }
    
    // Create isolated pb_hooks for this tenant
    // We copy standard pb_hooks to the new company's pb_hooks dir
    fs.cpSync(PB_HOOKS_DIR, companyPbHooks, { recursive: true });
    
    // Add seed script for the initial user
    const seedScript = `
onBootstrap((e) => {
  e.next();
  try {
    const users = $app.findCollectionByNameOrId("users");
    let existing;
    try { existing = $app.findFirstRecordByData("users", "email", "${email}"); } catch(_) {}
    if (!existing) {
      const rec = new Record(users, {
        email: "${email}",
        role: "admin",
        full_name: "Super Admin",
        active: true
      });
      rec.setPassword("${password}");
      $app.save(rec);
      console.log("[GRAVY ORCHESTRATOR] Seeded initial user ${email} in tenant ${port}");
    }
  } catch(err) {
    console.error("[GRAVY ORCHESTRATOR] Error seeding user:", err);
  }
});
    `;
    fs.writeFileSync(path.join(companyPbHooks, 'zz_seed_user.pb.js'), seedScript);

    // Add clean on first run script
    const cleanScript = `
onBootstrap((e) => {
  e.next();
  try {
    let initialized = false;
    try {
      const rec = $app.findFirstRecordByData("settings", "key", "tenant_initialized");
      if (rec && rec.getString("value") === "1") {
        initialized = true;
      }
    } catch (_) {}

    if (initialized) {
      return;
    }

    console.log("[GRAVY TENANT INIT] First run detected. Cleaning template data and setting company details...");

    const COLLECTIONS_TO_CLEAR = [
      'import_lines',
      'imports',
      'logistica_delivery_lines',
      'logistica_deliveries',
      'crm_interactions',
      'crm_deals',
      'inmo_property_history',
      'inmo_invoice_lines',
      'inmo_invoices',
      'inmo_contracts',
      'inmo_properties',
      'ph_individual_charges',
      'ph_pqrs',
      'ph_reservations',
      'ph_invoice_lines',
      'ph_invoices',
      'appointments',
      'sales_reservation_lines',
      'sales_reservations',
      'sales_order_lines',
      'sales_orders',
      'einvoice_docs',
      'invoice_lines',
      'invoices',
      'purchase_invoice_lines',
      'purchase_invoices',
      'inventory_stock',
      'inventory_movement_lines',
      'inventory_movements',
      'payroll_lines',
      'bank_movements',
      'tx_lines',
      'transactions',
      'pos_shifts',
      'product_components',
      'products',
      'pets',
      'third_parties',
      'audit_log',
      'licenses',
      'niif_assets',
      'niif_asset_categories',
      'niif_asset_events',
      'niif_asset_inventories'
    ];

    $app.runInTransaction((txApp) => {
      // 1. Limpiar colecciones operacionales
      for (let cIdx = 0; cIdx < COLLECTIONS_TO_CLEAR.length; cIdx++) {
        const colName = COLLECTIONS_TO_CLEAR[cIdx];
        try {
          const existing = txApp.findRecordsByFilter(colName, "1=1", "", 150000);
          if (existing && existing.length > 0) {
            console.log("[GRAVY TENANT INIT] Limpiando " + existing.length + " registros de " + colName);
            for (let rIdx = 0; rIdx < existing.length; rIdx++) {
              txApp.delete(existing[rIdx]);
            }
          }
        } catch (err) {
          console.warn("[GRAVY TENANT INIT] Error al limpiar " + colName + ": " + err.message);
        }
      }

      // 2. Limpiar usuarios heredados
      try {
        const users = txApp.findRecordsByFilter("users", "1=1", "", 1000);
        for (let rIdx = 0; rIdx < users.length; rIdx++) {
          txApp.delete(users[rIdx]);
        }
        console.log("[GRAVY TENANT INIT] Usuarios heredados eliminados.");
      } catch (err) {
        console.warn("[GRAVY TENANT INIT] Error al limpiar usuarios: " + err.message);
      }

      // 3. Actualizar datos de configuración de la empresa en la colección 'settings'
      const companyName = "${name.replace(/"/g, '\\"')}";
      const companyNit = "${nit.replace(/"/g, '\\"')}";

      const setVal = (key, val) => {
        try {
          const rec = txApp.findFirstRecordByData("settings", "key", key);
          rec.set("value", val);
          txApp.save(rec);
        } catch (_) {
          try {
            const col = txApp.findCollectionByNameOrId("settings");
            const rec = new Record(col, { key: key, value: val });
            txApp.save(rec);
          } catch (err) {
            console.warn("[GRAVY TENANT INIT] Error al guardar setting " + key + ": " + err.message);
          }
        }
      };

      setVal("company_name", companyName);
      setVal("company_nit", companyNit);
      setVal("company_dv", "");
      setVal("company_address", "");
      setVal("company_phone", "");
      setVal("company_email", "${email}");
      setVal("company_logo", "");
      setVal("representante_legal_name", "");
      setVal("contador_name", "");
      setVal("contador_license", "");
      setVal("revisor_fiscal_name", "");
      setVal("revisor_fiscal_license", "");
      setVal("smtp_sender_name", companyName);
      setVal("smtp_sender_address", "");
      setVal("smtp_username", "");
      setVal("smtp_password", "");
      setVal("invoice_header_text", "");
      setVal("invoice_footer_text", "");
      setVal("ftech_username", "");
      setVal("ftech_password", "");
      setVal("tenant_initialized", "1");

      console.log("[GRAVY TENANT INIT] Configuración básica establecida.");
    });

  } catch (err) {
    console.error("[GRAVY TENANT INIT] Error crítico en inicialización del tenant:", err);
  }
});
    `;
    fs.writeFileSync(path.join(companyPbHooks, 'zz_clean_on_first_run.pb.js'), cleanScript);

    // Update settings in setup.pb.js to use the new company name
    const setupScriptPath = path.join(companyPbHooks, 'setup.pb.js');
    if (fs.existsSync(setupScriptPath)) {
      let setupContent = fs.readFileSync(setupScriptPath, 'utf8');
      setupContent = setupContent.replace(/const seedSettings = \[([\s\S]*?)\];/, () => {
        return `const seedSettings = [
    ["company_name",    "${name}"],
    ["company_nit",     "${nit}"],
    ["company_address", "Por definir"],
    ["company_phone",   ""],
    ["company_email",   "${email}"],
    ["smv_year",        String(new Date().getFullYear())],
    ["dian_environment", "2"],
    ["dian_nit",        ""],
    ["dian_cltec",      ""],
    ["dian_software_id", ""],
    ["dian_software_pin", ""],
    ["dian_certificate_base64", ""],
    ["dian_certificate_password", ""],
  ];`;
      });
      fs.writeFileSync(setupScriptPath, setupContent);
    }

    // Spawn PocketBase
    const pbExe = getPocketBaseExe();
    console.log(`Starting PocketBase for ${name} on port ${port}...`);
    
    const bindIp = process.env.GRAVY_BIND_IP || '127.0.0.1';
    const pbProcess = spawn(pbExe, [
      'serve',
      `--http=${bindIp}:${port}`,
      `--dir=${companyPbData}`,
      `--hooksDir=${companyPbHooks}`,
      `--publicDir=${PB_PUBLIC_DIR}`,
      `--migrationsDir=${PB_MIGRATIONS_DIR}`
    ], {
      cwd: companyDir,
      detached: true, // run independent of orchestrator
      stdio: 'ignore'
    });
    
    pbProcess.unref();

    // Register active process
    activeProcesses[port] = { port, pid: pbProcess.pid };
    
    // Add to start.bat if it exists on Windows (so it survives reboots in manual dev modes)
    const startBatPath = path.join(BASE_DIR, 'start.bat');
    if (process.platform === 'win32' && fs.existsSync(startBatPath)) {
      try {
        let startBat = fs.readFileSync(startBatPath, 'utf8');
        const startCmd = `echo  Iniciando Empresa: ${name} (localhost:${port})...\r\nstart "Gravy Empresa ${port}" cmd /k "cd /d "%ROOT%" && pocketbase.exe serve --http=127.0.0.1:${port} --dir="%ROOT%empresas\\empresa_${port}\\pb_data" --publicDir="%ROOT%pb_public" --hooksDir="%ROOT%empresas\\empresa_${port}\\pb_hooks" --migrationsDir="%ROOT%pb_migrations""`;
        
        if (!startBat.includes(`empresa_${port}`)) {
          startBat = startBat.replace('echo.\r\necho  URLs locales:', `${startCmd}\r\n\r\necho.\r\necho  URLs locales:`);
          fs.writeFileSync(startBatPath, startBat);
        }
      } catch (err) {
        console.warn('[GRAVY ORCHESTRATOR] Warning updating start.bat:', err.message);
      }
    }

    res.json({
      success: true,
      port: port,
      url: `http://localhost:${port}`
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: String(err) });
  }
});

async function safeRemoveDirWithRetry(dirPath, maxRetries = 5, delayMs = 1000) {
  if (!fs.existsSync(dirPath)) return;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      fs.rmSync(dirPath, { recursive: true, force: true });
      return;
    } catch (err) {
      console.warn(`[ORCHESTRATOR] Intento ${attempt}/${maxRetries} borrando ${dirPath}: ${err.message}`);
      if (attempt === maxRetries) {
        try {
          const trashPath = `${dirPath}_trashed_${Date.now()}`;
          fs.renameSync(dirPath, trashPath);
          console.warn(`[ORCHESTRATOR] Carpeta bloqueada renombrada a ${trashPath} para liberar puerto.`);
          return;
        } catch (renameErr) {
          console.error(`[ORCHESTRATOR] Falló renombre de carpeta residual: ${renameErr.message}`);
          throw err;
        }
      }
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
}

app.post('/api/orchestrate/delete', async (req, res) => {
  try {
    const { port } = req.body;
    if (!port || isNaN(port)) {
      return res.status(400).json({ error: 'Puerto inválido o no suministrado' });
    }

    console.log(`[ORCHESTRATOR] Solicitando eliminación completa de la empresa en el puerto ${port}...`);

    // 0 & 1. Detener el proceso en memoria o escuchando en ese puerto (Windows / Linux / macOS)
    await killProcessOnPort(port);

    // 2. Esperar a que se liberen los archivos de base de datos
    await new Promise(r => setTimeout(r, 2000));

    // 3. Borrar físicamente el directorio empresas/empresa_<port> con reintentos
    const companyDir = path.join(EMPRESAS_DIR, `empresa_${port}`);
    await safeRemoveDirWithRetry(companyDir);

    // 4. Remover la empresa del archivo start.bat si existe
    const startBatPath = path.join(BASE_DIR, 'start.bat');
    if (fs.existsSync(startBatPath)) {
      try {
        let startBat = fs.readFileSync(startBatPath, 'utf8');
        const lines = startBat.split(/\r?\n/);
        const filteredLines = lines.filter(line => !line.includes(`empresa_${port}`));
        fs.writeFileSync(startBatPath, filteredLines.join('\r\n'));
        console.log(`[ORCHESTRATOR] start.bat actualizado.`);
      } catch (err) {
        console.warn(`[ORCHESTRATOR] Error actualizando start.bat: ${err.message}`);
      }
    }

    res.json({ success: true, message: `Empresa del puerto ${port} eliminada por completo.` });

  } catch (err) {
    console.error('[ORCHESTRATOR] Error en eliminación:', err);
    res.status(500).json({ error: String(err) });
  }
});

// --- DIAN CRYPTO & SOAP INTEGRATION ---

function formatDn(attributes) {
  return attributes.map(attr => {
    const name = attr.shortName || attr.name || attr.type;
    return `${String(name).toUpperCase()}=${attr.value}`;
  }).reverse().join(', ');
}

function signXmlXades(xmlContent, certBase64, certPassword) {
  try {
    const p12Der = forge.util.decode64(certBase64);
    const p12Asn1 = forge.asn1.fromDer(p12Der);
    const p12 = forge.pkcs12.pkcs12FromAsn1(p12Asn1, false, certPassword);
    
    let keyBags = p12.getBags({ bagType: forge.pki.oids.keyBag });
    let certBags = p12.getBags({ bagType: forge.pki.oids.certBag });
    if (!Object.keys(keyBags).length) {
      keyBags = p12.getBags({ bagType: forge.pki.oids.pkcs8ShroudedKeyBag });
    }
    
    const privateKey = Object.values(keyBags)[0][0].key;
    const cert = Object.values(certBags)[0][0].cert;
    
    const certDer = forge.asn1.toDer(forge.pki.certificateToAsn1(cert)).getBytes();
    const certBase64Data = forge.util.encode64(certDer);
    
    const certHashMd = forge.md.sha256.create();
    certHashMd.update(certDer);
    const certHashBase64 = forge.util.encode64(certHashMd.digest().getBytes());
    
    let serialHex = cert.serialNumber || '0';
    let isNegative = false;
    if (serialHex.startsWith('-')) {
      isNegative = true;
      serialHex = serialHex.substring(1);
    }
    serialHex = serialHex.replace(/[^0-9a-fA-F]/g, '');
    let serialDec = BigInt("0x" + serialHex).toString(10);
    if (isNegative) {
      serialDec = "-" + serialDec;
    }

    const issuerAttributes = formatDn(cert.issuer.attributes);
    
    const signingTime = new Date().toISOString();
    const rand = () => Math.random().toString(36).substring(2, 9);
    const sigId = "Signature-" + rand();
    const signedPropertiesId = "SignedProperties-" + rand();
    const keyInfoId = "KeyInfo-" + rand();
    
    const cleanXml = xmlContent.replace(/<ds:Signature[\s\S]*?<\/ds:Signature>/g, "").trim();
    const cleanXmlMd = forge.md.sha256.create();
    cleanXmlMd.update(forge.util.encodeUtf8(cleanXml));
    const docHashBase64 = forge.util.encode64(cleanXmlMd.digest().getBytes());
    
    const keyInfoBlock = `<ds:KeyInfo Id="${keyInfoId}"><ds:X509Data><ds:X509Certificate>${certBase64Data}</ds:X509Certificate></ds:X509Data></ds:KeyInfo>`;
    const keyInfoMd = forge.md.sha256.create();
    keyInfoMd.update(forge.util.encodeUtf8(keyInfoBlock));
    const keyInfoHashBase64 = forge.util.encode64(keyInfoMd.digest().getBytes());
    
    const signedPropertiesBlock = `<xades:SignedProperties Id="${signedPropertiesId}" xmlns:xades="http://uri.etsi.org/01903/v1.3.2#"><xades:SignedSignatureProperties><xades:SigningTime>${signingTime}</xades:SigningTime><xades:SigningCertificate><xades:Cert><xades:CertDigest><ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/><ds:DigestValue>${certHashBase64}</ds:DigestValue></xades:CertDigest><xades:IssuerSerial><ds:X509IssuerName>${issuerAttributes}</ds:X509IssuerName><ds:X509SerialNumber>${serialDec}</ds:X509SerialNumber></xades:IssuerSerial></xades:Cert></xades:SigningCertificate><xades:SignaturePolicyIdentifier><xades:SignaturePolicyId><xades:SigPolicyId><xades:Identifier>https://facturaelectronica.dian.gov.co/politicadefirma/v2/politicadefirmav2.pdf</xades:Identifier><xades:Description>Política de firma para facturas electrónicas de la República de Colombia</xades:Description></xades:SigPolicyId><xades:SigPolicyHash><ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/><ds:DigestValue>dMo4g5Yqgmqw67gxJ12k2ZupcoU=</ds:DigestValue></xades:SigPolicyHash></xades:SignaturePolicyId></xades:SignaturePolicyIdentifier></xades:SignedSignatureProperties></xades:SignedProperties>`;
    const signedPropsMd = forge.md.sha256.create();
    signedPropsMd.update(forge.util.encodeUtf8(signedPropertiesBlock));
    const signedPropsHashBase64 = forge.util.encode64(signedPropsMd.digest().getBytes());
    
    const signedInfoBlock = `<ds:SignedInfo><ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/><ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"/><ds:Reference URI=""><ds:Transforms><ds:Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/></ds:Transforms><ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/><ds:DigestValue>${docHashBase64}</ds:DigestValue></ds:Reference><ds:Reference URI="#${keyInfoId}"><ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/><ds:DigestValue>${keyInfoHashBase64}</ds:DigestValue></ds:Reference><ds:Reference Type="http://uri.etsi.org/01903#SignedProperties" URI="#${signedPropertiesId}"><ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/><ds:DigestValue>${signedPropsHashBase64}</ds:DigestValue></ds:Reference></ds:SignedInfo>`;
    
    const signedInfoMd = forge.md.sha256.create();
    signedInfoMd.update(forge.util.encodeUtf8(signedInfoBlock));
    const signatureBytes = privateKey.sign(signedInfoMd);
    const signatureBase64 = forge.util.encode64(signatureBytes);
    
    const signatureBlock = `<ds:Signature Id="${sigId}" xmlns:ds="http://www.w3.org/2000/09/xmldsig#">${signedInfoBlock}<ds:SignatureValue>${signatureBase64}</ds:SignatureValue>${keyInfoBlock}<ds:Object><xades:QualifyingProperties Target="#${sigId}" xmlns:xades="http://uri.etsi.org/01903/v1.3.2#">${signedPropertiesBlock}</xades:QualifyingProperties></ds:Object></ds:Signature>`;
    
    let signedXml = xmlContent;
    if (xmlContent.includes('<!-- SIGNATURE_PLACEHOLDER -->')) {
      signedXml = xmlContent.replace('<!-- SIGNATURE_PLACEHOLDER -->', signatureBlock);
    } else {
      signedXml = xmlContent.replace('<ext:ExtensionContent/>', `<ext:ExtensionContent>${signatureBlock}</ext:ExtensionContent>`);
      if (signedXml === xmlContent) {
        signedXml = xmlContent.replace('<ext:ExtensionContent>', `<ext:ExtensionContent>${signatureBlock}`);
      }
    }
    return signedXml;
  } catch (err) {
    throw new Error('Error al firmar XML: ' + err.message);
  }
}

function extractSoapTag(xml, tagName) {
  const match = xml.match(new RegExp(`<[^:>]*:?${tagName}[^>]*>([\\s\\S]*?)<\/[^:>]*:?${tagName}>`));
  return match ? match[1].trim() : '';
}

function postSoapRequest(endpointUrl, soapAction, soapEnvelope, customContentType) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(endpointUrl);
    const contentType = customContentType || 'text/xml;charset=UTF-8';
    let formattedSoapAction = soapAction;
    if (formattedSoapAction && !formattedSoapAction.startsWith('"')) {
      formattedSoapAction = `"${formattedSoapAction}"`;
    }
    const options = {
      method: 'POST',
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || (parsedUrl.protocol === 'https:' ? 443 : 80),
      path: parsedUrl.pathname + parsedUrl.search,
      headers: {
        'Content-Type': contentType,
        'SOAPAction': formattedSoapAction,
        'Content-Length': Buffer.byteLength(soapEnvelope)
      }
    };
    
    const client = parsedUrl.protocol === 'https:' ? https : http;
    const req = client.request(options, (res) => {
      res.on('error', (err) => {
        reject(err);
      });
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: data
        });
      });
    });

    
    req.on('error', (err) => {
      reject(err);
    });
    
    req.write(soapEnvelope);
    req.end();
  });
}


function computeCufeOrCude({
  documentType,
  documentNumber,
  issueDate,
  issueTime,
  valFac,
  ivaTotal = 0,
  incTotal = 0,
  icaTotal = 0,
  valTot,
  emitterNit,
  adquirerNit,
  clTec = '',
  softwarePin = '',
  dianEnvironment
}) {
  const formatDec = (val) => Number(val || 0).toFixed(2);
  
  const numDoc = documentNumber;
  const fecDoc = issueDate;
  // If time has timezone (like 15:30:00-05:00), we format or use it as is
  let horDoc = issueTime || '00:00:00-05:00';
  
  const valFacStr = formatDec(valFac);
  const valTotStr = formatDec(valTot);
  const ivaStr = formatDec(ivaTotal);
  const incStr = formatDec(incTotal);
  const icaStr = formatDec(icaTotal);
  
  let concatStr = '';
  
  if (documentType === 'Invoice') {
    // CUFE = SHA-384(NumFac + FecFac + HorFac + ValFac + CodImp1 + ValImp1 + CodImp2 + ValImp2 + CodImp3 + ValImp3 + ValTot + NitOFE + NumAdq + ClTec + TipoAmbie)
    concatStr = 
      numDoc + 
      fecDoc + 
      horDoc + 
      valFacStr + 
      '01' + ivaStr + 
      '04' + incStr + 
      '03' + icaStr + 
      valTotStr + 
      emitterNit + 
      adquirerNit + 
      clTec + 
      dianEnvironment;
  } else {
    // CUDE = SHA-384(NumDoc + FecDoc + HorDoc + ValDoc + CodImp1 + ValImp1 + CodImp2 + ValImp2 + CodImp3 + ValImp3 + ValTot + NitOFE + NumAdq + Pin + TipoAmbie)
    concatStr = 
      numDoc + 
      fecDoc + 
      horDoc + 
      valFacStr + 
      '01' + ivaStr + 
      '04' + incStr + 
      '03' + icaStr + 
      valTotStr + 
      emitterNit + 
      adquirerNit + 
      softwarePin + 
      dianEnvironment;
  }
  
  console.log(`[GRAVY DIAN] Concatenación para ${documentType === 'Invoice' ? 'CUFE' : 'CUDE'}: ${concatStr}`);
  
  const sha384 = crypto.createHash('sha384');
  sha384.update(concatStr);
  return sha384.digest('hex');
}

app.post('/api/dian/sign-and-send', async (req, res) => {
  try {
    const {
      xmlContent,
      certBase64,
      certPassword,
      dianEnvironment, // "1" = Prod, "2" = Test
      documentType,    // "Invoice", "CreditNote", "DebitNote", "Nomina", etc.
      documentNumber,
      dianNit,
      dianZipBasename,
      soapMethod = 'SendBillSync',
      soapAction = 'http://wcf.dian.colombia/wcf/IDianCustomerServices/SendBillSync',
      // CUFE/CUDE params
      issueDate,
      issueTime,
      valFac,
      ivaTotal = 0,
      incTotal = 0,
      icaTotal = 0,
      valTot,
      adquirerNit,
      clTec = '',
      softwarePin = ''
    } = req.body;

    if (!xmlContent || !documentType || !documentNumber || !dianNit) {
      return res.status(400).json({ error: 'Faltan parámetros requeridos (xmlContent, documentType, documentNumber, dianNit).' });
    }

    // Compute CUFE / CUDE
    const key = computeCufeOrCude({
      documentType,
      documentNumber,
      issueDate,
      issueTime,
      valFac,
      ivaTotal,
      incTotal,
      icaTotal,
      valTot,
      emitterNit: dianNit,
      adquirerNit,
      clTec,
      softwarePin,
      dianEnvironment
    });

    // Replace CUFE/CUDE placeholder in XML
    let preparedXml = xmlContent
      .replace('<!-- CUFE_PLACEHOLDER -->', key)
      .replace('<!-- CUDE_PLACEHOLDER -->', key);

    // Determine filenames
    const docName = dianZipBasename || `doc${String(dianNit).padStart(10, '0')}${documentType}${documentNumber}`;
    const xmlFileName = `${docName}.xml`;
    const zipFileName = `${docName}.zip`;

    // 1. Check if Certificate is provided (Simulated Mode fallback)
    if (!certBase64) {
      console.log(`[GRAVY DIAN] Operando en MODO SIMULADO para ${documentType} ${documentNumber}`);
      
      // Simulate simple signature in XML by replacing placeholder
      const mockSigBlock = `<ds:Signature xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><ds:SignatureValue>MOCK_SIGNATURE_VALUE_FOR_TESTING</ds:SignatureValue></ds:Signature>`;
      let signedXml = preparedXml;
      if (preparedXml.includes('<!-- SIGNATURE_PLACEHOLDER -->')) {
        signedXml = preparedXml.replace('<!-- SIGNATURE_PLACEHOLDER -->', mockSigBlock);
      } else {
        signedXml = preparedXml.replace('<ext:ExtensionContent/>', `<ext:ExtensionContent>${mockSigBlock}</ext:ExtensionContent>`);
      }

      // Write document log for simulated direct DIAN
      writeDocumentLog(documentNumber, 'DIAN SIGN-AND-SEND (SIMULATED)', {
        emitterNit: dianNit,
        adquirerNit,
        documentType,
        dianEnvironment,
        simulated: true,
        xmlDocumentKey: key,
        isValid: true,
        statusCode: '0',
        statusMessage: 'Procesado Correctamente. (Modo Simulado Activo)',
        xmlContent: signedXml
      });

      // Return mocked DIAN response
      return res.json({
        success: true,
        simulated: true,
        isValid: true,
        statusCode: '0',
        statusMessage: 'Procesado Correctamente. (Modo Simulado Activo)',
        xmlDocumentKey: key,
        xmlContent: signedXml
      });
    }

    // 2. Real Mode: XML Signature (XAdES-EPES)
    const signedXml = signXmlXades(preparedXml, certBase64, certPassword);

    // 3. Compress UBL XML to ZIP
    const zip = new AdmZip();
    zip.addFile(xmlFileName, Buffer.from(signedXml, 'utf8'));
    const zipBuffer = zip.toBuffer();
    const zipBase64 = zipBuffer.toString('base64');

    // 4. Construct WS-Security & SOAP Envelope
    const rand = () => Math.random().toString(36).substring(2, 9);
    const tsId = rand();
    const certId = rand();
    const bodyId = rand();
    
    const created = new Date().toISOString();
    const expires = new Date(Date.now() + 5 * 60 * 1000).toISOString(); // 5 minutes expiration
    
    // Parse cert to get base64 bytes for BinarySecurityToken
    const p12Der = forge.util.decode64(certBase64);
    const p12Asn1 = forge.asn1.fromDer(p12Der);
    const p12 = forge.pkcs12.pkcs12FromAsn1(p12Asn1, false, certPassword);
    let certBags = p12.getBags({ bagType: forge.pki.oids.certBag });
    const cert = Object.values(certBags)[0][0].cert;
    const certDer = forge.asn1.toDer(forge.pki.certificateToAsn1(cert)).getBytes();
    const certBase64Data = forge.util.encode64(certDer);
    
    // Prepare blocks to sign
    const timestampBlock = `<wsu:Timestamp wsu:Id="TS-${tsId}" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd"><wsu:Created>${created}</wsu:Created><wsu:Expires>${expires}</wsu:Expires></wsu:Timestamp>`;
    
    const bodyBlock = `<soapenv:Body wsu:Id="Body-${bodyId}" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd"><wcf:${soapMethod} xmlns:wcf="http://wcf.dian.colombia/wcf"><wcf:fileName>${zipFileName}</wcf:fileName><wcf:contentFile>${zipBase64}</wcf:contentFile></wcf:${soapMethod}></soapenv:Body>`;
    
    // Calculate Digests
    const tsMd = forge.md.sha256.create();
    tsMd.update(forge.util.encodeUtf8(timestampBlock));
    const tsHash = forge.util.encode64(tsMd.digest().getBytes());
    
    const bodyMd = forge.md.sha256.create();
    bodyMd.update(forge.util.encodeUtf8(bodyBlock));
    const bodyHash = forge.util.encode64(bodyMd.digest().getBytes());
    
    // Construct SignedInfo for SOAP
    const soapSignedInfo = `<ds:SignedInfo xmlns:ds="http://www.w3.org/2000/09/xmldsig#" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wcf="http://wcf.dian.colombia/wcf"><ds:CanonicalizationMethod Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/><ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"/><ds:Reference URI="#TS-${tsId}"><ds:Transforms><ds:Transform Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/></ds:Transforms><ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/><ds:DigestValue>${tsHash}</ds:DigestValue></ds:Reference><ds:Reference URI="#Body-${bodyId}"><ds:Transforms><ds:Transform Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/></ds:Transforms><ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/><ds:DigestValue>${bodyHash}</ds:DigestValue></ds:Reference></ds:SignedInfo>`;
    
    // Sign SOAP SignedInfo
    let keyBags = p12.getBags({ bagType: forge.pki.oids.keyBag });
    if (!Object.keys(keyBags).length) {
      keyBags = p12.getBags({ bagType: forge.pki.oids.pkcs8ShroudedKeyBag });
    }
    const privateKey = Object.values(keyBags)[0][0].key;
    
    const soapSignedInfoMd = forge.md.sha256.create();
    soapSignedInfoMd.update(forge.util.encodeUtf8(soapSignedInfo));
    const soapSignatureBytes = privateKey.sign(soapSignedInfoMd);
    const soapSignatureValue = forge.util.encode64(soapSignatureBytes);
    
    // Assemble SOAP Signature
    const soapSignatureBlock = `<ds:Signature xmlns:ds="http://www.w3.org/2000/09/xmldsig#">${soapSignedInfo}<ds:SignatureValue>${soapSignatureValue}</ds:SignatureValue><ds:KeyInfo><wsse:SecurityTokenReference xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"><wsse:Reference URI="#Cert-${certId}" ValueType="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-x509-token-profile-1.0#X509v3"/></wsse:SecurityTokenReference></ds:KeyInfo></ds:Signature>`;
    
    const soapEnvelope = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wcf="http://wcf.dian.colombia/wcf"><soapenv:Header><wsse:Security xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">${timestampBlock}<wsse:BinarySecurityToken wsu:Id="Cert-${certId}" ValueType="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-x509-token-profile-1.0#X509v3" EncodingType="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-soap-message-security-1.0#Base64Binary">${certBase64Data}</wsse:BinarySecurityToken>${soapSignatureBlock}</wsse:Security></soapenv:Header>${bodyBlock}</soapenv:Envelope>`;

    // 5. Post to DIAN Web Services
    const endpointUrl = dianEnvironment === '1'
      ? 'https://vpfe.dian.gov.co/WcfDianCustomerServices.svc'
      : 'https://vpfe-hab.dian.gov.co/WcfDianCustomerServices.svc';

    console.log(`[GRAVY DIAN] Enviando SOAP ${soapMethod} a ${endpointUrl}...`);
    const response = await postSoapRequest(endpointUrl, soapAction, soapEnvelope);

    if (response.statusCode !== 200) {
      console.error('[GRAVY DIAN] Error SOAP HTTP Status:', response.statusCode, response.data);
      writeDocumentLog(documentNumber, 'DIAN SIGN-AND-SEND (HTTP ERROR)', {
        emitterNit: dianNit,
        adquirerNit,
        documentType,
        dianEnvironment,
        soapMethod,
        endpointUrl,
        soapAction,
        soapEnvelope,
        httpStatusCode: response.statusCode,
        rawResponse: response.data
      });
      return res.status(500).json({
        success: false,
        statusCode: String(response.statusCode),
        statusMessage: 'Error de comunicación HTTP con la DIAN: ' + response.statusCode,
        rawResponse: response.data
      });
    }

    // 6. Parse DIAN response XML
    const xmlRes = response.data;
    const isValid = extractSoapTag(xmlRes, 'IsValid').toLowerCase() === 'true';
    const statusCode = extractSoapTag(xmlRes, 'StatusCode');
    const statusMessage = extractSoapTag(xmlRes, 'StatusMessage');
    const xmlDocumentKey = extractSoapTag(xmlRes, 'XmlDocumentKey');

    console.log(`[GRAVY DIAN] Respuesta DIAN: isValid=${isValid}, code=${statusCode}, msg=${statusMessage}`);

    writeDocumentLog(documentNumber, 'DIAN SIGN-AND-SEND', {
      emitterNit: dianNit,
      adquirerNit,
      documentType,
      dianEnvironment,
      soapMethod,
      endpointUrl,
      soapAction,
      soapEnvelope,
      httpStatusCode: response.statusCode,
      rawResponse: xmlRes,
      isValid,
      statusCode,
      statusMessage,
      xmlDocumentKey
    });

    res.json({
      success: true,
      isValid,
      statusCode,
      statusMessage,
      xmlDocumentKey,
      xmlContent: signedXml
    });
  } catch (err) {
    console.error('[GRAVY DIAN] Excepción:', err);
    writeDocumentLog(req.body.documentNumber || 'unknown', 'DIAN SIGN-AND-SEND (EXCEPTION)', {
      error: err.message,
      stack: err.stack
    });
    res.status(500).json({ error: err.message });
  }
});


// --- FACTURATECH SOAP INTEGRATION ---

app.post('/api/facturatech/upload-and-send', async (req, res) => {
  try {
    const {
      xmlContent,
      ftechUsername,
      ftechPassword,
      ftechEnvironment,
      documentType,
      documentNumber,
      prefix,
      folio,
      isPOS,
      isDS,
      isNDS
    } = req.body;

    if (!xmlContent || !ftechUsername) {
      return res.status(400).json({ error: 'Faltan parámetros requeridos (xmlContent, ftechUsername).' });
    }

    // 1. Simulation Mode if password is empty or starts with "mock"
    if (!ftechPassword || ftechPassword.toLowerCase().startsWith('mock')) {
      console.log(`[GRAVY FTECH] Operando en MODO SIMULADO para ${documentType} ${documentNumber}`);
      const mockTxId = `FTECH_MOCK_TX_${Date.now()}`;
      writeDocumentLog(documentNumber, 'FACTURATECH UPLOAD-AND-SEND (SIMULATED)', {
        provider: 'Facturatech',
        documentType,
        isPOS,
        simulated: true,
        transaccionID: mockTxId,
        status: 'enviada',
        message: 'Documento subido con éxito (Modo Simulado Activo)',
        xmlContent: xmlContent
      });
      return res.json({
        success: true,
        simulated: true,
        transaccionID: mockTxId,
        status: 'enviada',
        message: 'Documento subido con éxito (Modo Simulado Activo)',
        xmlContent: xmlContent
      });
    }

    // 2. Real Mode: Use password — detect if already SHA-256 hashed (64 hex chars)
    const hashedPassword = hashFtechPassword(ftechPassword);
    console.log(`[GRAVY FTECH] Usando password hash (${hashedPassword.length} chars): ${hashedPassword.slice(0,8)}...`);
    const xmlBase64 = Buffer.from(xmlContent, 'utf8').toString('base64');

    // 3. Construct SOAP Envelope & determine Endpoint
    let soapEnvelope = '';
    let endpointUrl = '';
    let soapAction = '';
    let soapContentType = 'text/xml;charset=UTF-8';

    const isSupportDoc = isDS || isNDS || documentType === 'SupportDocument' || documentType === 'SupportDocumentAdjust';
    const isNomina = req.body.isNomina || documentType === 'NominaIndividual' || documentType === 'Nomina';

    if (isNomina) {
      const nominaNs = 'urn:https://ws-nomina.facturatech.co/v1/pro/';
      endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
        ? 'https://ws-nomina.facturatech.co/v1/pro/index.php'
        : 'https://ws-nomina.facturatech.co/v1/demo/index.php';

      soapEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="${nominaNs}">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.uploadDocument soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <xmlBase64 xsi:type="xsd:string">${xmlBase64}</xmlBase64>
      </urn:FtechAction.uploadDocument>
   </soapenv:Body>
</soapenv:Envelope>`;

      soapAction = `${nominaNs}#FtechAction.uploadDocument`;
      soapContentType = 'text/xml;charset=UTF-8';
    } else if (isSupportDoc) {
      const dseNamespace = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
        ? 'urn:https://ws-dse.facturatech.co/v1/pro/'
        : 'urn:https://ws-dse.facturatech.co/v1/demo/';
      endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
        ? 'https://ws-dse.facturatech.co/v1/pro/'
        : 'https://ws-dse.facturatech.co/v1/demo/';

      soapEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="${dseNamespace}">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:uploadDocument soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <xmlBase64 xsi:type="xsd:string">${xmlBase64}</xmlBase64>
      </urn:uploadDocument>
   </soapenv:Body>
</soapenv:Envelope>`;

      soapAction = `${dseNamespace}uploadDocument`;
      soapContentType = 'text/xml;charset=UTF-8';
    } else if (isPOS) {
      soapEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-pos.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:uploadDocument soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <xmlBase64 xsi:type="xsd:string">${xmlBase64}</xmlBase64>
      </urn:uploadDocument>
   </soapenv:Body>
</soapenv:Envelope>`;

      endpointUrl = 'https://ws-pos.facturatech.co/v1/pro/';
      soapAction = 'urn:https://ws-pos.facturatech.co/v1/pro/#uploadDocument';
    } else {
      soapEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws.facturatech.co/v2/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.uploadInvoiceFile soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <xmlBase64 xsi:type="xsd:string">${xmlBase64}</xmlBase64>
      </urn:FtechAction.uploadInvoiceFile>
   </soapenv:Body>
</soapenv:Envelope>`;

      endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
        ? 'https://ws.facturatech.co/v2/pro/index.php'
        : 'https://ws.facturatech.co/21/index.php';

      soapAction = 'urn:https://ws.facturatech.co/v2/pro/#FtechAction.uploadInvoiceFile';
    }

    console.log(`[GRAVY FTECH] Subiendo ${isSupportDoc ? 'documento soporte' : (isNomina ? 'nómina' : 'factura')} a Facturatech (${endpointUrl})...`);
    const response = await postSoapRequest(endpointUrl, soapAction, soapEnvelope, soapContentType);

    if (response.statusCode !== 200) {
      console.error('[GRAVY FTECH] Error SOAP HTTP Status:', response.statusCode, response.data);
      writeDocumentLog(documentNumber, 'FACTURATECH UPLOAD-AND-SEND (HTTP ERROR)', {
        provider: 'Facturatech',
        documentType,
        isPOS,
        endpointUrl,
        soapAction,
        soapEnvelope,
        httpStatusCode: response.statusCode,
        rawResponse: response.data
      });
      return res.status(500).json({
        success: false,
        message: 'Error de comunicación con Facturatech: ' + response.statusCode,
        error: response.data
      });
    }

    const xmlRes = response.data;
    const code = extractSoapTag(xmlRes, 'code');
    const success = extractSoapTag(xmlRes, 'success').toLowerCase() === 'true';
    const transaccionID = extractSoapTag(xmlRes, 'transaccionID') || extractSoapTag(xmlRes, 'transId') || extractSoapTag(xmlRes, 'transactionID');
    const message = extractSoapTag(xmlRes, 'message') || extractSoapTag(xmlRes, 'error');

    console.log(`[GRAVY FTECH] Respuesta Facturatech: success=${success}, code=${code}, transId=${transaccionID}`);

    writeDocumentLog(documentNumber, 'FACTURATECH UPLOAD-AND-SEND', {
      provider: 'Facturatech',
      documentType,
      isPOS,
      endpointUrl,
      soapAction,
      soapEnvelope,
      httpStatusCode: response.statusCode,
      rawResponse: xmlRes,
      parsedSuccess: success,
      parsedCode: code,
      parsedTransactionID: transaccionID,
      parsedMessage: message
    });

    if ((code === '200' || code === '201' || code === '100' || success) && transaccionID) {
      res.json({
        success: true,
        transaccionID,
        status: 'enviada',
        message: message || 'Enviado y en procesamiento.'
      });
    } else {
      res.status(400).json({
        success: false,
        error: message || `Código de error de Facturatech: ${code || 'Sin transacción'}`
      });
    }

  } catch (err) {
    console.error('[GRAVY FTECH] Excepción al subir factura:', err);
    writeDocumentLog(req.body.documentNumber || 'unknown', 'FACTURATECH UPLOAD-AND-SEND (EXCEPTION)', {
      error: err.message,
      stack: err.stack
    });
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/facturatech/check-status', async (req, res) => {
  try {
    const {
      transId,
      ftechUsername,
      ftechPassword,
      ftechEnvironment,
      prefix,
      folio,
      isPOS,
      documentNumber,
      isDS,
      isNDS
    } = req.body;

    const docNumber = documentNumber || (prefix ? `${prefix}${folio}` : folio);

    if ((!transId && !(prefix && folio)) || !ftechUsername) {
      return res.status(400).json({ error: 'Faltan parámetros requeridos (transId o prefix+folio, y ftechUsername).' });
    }

    // 1. Simulation Mode check
    if (!ftechPassword || ftechPassword.toLowerCase().startsWith('mock')) {
      console.log(`[GRAVY FTECH] Consulta de estado SIMULADA para transId: ${transId}`);
      const mockCufe = 'FTECHMOCKCUFE' + crypto.createHash('sha256').update(prefix + folio).digest('hex').substring(0, 52).toUpperCase();
      const mockSignedXml = `<Invoice><Note>MOCK SIGNED XML VIA FACTURATECH</Note><CUFE>${mockCufe}</CUFE></Invoice>`;
      
      writeDocumentLog(docNumber, 'FACTURATECH CHECK-STATUS (SIMULATED)', {
        provider: 'Facturatech',
        transId,
        prefix,
        folio,
        simulated: true,
        status: 'aceptada',
        cufe: mockCufe,
        xmlContent: mockSignedXml
      });

      return res.json({
        success: true,
        simulated: true,
        status: 'aceptada',
        cufe: mockCufe,
        xmlContent: mockSignedXml,
        message: 'Procesado correctamente por la DIAN (Modo Simulado Activo)'
      });
    }

    // Use password — detect if already SHA-256 hashed
    const hashedPassword = hashFtechPassword(ftechPassword);
    console.log(`[GRAVY FTECH] check-status hash (${hashedPassword.length} chars): ${hashedPassword.slice(0,8)}...`);

    const isSupportDoc = isDS || isNDS || req.body.documentType === 'SupportDocument' || req.body.documentType === 'SupportDocumentAdjust';
    const isNomina = req.body.isNomina || req.body.documentType === 'NominaIndividual' || req.body.documentType === 'Nomina';

    let endpointUrl = '';
    let statusEnvelope = '';
    let statusAction = '';
    let statusContentType = 'text/xml;charset=UTF-8';

    if (isNomina) {
      endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
        ? 'https://ws-nomina.facturatech.co/v1/pro/index.php'
        : 'https://ws-nomina.facturatech.co/v1/demo/index.php';

      // Para Nómina Electrónica, si tenemos prefix y folio, intentamos verificar CUNE directo
      if (prefix && folio) {
        try {
          const checkCuneEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-nomina.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.downloadCUNE soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:FtechAction.downloadCUNE>
   </soapenv:Body>
</soapenv:Envelope>`;
          const cuneCheckRes = await postSoapRequest(endpointUrl, 'urn:https://ws-nomina.facturatech.co/v1/pro/#FtechAction.downloadCUNE', checkCuneEnvelope, 'text/xml;charset=UTF-8');
          if (cuneCheckRes.statusCode === 200) {
            const cuneCode = extractSoapTag(cuneCheckRes.data, 'code');
            const cuneData = extractSoapTag(cuneCheckRes.data, 'resourceData');
            if (cuneCode === '200' && cuneData && /^[a-f0-9]{32,}$/i.test(cuneData.trim())) {
              const validCune = cuneData.trim();
              console.log(`[GRAVY FTECH NOMINA] CUNE confirmado para ${prefix}${folio}: ${validCune.slice(0, 16)}...`);
              
              const xmlCheckEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-nomina.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.downloadXML soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:FtechAction.downloadXML>
   </soapenv:Body>
</soapenv:Envelope>`;
              let xmlNominaContent = '';
              try {
                const xmlNominaRes = await postSoapRequest(endpointUrl, 'urn:https://ws-nomina.facturatech.co/v1/pro/#FtechAction.downloadXML', xmlCheckEnvelope, 'text/xml;charset=UTF-8');
                if (xmlNominaRes.statusCode === 200) {
                  const b64 = extractSoapTag(xmlNominaRes.data, 'documentBase64') || extractSoapTag(xmlNominaRes.data, 'resourceData');
                  if (b64) xmlNominaContent = Buffer.from(b64, 'base64').toString('utf8');
                }
              } catch (_) {}

              return res.json({
                success: true,
                status: 'aceptada',
                cufe: validCune,
                xmlContent: xmlNominaContent,
                message: 'Nómina Electrónica autorizada y validada por la DIAN.'
              });
            }
          }
        } catch (cuneErr) {
          console.warn('[GRAVY FTECH NOMINA] Error en verificación previa downloadCUNE:', cuneErr.message);
        }
      }

      if (!transId || transId.trim() === '') {
        return res.json({
          success: true,
          status: 'enviada',
          message: 'Documento en proceso de validación ante Facturatech / DIAN.'
        });
      }

      statusEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-nomina.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.documentStatus soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <transaccionID xsi:type="xsd:string">${transId}</transaccionID>
      </urn:FtechAction.documentStatus>
   </soapenv:Body>
</soapenv:Envelope>`;
      statusAction = 'urn:https://ws-nomina.facturatech.co/v1/pro/#FtechAction.documentStatus';
    } else if (isSupportDoc) {
      const dseNamespace = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
        ? 'urn:https://ws-dse.facturatech.co/v1/pro/'
        : 'urn:https://ws-dse.facturatech.co/v1/demo/';
      endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
        ? 'https://ws-dse.facturatech.co/v1/pro/'
        : 'https://ws-dse.facturatech.co/v1/demo/';

      // Para Documento Soporte, si tenemos prefix y folio, intentamos verificar CUDS directo
      if (prefix && folio) {
        try {
          const checkCudsEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="${dseNamespace}">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:downloadCUDS soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:downloadCUDS>
   </soapenv:Body>
</soapenv:Envelope>`;
          const cudsCheckRes = await postSoapRequest(endpointUrl, `${dseNamespace}downloadCUDSResponse`, checkCudsEnvelope, 'text/xml;charset=UTF-8');
          if (cudsCheckRes.statusCode === 200) {
            const cudsCode = extractSoapTag(cudsCheckRes.data, 'code');
            const cudsData = extractSoapTag(cudsCheckRes.data, 'resourceData') || extractSoapTag(cudsCheckRes.data, 'downloadCUDSResult');
            if (cudsCode === '200' && cudsData && /^[a-f0-9]{32,}$/i.test(cudsData.trim())) {
              const validCuds = cudsData.trim();
              console.log(`[GRAVY FTECH DSE] CUDS confirmado para ${prefix}${folio}: ${validCuds.slice(0, 16)}...`);
              
              // Descargar el XML firmado oficial
              const xmlCheckEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="${dseNamespace}">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:downloadXML soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:downloadXML>
   </soapenv:Body>
</soapenv:Envelope>`;
              let xmlDseContent = '';
              try {
                const xmlDseRes = await postSoapRequest(endpointUrl, `${dseNamespace}downloadXML`, xmlCheckEnvelope, 'text/xml;charset=UTF-8');
                if (xmlDseRes.statusCode === 200) {
                  const b64 = extractSoapTag(xmlDseRes.data, 'documentBase64') || extractSoapTag(xmlDseRes.data, 'resourceData');
                  if (b64) xmlDseContent = Buffer.from(b64, 'base64').toString('utf8');
                }
              } catch (_) {}

              return res.json({
                success: true,
                status: 'aceptada',
                cufe: validCuds,
                xmlContent: xmlDseContent,
                message: 'Documento Soporte autorizado y validado por la DIAN.'
              });
            }
          }
        } catch (cudsErr) {
          console.warn('[GRAVY FTECH DSE] Error en verificación previa downloadCUDS:', cudsErr.message);
        }
      }

      if (!transId || transId.trim() === '') {
        return res.json({
          success: true,
          status: 'enviada',
          message: 'Documento en proceso de validación ante Facturatech / DIAN.'
        });
      }

      statusEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="${dseNamespace}">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:documentStatus soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <transaccionID xsi:type="xsd:string">${transId}</transaccionID>
      </urn:documentStatus>
   </soapenv:Body>
</soapenv:Envelope>`;

      statusAction = `${dseNamespace}documentStatus`;
    } else if (isPOS) {
      endpointUrl = 'https://ws-pos.facturatech.co/v1/pro/';
      statusEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-pos.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:documentStatus soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <transaccionID xsi:type="xsd:string">${transId}</transaccionID>
      </urn:documentStatus>
   </soapenv:Body>
</soapenv:Envelope>`;
      statusAction = 'urn:https://ws-pos.facturatech.co/v1/pro/#documentStatus';
    } else {
      endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
        ? 'https://ws.facturatech.co/v2/pro/index.php'
        : 'https://ws.facturatech.co/21/index.php';
      statusEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws.facturatech.co/v2/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.documentStatusFile soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <transaccionID xsi:type="xsd:string">${transId}</transaccionID>
      </urn:FtechAction.documentStatusFile>
   </soapenv:Body>
</soapenv:Envelope>`;
      statusAction = 'urn:https://ws.facturatech.co/v2/pro/#FtechAction.documentStatusFile';
    }

    console.log(`[GRAVY FTECH] Consultando estado de transId ${transId}...`);
    const statusResponse = await postSoapRequest(endpointUrl, statusAction, statusEnvelope, statusContentType);

    if (statusResponse.statusCode !== 200) {
      writeDocumentLog(docNumber, 'FACTURATECH CHECK-STATUS (HTTP ERROR)', {
        provider: 'Facturatech',
        transId,
        prefix,
        folio,
        endpointUrl,
        statusAction,
        statusEnvelope,
        httpStatusCode: statusResponse.statusCode,
        rawResponse: statusResponse.data
      });
      return res.status(500).json({
        success: false,
        message: 'Error al consultar estado HTTP: ' + statusResponse.statusCode,
        error: statusResponse.data
      });
    }

    const statusXml = statusResponse.data;
    const statusCode = extractSoapTag(statusXml, 'code');
    const statusVal = extractSoapTag(statusXml, 'status');
    const statusMsg = extractSoapTag(statusXml, 'message') || extractSoapTag(statusXml, 'error') || extractSoapTag(statusXml, 'messageError');
    const documentBase64 = extractSoapTag(statusXml, 'documentBase64') || extractSoapTag(statusXml, 'resourceData');

    console.log(`[GRAVY FTECH] Resultado estado: code=${statusCode}, status=${statusVal}, msg=${statusMsg}, hasDocBase64=${!!documentBase64}`);

    const isAcceptedNomina = isNomina && (
      statusVal === 'SIGNED_XML' ||
      statusVal === 'Aprobado' ||
      statusVal === 'ACEPTADO' ||
      /aprob/i.test(statusVal || '') ||
      /aprob/i.test(statusMsg || '') ||
      (statusCode === '200' && statusVal !== 'PROCESSING' && statusVal !== 'PROCESANDO' && statusVal !== 'ERROR')
    );

    // If still processing, return enviada status
    if (!isAcceptedNomina && (statusVal === 'PROCESSING' || statusVal === 'PROCESANDO' || (!isNomina && statusCode === '200' && !documentBase64) || statusCode === '100' || (isNomina && statusCode === '201'))) {
      writeDocumentLog(docNumber, 'FACTURATECH CHECK-STATUS (PROCESSING)', {
        provider: 'Facturatech',
        transId,
        prefix,
        folio,
        endpointUrl,
        statusEnvelope,
        rawResponse: statusXml,
        parsedCode: statusCode,
        parsedStatus: statusVal,
        parsedMessage: statusMsg
      });
      return res.json({
        success: true,
        status: 'enviada',
        message: statusMsg || 'El documento se encuentra en proceso de firma.'
      });
    }

    // If rejected, return rechazada
    if (statusVal === 'ERROR' || statusCode === '404' || statusCode === '409') {
      writeDocumentLog(docNumber, 'FACTURATECH CHECK-STATUS (REJECTED)', {
        provider: 'Facturatech',
        transId,
        prefix,
        folio,
        endpointUrl,
        statusEnvelope,
        rawResponse: statusXml,
        parsedCode: statusCode,
        parsedStatus: statusVal,
        parsedMessage: statusMsg
      });
      return res.json({
        success: true,
        status: 'rechazada',
        message: statusMsg || 'Documento rechazado por validaciones de Facturatech/DIAN.'
      });
    }

    // If signed/accepted, we proceed to download CUFE & XML
    if (isAcceptedNomina || statusVal === 'SIGNED_XML' || (!isNomina && statusCode === '201') || (statusCode === '200' && (documentBase64 || isNomina))) {
      // 3. Download CUFE / CUDS / CUNE
      let cufeEnvelope = '';
      let cufeAction = '';
      let cufeContentType = 'text/xml;charset=UTF-8';

      if (isNomina) {
        endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
          ? 'https://ws-nomina.facturatech.co/v1/pro/index.php'
          : 'https://ws-nomina.facturatech.co/v1/demo/index.php';

        cufeEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-nomina.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.downloadCUNE soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:FtechAction.downloadCUNE>
   </soapenv:Body>
</soapenv:Envelope>`;
        cufeAction = 'urn:https://ws-nomina.facturatech.co/v1/pro/#FtechAction.downloadCUNE';
        cufeContentType = 'text/xml;charset=UTF-8';
      } else if (isSupportDoc) {
        const dseNamespace = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
          ? 'urn:https://ws-dse.facturatech.co/v1/pro/'
          : 'urn:https://ws-dse.facturatech.co/v1/demo/';
        endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
          ? 'https://ws-dse.facturatech.co/v1/pro/'
          : 'https://ws-dse.facturatech.co/v1/demo/';

        cufeEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="${dseNamespace}">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:downloadCUDS soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:downloadCUDS>
   </soapenv:Body>
</soapenv:Envelope>`;
        cufeAction = `${dseNamespace}downloadCUDSResponse`;
        cufeContentType = 'text/xml;charset=UTF-8';
      } else if (isPOS) {
        cufeEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-pos.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:downloadCUFE soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:downloadCUFE>
   </soapenv:Body>
</soapenv:Envelope>`;
        cufeAction = 'urn:https://ws-pos.facturatech.co/v1/pro/#downloadCUFE';
      } else {
        cufeEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws.facturatech.co/v2/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.getCUFEFile soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefijo xsi:type="xsd:string">${prefix}</prefijo>
         <folio xsi:type="xsd:string">${folio}</folio>
      </urn:FtechAction.getCUFEFile>
   </soapenv:Body>
</soapenv:Envelope>`;
        cufeAction = 'urn:https://ws.facturatech.co/v2/pro/#FtechAction.getCUFEFile';
      }

      console.log(`[GRAVY FTECH] Descargando CUFE/CUDS para prefijo=${prefix}, folio=${folio}...`);
      let cufe = '';
      try {
        const cufeResponse = await postSoapRequest(endpointUrl, cufeAction, cufeEnvelope, cufeContentType);
        if (cufeResponse.statusCode === 200) {
          const rawCufe = extractSoapTag(cufeResponse.data, 'resourceData') || extractSoapTag(cufeResponse.data, 'downloadCUDSResult') || extractSoapTag(cufeResponse.data, 'downloadCUNEResult') || extractSoapTag(cufeResponse.data, 'code');
          if (rawCufe && /^[a-f0-9]{32,}$/i.test(rawCufe.trim())) {
            cufe = rawCufe.trim();
          }
        }
      } catch (err) {
        console.warn(`[GRAVY FTECH] Error al descargar CUFE/CUDS por SOAP (se intentará fallback regex):`, err.message);
      }

      // 4. Download signed XML
      let xmlEnvelope = '';
      let xmlAction = '';
      let xmlContentType = 'text/xml;charset=UTF-8';

      if (isNomina) {
        endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
          ? 'https://ws-nomina.facturatech.co/v1/pro/index.php'
          : 'https://ws-nomina.facturatech.co/v1/demo/index.php';

        xmlEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-nomina.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.downloadXML soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:FtechAction.downloadXML>
   </soapenv:Body>
</soapenv:Envelope>`;
        xmlAction = 'urn:https://ws-nomina.facturatech.co/v1/pro/#FtechAction.downloadXML';
        xmlContentType = 'text/xml;charset=UTF-8';
      } else if (isSupportDoc) {
        const dseNamespace = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
          ? 'urn:https://ws-dse.facturatech.co/v1/pro/'
          : 'urn:https://ws-dse.facturatech.co/v1/demo/';
        endpointUrl = (ftechEnvironment === '1' || ftechEnvironment === 'pro')
          ? 'https://ws-dse.facturatech.co/v1/pro/'
          : 'https://ws-dse.facturatech.co/v1/demo/';

        xmlEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="${dseNamespace}">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:downloadXML soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:downloadXML>
   </soapenv:Body>
</soapenv:Envelope>`;
        xmlAction = `${dseNamespace}downloadXML`;
        xmlContentType = 'text/xml;charset=UTF-8';
      } else if (isPOS) {
        xmlEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws-pos.facturatech.co/v1/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:downloadXML soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefix xsi:type="xsd:string">${prefix}</prefix>
         <number xsi:type="xsd:integer">${folio}</number>
      </urn:downloadXML>
   </soapenv:Body>
</soapenv:Envelope>`;
        xmlAction = 'urn:https://ws-pos.facturatech.co/v1/pro/#downloadXML';
      } else {
        xmlEnvelope = `<soapenv:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:urn="urn:https://ws.facturatech.co/v2/pro/">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:FtechAction.downloadXMLFile soapenv:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
         <username xsi:type="xsd:string">${ftechUsername}</username>
         <password xsi:type="xsd:string">${hashedPassword}</password>
         <prefijo xsi:type="xsd:string">${prefix}</prefijo>
         <folio xsi:type="xsd:string">${folio}</folio>
      </urn:FtechAction.downloadXMLFile>
   </soapenv:Body>
</soapenv:Envelope>`;
        xmlAction = 'urn:https://ws.facturatech.co/v2/pro/#FtechAction.downloadXMLFile';
      }

      console.log(`[GRAVY FTECH] Descargando XML firmado...`);
      let xmlContent = '';
      try {
        const xmlResponse = await postSoapRequest(endpointUrl, xmlAction, xmlEnvelope);
        if (xmlResponse.statusCode === 200) {
          const base64Xml = extractSoapTag(xmlResponse.data, 'documentBase64') || extractSoapTag(xmlResponse.data, 'resourceData');
          if (base64Xml) {
            xmlContent = Buffer.from(base64Xml, 'base64').toString('utf8');
          }
        }
      } catch (err) {
        console.warn(`[GRAVY FTECH] Error al descargar XML por SOAP (se intentará fallback documentBase64):`, err.message);
      }

      // Fallbacks if SOAP download calls returned empty but we already had documentBase64
      if (!xmlContent && documentBase64) {
        console.log(`[GRAVY FTECH] Usando documentBase64 de la respuesta de estado como xmlContent.`);
        xmlContent = Buffer.from(documentBase64, 'base64').toString('utf8');
      }
      if (!cufe && xmlContent) {
        const cufeMatch = xmlContent.match(/<[^>]*UUID[^>]*>([a-fA-F0-9]+)<\/[^>]*UUID>/i) ||
                          xmlContent.match(/<CUNE[^>]*>([a-fA-F0-9]+)<\/CUNE>/i) ||
                          xmlContent.match(/CUNE="([a-fA-F0-9]{64,96})"/i);
        if (cufeMatch) {
          cufe = cufeMatch[1];
          console.log(`[GRAVY FTECH] CUFE/CUNE extraído del XML firmado mediante regex: ${cufe}`);
        }
      }

      writeDocumentLog(docNumber, 'FACTURATECH CHECK-STATUS (ACCEPTED & DOWNLOADED)', {
        provider: 'Facturatech',
        transId,
        prefix,
        folio,
        endpointUrl,
        statusAction,
        statusEnvelope,
        statusResponseXml: statusXml,
        parsedCode: statusCode,
        parsedStatus: statusVal,
        parsedMessage: statusMsg,
        cufeAction,
        cufeEnvelope,
        extractedCufe: cufe,
        xmlAction,
        xmlEnvelope,
        extractedXmlLength: xmlContent ? xmlContent.length : 0
      });

      return res.json({
        success: true,
        status: 'aceptada',
        cufe,
        xmlContent,
        message: statusMsg || 'Documento firmado y aceptado por la DIAN.'
      });
    }

    // Catch all status
    return res.json({
      success: true,
      status: 'enviada',
      message: statusMsg || `Estado desconocido de Facturatech: ${statusVal}`
    });

  } catch (err) {
    console.error('[GRAVY FTECH] Excepción al consultar estado:', err);
    writeDocumentLog(docNumber, 'FACTURATECH CHECK-STATUS (EXCEPTION)', {
      error: err.message,
      stack: err.stack
    });
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * fetchQrCode: Fetches QR code image bytes from QR server API.
 * Falls back to null if request fails or times out.
 */
function fetchQrCode(text) {
  return new Promise((resolve) => {
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(text)}`;
      const req = https.get(url, { timeout: 3000 }, (res) => {
        res.on('error', () => {
          resolve(null);
        });
        if (res.statusCode !== 200) {
          resolve(null);
          return;
        }
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => resolve(Buffer.concat(chunks)));
      });

      req.on('error', () => resolve(null));
      req.on('timeout', () => {
        req.destroy();
        resolve(null);
      });
    } catch (_) {
      resolve(null);
    }
  });
}

/**
 * generateInvoicePdf: Generates a PDF representation (Representación Gráfica)
 * of an electronic invoice from its UBL XML content.
 * Returns a Promise<Buffer> with the PDF bytes.
 */
function generateInvoicePdf(xmlContent, filename, invoiceData) {
  return new Promise(async (resolve, reject) => {
    try {
      const stripTags = (str) => {
        return String(str || '').replace(/<[^>]*>/g, '').trim();
      };

      const fixUtf8Mojibake = (str) => {
        if (!str || typeof str !== 'string') return str || '';
        if (/[\xC2\xC3]|Ã|Â|â|œ/i.test(str)) {
          try {
            const fixed = Buffer.from(str, 'latin1').toString('utf8');
            if (fixed && !fixed.includes('\uFFFD')) return fixed;
          } catch (_) {}
        }
        return str;
      };

      // Decode if base64
      let rawXml = String(xmlContent || '');
      if (rawXml.startsWith('PD94bWwg') || (!rawXml.includes('<') && rawXml.length > 50)) {
        try {
          rawXml = Buffer.from(rawXml, 'base64').toString('utf8');
        } catch (_) {}
      }

      // Clean XML of extensions and signatures to avoid false matches on metadata tags
      const cleanXml = rawXml
        .replace(/<(?:[a-zA-Z0-9_-]+:)?UBLExtensions>[\s\S]*?<\/(?:[a-zA-Z0-9_-]+:)?UBLExtensions>/gi, '')
        .replace(/<(?:[a-zA-Z0-9_-]+:)?Signature>[\s\S]*?<\/(?:[a-zA-Z0-9_-]+:)?Signature>/gi, '');

      const getTag = (tag) => {
        const regex = new RegExp(`<(?:[a-zA-Z0-9_-]+:)?${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/(?:[a-zA-Z0-9_-]+:)?${tag}>`, 'i');
        const m = cleanXml.match(regex);
        return m ? stripTags(m[1].trim().replace(/<!\[CDATA\[(.*?)\]\]>/gs, '$1')) : '';
      };

      const extractField = (party, tag) => {
        const regex = new RegExp(`<(?:[a-zA-Z0-9_-]+:)?${party}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/(?:[a-zA-Z0-9_-]+:)?${party}>`, 'i');
        const partyMatch = cleanXml.match(regex);
        if (!partyMatch) return '';
        const innerXml = partyMatch[1];
        const fieldRegex = new RegExp(`<(?:[a-zA-Z0-9_-]+:)?${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/(?:[a-zA-Z0-9_-]+:)?${tag}>`, 'i');
        const fieldMatch = innerXml.match(fieldRegex);
        return fieldMatch ? stripTags(fieldMatch[1]) : '';
      };

      let docId, issueDate, issueTime, cufe, docTypeLabel;
      let supplierName, supplierNit, supplierAddress, supplierPhone, supplierEmail;
      let customerName, customerNit, customerAddress, customerPhone, customerEmail;
      let payableAmount, taxAmount, lineExtension;
      let lines = [];

      let cajero = 'Admin';
      let paymentMethod = 'EFECTIVO';
      let dueDate = '';
      let creditDays = 0;
      let received = 0;
      let change = 0;
      let companyLogo = '';
      let resolutionName = 'DOCUMENTO EQUIVALENTE DE VENTA';
      let resolutionDesc = '';
      let resolutionNumber = '';
      let resolutionDate = '';
      let resolutionExpiry = '';
      let resolutionRangeFrom = '';
      let resolutionRangeTo = '';
      let resolutionPrefix = '';

      if (invoiceData) {
        docId = invoiceData.docId || filename;
        issueDate = invoiceData.issueDate || '';
        issueTime = invoiceData.issueTime || '';
        cufe = invoiceData.cufe || 'No disponible';
        supplierName = invoiceData.supplierName || '';
        supplierNit = invoiceData.supplierNit || '';
        supplierAddress = invoiceData.supplierAddress || '';
        supplierPhone = invoiceData.supplierPhone || '';
        supplierEmail = invoiceData.supplierEmail || '';
        customerName = invoiceData.customerName || '';
        customerNit = invoiceData.customerNit || '';
        customerAddress = invoiceData.customerAddress || '';
        customerPhone = invoiceData.customerPhone || '';
        customerEmail = invoiceData.customerEmail || '';
        payableAmount = invoiceData.payableAmount || 0;
        
        cajero = invoiceData.cajero || 'Admin';
        paymentMethod = invoiceData.paymentMethod || 'EFECTIVO';
        dueDate = invoiceData.dueDate || invoiceData.due_date || '';
        creditDays = parseInt(invoiceData.creditDays || invoiceData.credit_days || 0, 10) || 0;
        received = invoiceData.received || 0;
        change = invoiceData.change || 0;
        companyLogo = invoiceData.companyLogo || '';
        resolutionName = invoiceData.resolutionName || 'Factura de Venta POS';
        resolutionDesc = invoiceData.resolutionDesc || '';
        resolutionNumber = invoiceData.resolutionNumber || '';
        resolutionDate = invoiceData.resolutionDate || '';
        resolutionExpiry = invoiceData.resolutionExpiry || '';
        resolutionRangeFrom = invoiceData.resolutionRangeFrom || '';
        resolutionRangeTo = invoiceData.resolutionRangeTo || '';
        resolutionPrefix = invoiceData.resolutionPrefix || '';

        lineExtension = 0;
        taxAmount = 0;
        lines = (invoiceData.lines || []).map(l => {
          const lineGross = (l.qty || 0) * (l.unitPrice || 0);
          const lineSubtotal = l.subtotal != null ? Number(l.subtotal) : Math.max(0, lineGross - (l.discountAmount || 0));
          const lineIva = l.ivaAmount != null ? Number(l.ivaAmount) : ((l.lineTotal || 0) - lineSubtotal - (l.incAmount || 0) - (l.bagTaxAmount || 0) - (l.otherTaxAmount || 0));
          lineExtension += lineSubtotal;
          taxAmount += Math.max(0, lineIva);
          return {
            desc: l.desc || '',
            code: l.code || '—',
            qty: l.qty || 0,
            unitPrice: l.unitPrice || 0,
            subtotal: lineSubtotal,
            lineTotal: l.lineTotal || 0,
            ivaRate: l.ivaRate || 0,
            ivaAmount: Math.max(0, lineIva),
            discountPct: l.discountPct || 0,
            discountAmount: l.discountAmount || 0,
            incRate: l.incRate || 0,
            incAmount: l.incAmount || 0,
            bagTaxPerUnit: l.bagTaxPerUnit || 0,
            bagTaxAmount: l.bagTaxAmount || 0,
            otherTaxRate: l.otherTaxRate || 0,
            otherTaxAmount: l.otherTaxAmount || 0,
            unitCode: l.unitCode || '94'
          };
        });
        
        const rawUpperName = String(filename || '').toUpperCase();
        const rawUpperDocId = String((invoiceData && invoiceData.docId) || '').toUpperCase();
        const isPosDS = !!((invoiceData && (invoiceData.isDS || invoiceData.docType === 'DS')) || rawUpperName.includes('DS') || rawUpperDocId.includes('DS'));
        const isPosNDS = !isPosDS && !!((invoiceData && (invoiceData.isNDS || invoiceData.docType === 'NDS')) || rawUpperName.includes('NDS') || rawUpperDocId.includes('NDS'));
        const isNC = !isPosNDS && rawUpperName.includes('NC');
        const isND = !isPosNDS && rawUpperName.includes('ND');
        const isPOS = !isPosDS && !isPosNDS && !isNC && !isND && !!((invoiceData && (invoiceData.isPOS || invoiceData.docType === 'POS')) || rawUpperName.includes('POS') || rawUpperDocId.includes('DPOS'));
        docTypeLabel = isPosNDS 
          ? 'Nota de Ajuste al Documento Soporte Electrónico' 
          : isPosDS 
          ? 'Documento electrónico de soporte para no obligados a facturar' 
          : isNC 
          ? 'Nota Crédito' 
          : isND 
          ? 'Nota Débito' 
          : 'Factura Electrónica de Venta';
      } else {
        docId       = getTag('ID') || filename;
        if (docId.includes('://') || docId.length > 50) {
          docId = filename;
        }
        issueDate   = getTag('IssueDate') || '';
        issueTime   = getTag('IssueTime') || '';
        cufe        = getTag('UUID') || 'No disponible';
        
        const docTypeRaw  = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?InvoiceTypeCode(?:\s[^>]*)?>(.*?)<\/(?:[a-zA-Z0-9_-]+:)?InvoiceTypeCode>/i);
        const docTypeCode = docTypeRaw ? stripTags(docTypeRaw[1].trim()) : '';
        const rawUpperName2 = String(filename || '').toUpperCase();
        const isXmlDS = docTypeCode === '05' || rawUpperName2.includes('DS');
        const isXmlNDS = docTypeCode === '95' || rawUpperName2.includes('NDS');
        docTypeLabel = isXmlNDS
          ? 'Nota de Ajuste al Documento Soporte Electrónico'
          : isXmlDS
          ? 'Documento electrónico de soporte para no obligados a facturar'
          : docTypeCode === '01' 
          ? 'Factura Electrónica de Venta' 
          : docTypeCode === '91' 
          ? 'Nota Crédito' 
          : docTypeCode === '92' 
          ? 'Nota Débito' 
          : 'Documento Electrónico';

        supplierName = extractField('AccountingSupplierParty', 'RegistrationName') || extractField('AccountingSupplierParty', 'Name');
        supplierNit = extractField('AccountingSupplierParty', 'CompanyID');
        supplierEmail = extractField('AccountingSupplierParty', 'ElectronicMail');
        supplierPhone = extractField('AccountingSupplierParty', 'Telephone');
        supplierAddress = extractField('AccountingSupplierParty', 'Line') || extractField('AccountingSupplierParty', 'AddressLine');

        customerName = extractField('AccountingCustomerParty', 'RegistrationName') || extractField('AccountingCustomerParty', 'Name');
        customerNit = extractField('AccountingCustomerParty', 'CompanyID');
        customerEmail = extractField('AccountingCustomerParty', 'ElectronicMail');
        customerPhone = extractField('AccountingCustomerParty', 'Telephone');
        customerAddress = extractField('AccountingCustomerParty', 'Line') || extractField('AccountingCustomerParty', 'AddressLine');

        const xmlPayableAmount = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?PayableAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?PayableAmount>/i);
        payableAmount = xmlPayableAmount ? parseFloat(stripTags(xmlPayableAmount[1])) : 0;
        
        const xmlTaxAmount = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?TaxTotal>[\s\S]*?<(?:[a-zA-Z0-9_-]+:)?TaxAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?TaxAmount>/i);
        taxAmount = xmlTaxAmount ? parseFloat(stripTags(xmlTaxAmount[1])) : 0;
        
        const xmlLineExtension = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?LegalMonetaryTotal>[\s\S]*?<(?:[a-zA-Z0-9_-]+:)?LineExtensionAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?LineExtensionAmount>/i);
        lineExtension = xmlLineExtension ? parseFloat(stripTags(xmlLineExtension[1])) : 0;

        const authMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?InvoiceAuthorization[^>]*(?:Auto-habilitacion)?>([0-9]+)<\/(?:[a-zA-Z0-9_-]+:)?InvoiceAuthorization>/i);
        resolutionNumber = authMatch ? authMatch[1] : '';
        const startMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?StartDate[^>]*>([^<]+)<\/(?:[a-zA-Z0-9_-]+:)?StartDate>/i);
        resolutionDate = startMatch ? stripTags(startMatch[1]) : '';
        const endMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?EndDate[^>]*>([^<]+)<\/(?:[a-zA-Z0-9_-]+:)?EndDate>/i);
        resolutionExpiry = endMatch ? stripTags(endMatch[1]) : '';
        const fromMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?From[^>]*>([0-9]+)<\/(?:[a-zA-Z0-9_-]+:)?From>/i);
        resolutionRangeFrom = fromMatch ? fromMatch[1] : '';
        const toMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?To[^>]*>([0-9]+)<\/(?:[a-zA-Z0-9_-]+:)?To>/i);
        resolutionRangeTo = toMatch ? toMatch[1] : '';
        const prefixMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?Prefix[^>]*>([^<]*)<\/(?:[a-zA-Z0-9_-]+:)?Prefix>/i);
        resolutionPrefix = prefixMatch ? stripTags(prefixMatch[1]) : '';

        const linePattern = /<(?:[a-zA-Z0-9_-]+:)?(?:Invoice|CreditNote|DebitNote)Line>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?(?:Invoice|CreditNote|DebitNote)Line>/gi;
        let lineMatch;
        while ((lineMatch = linePattern.exec(cleanXml)) !== null) {
          const lineXml = lineMatch[1];
          let rawDesc = '';
          const itemMatch = lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?Item[\s>]([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?Item>/i);
          if (itemMatch) {
            const itemDescMatch = itemMatch[1].match(/<(?:[a-zA-Z0-9_-]+:)?Description[^>]*>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?Description>/i);
            if (itemDescMatch) rawDesc = itemDescMatch[1];
          }
          if (!rawDesc) {
            const nonPeriodLine = lineXml.replace(/<(?:[a-zA-Z0-9_-]+:)?InvoicePeriod[\s>][\s\S]*?<\/(?:[a-zA-Z0-9_-]+:)?InvoicePeriod>/gi, '');
            const fallbackDescMatch = nonPeriodLine.match(/<(?:[a-zA-Z0-9_-]+:)?Description[^>]*>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?Description>/i);
            rawDesc = (fallbackDescMatch || [])[1] || '';
          }
          const desc = fixUtf8Mojibake(stripTags(rawDesc));
          const qty = parseFloat(stripTags((lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?(?:Invoiced|Credited|Debited)Quantity(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?(?:Invoiced|Credited|Debited)Quantity>/i) || [])[1] || '0'));
          const unitPrice = parseFloat(stripTags((lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?PriceAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?PriceAmount>/i) || [])[1] || '0'));
          const lineTotal = parseFloat(stripTags((lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?LineExtensionAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?LineExtensionAmount>/i) || [])[1] || '0'));
          const ivaRate = parseFloat(stripTags((lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?Percent>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?Percent>/i) || [])[1] || '0'));
          
          const codeMatch = lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?(?:SellersItemIdentification|StandardItemIdentification|ModelName)>[\s\S]*?<(?:[a-zA-Z0-9_-]+:)?ID[^>]*>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?ID>/i);
          const code = codeMatch ? stripTags(codeMatch[1]) : '—';
          
          if (desc) lines.push({ desc, code, qty, unitPrice, lineTotal, ivaRate });
        }
      }

      if (!dueDate) {
        const xmlDueDate = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?(?:PaymentDueDate|DueDate)(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?(?:PaymentDueDate|DueDate)>/i);
        dueDate = xmlDueDate ? stripTags(xmlDueDate[1]).trim() : (getTag('PaymentDueDate') || getTag('DueDate') || issueDate || '');
      }
      if (!creditDays) {
        const xmlDuration = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?DurationMeasure(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?DurationMeasure>/i);
        creditDays = xmlDuration ? (parseInt(stripTags(xmlDuration[1]).trim(), 10) || 0) : 0;
      }
      if (!creditDays && dueDate && issueDate) {
        try {
          const d1 = new Date(issueDate.slice(0, 10) + 'T00:00:00');
          const d2 = new Date(dueDate.slice(0, 10) + 'T00:00:00');
          const diff = Math.round((d2 - d1) / 86400000);
          if (diff > 0) creditDays = diff;
        } catch (_) {}
      }

      const xmlPayMeansId = cleanXml.match(/<cac:PaymentMeans>[\s\S]*?<(?:[a-zA-Z0-9_-]+:)?ID(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?ID>/i);
      const rawPayMeansId = xmlPayMeansId ? stripTags(xmlPayMeansId[1]).trim() : '';

      const isCredit = (rawPayMeansId === '2') ||
                       (invoiceData && (invoiceData.paymentForm === '2' || String(invoiceData.paymentForm).toUpperCase() === 'CREDITO' || String(invoiceData.paymentMethod).toUpperCase() === 'CREDITO')) ||
                       (String(paymentMethod).toUpperCase() === 'CREDITO') ||
                       (creditDays > 0) ||
                       (dueDate && issueDate && dueDate.slice(0, 10) > issueDate.slice(0, 10));

      const fmt = (n) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n || 0);

      // --- Build PDF ---
      const isPosReceipt = !!(invoiceData && (invoiceData.isPOS || invoiceData.docType === 'POS')) || xmlContent.includes('PuntoVenta') || filename.toUpperCase().includes('POS') || xmlContent.includes('languageLocaleID="PuntoVenta"');
      
      let doc;
      let posTotalInc = 0;
      let posTotalBag = 0;
      let posTotalOther = 0;
      let posTotalDiscount = 0;
      let totalCantidades = 0;
      let signatureVal = '';
      let certDateStr = '';
      if (isPosReceipt) {
        // Group taxes by rate to compute base and tax totals
        const taxGroups = {};
        let posLineDiscount = 0;
        lines.forEach(line => {
          const isIncLine = (line.incAmount > 0 || line.incRate > 0);
          const lineSub = line.subtotal != null ? line.subtotal : ((line.qty || 0) * (line.unitPrice || 0));
          const lineIva = line.ivaAmount != null ? line.ivaAmount : Math.max(0, (line.lineTotal || 0) - lineSub - (line.incAmount || 0) - (line.bagTaxAmount || 0) - (line.otherTaxAmount || 0));
          if (!isIncLine) {
            const rate = line.ivaRate || 0;
            if (!taxGroups[rate]) {
              taxGroups[rate] = { base: 0, tax: 0 };
            }
            taxGroups[rate].base += lineSub;
            taxGroups[rate].tax += lineIva;
          }
          posTotalInc += (line.incAmount || 0);
          posTotalBag += (line.bagTaxAmount || 0);
          posTotalOther += (line.otherTaxAmount || 0);
          posLineDiscount += (line.discountAmount || 0);
        });
        const posGlobalDiscount = (invoiceData && invoiceData.discountAmount) || 0;
        posTotalDiscount = posLineDiscount + posGlobalDiscount;
        totalCantidades = lines.reduce((acc, l) => acc + Number(l.qty || 0), 0);

        // Extract Digital Signature & Certification Date from signed XML
        const sigMatch = rawXml.match(/<(?:[a-zA-Z0-9_-]+:)?SignatureValue(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?SignatureValue>/i);
        signatureVal = sigMatch ? sigMatch[1].replace(/\s+/g, '').trim() : '';
        const signingTimeMatch = rawXml.match(/<(?:[a-zA-Z0-9_-]+:)?SigningTime(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?SigningTime>/i);
        certDateStr = (invoiceData && invoiceData.certificationDate) || (signingTimeMatch ? signingTimeMatch[1].trim() : '') || (issueDate ? `${issueDate.slice(0, 10)}T${(issueTime || '12:00:00').slice(0, 8)}` : '');

        // Compute page height dynamically
        const itemHeight = 42;
        const taxGroupsCount = Object.keys(taxGroups).length;
        const extraRows = (posTotalDiscount > 0 ? 24 : 0) + (posTotalInc > 0 ? 24 : 0) + (posTotalBag > 0 ? 24 : 0) + (posTotalOther > 0 ? 24 : 0) + (signatureVal ? 55 : 0);
        const baseHeight = 720 + extraRows + (taxGroupsCount * 11) + (companyLogo ? 55 : 0) + (isCredit ? 25 : 0);
        const pageHeight = baseHeight + (lines.length * itemHeight);
        
        doc = new PDFDocument({ margin: 10, size: [226, pageHeight] });
      } else {
        doc = new PDFDocument({ margin: 40, size: 'LETTER' });
      }

      const buffers = [];
      doc.on('data', (chunk) => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      if (isPosReceipt) {
        const W = 206; // 226 - 20 (margins)
        const L = 10;
        let y = 10;

        // --- Logo ---
        if (companyLogo) {
          try {
            const base64Data = companyLogo.replace(/^data:image\/\w+;base64,/, "");
            const logoBuffer = Buffer.from(base64Data, 'base64');
            doc.image(logoBuffer, L + (W - 50) / 2, y, { width: 50 });
            y += 55;
          } catch (logoErr) {
            console.warn("[ORCHESTRATOR] Error rendering company logo:", logoErr.message);
          }
        }

        const drawCentered = (txt, fontName, fontSize, colorHex = '#000000', gap = 2.5) => {
          const s = String(txt || '').trim();
          if (!s) return;
          doc.fillColor(colorHex).font(fontName).fontSize(fontSize);
          const h = doc.heightOfString(s, { width: W, align: 'center' });
          doc.text(s, L, y, { width: W, align: 'center' });
          y += h + gap;
        };

        // --- Company info (Supplier) ---
        drawCentered(supplierName || 'Razón Social Emisor', 'Helvetica-Bold', 10, '#000000', 3);
        drawCentered(`NIT: ${supplierNit}`, 'Helvetica', 8.5, '#000000', 2);
        const supplierTaxRegime = (invoiceData && invoiceData.supplierTaxRegime) || extractField('AccountingSupplierParty', 'TaxLevelCode') || '';
        if (supplierTaxRegime) {
          drawCentered(supplierTaxRegime, 'Helvetica-Bold', 7.5, '#1F2937', 2.5);
        }
        if (supplierAddress) {
          drawCentered(supplierAddress, 'Helvetica', 8.5, '#000000', 2);
        }
        if (supplierPhone) {
          drawCentered(`Teléfono: ${supplierPhone}`, 'Helvetica', 8.5, '#000000', 4);
        }

        // Solid Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        y += 6;

        // Document Info
        drawCentered(docTypeLabel.toUpperCase(), 'Helvetica-Bold', 9, '#000000', 2.5);
        drawCentered(docId, 'Helvetica-Bold', 9, '#000000', 4);

        // Solid Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        y += 6;

        // --- Transaction Info ---
        const cajaLabel = (invoiceData && invoiceData.caja) || 'Principal';
        const turnoLabel = (invoiceData && invoiceData.turno) || '—';
        const condPagoLabel = isCredit ? 'CRÉDITO' : 'CONTADO';
        doc.font('Helvetica').fontSize(8)
           .text(`Caja: ${cajaLabel}  |  Turno: ${turnoLabel}`, L, y)
           .text(`Fecha: ${issueDate} ${(issueTime || '').slice(0, 5)}  |  ${condPagoLabel}`, L, y + 10)
           .text(`Cajero: ${cajero}`, L, y + 20)
           .text(`Cliente: ${customerName}`, L, y + 30)
           .text(`NIT/C.C: ${customerNit}`, L, y + 40);
        y += 52;

        // Solid Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        y += 6;

        // --- Items Table Header ---
        doc.font('Helvetica-Bold').fontSize(8.5);
        doc.text('REG  DETALLE', L, y)
           .text('TOTAL', L, y, { width: W, align: 'right' });
        y += 11;

        // Dashed Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).dash(2, { space: 2 }).stroke().undash();
        y += 6;

        const mapUnitLabel = (u) => {
          const s = String(u || '94').toUpperCase();
          if (s === '94' || s === 'EA' || s === 'UND') return 'UN';
          if (s === 'KGM' || s === 'KG') return 'kg';
          if (s === 'GRM' || s === 'GR') return 'gr';
          if (s === 'LTR' || s === 'LT') return 'lt';
          if (s === 'MTR' || s === 'MT') return 'mt';
          if (s === 'BX' || s === 'CJ') return 'CJ';
          return s;
        };

        // --- Items Table Rows ---
        lines.forEach((line, idx) => {
          const regNo = String(idx + 1).padStart(3, '0');
          // Description line
          doc.font('Helvetica-Bold').fontSize(8)
             .text(`${regNo}  ${line.desc}`, L, y, { width: W });
          y += 11;
          
          // Code & tax line
          const codeVal = line.code || '—';
          const taxTags = [`IVA: ${line.ivaRate || 0}%`];
          if (line.incRate > 0 || line.incAmount > 0) taxTags.push(`INC: ${line.incRate || 8}%`);
          if (line.bagTaxAmount > 0) taxTags.push(`Bolsa: ${fmt(line.bagTaxAmount)}`);
          if (line.discountAmount > 0) taxTags.push(`Dcto: -${fmt(line.discountAmount)}`);
          doc.font('Helvetica').fontSize(7.5).fillColor('#4B5563')
             .text(`Cód: ${codeVal} | ${taxTags.join(' | ')}`, L, y);
          y += 10;

          // Qty x Price and Line Total
          const uLabel = mapUnitLabel(line.unitCode);
          const qtyText = `${line.qty} ${uLabel} x ${fmt(line.unitPrice)}`;
          doc.font('Helvetica').fontSize(8).fillColor('#000000')
             .text(qtyText, L, y);
          doc.font('Helvetica-Bold')
             .text(fmt(line.lineTotal), L, y, { width: W, align: 'right' });
          y += 13;
        });

        // Dashed Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).dash(2, { space: 2 }).stroke().undash();
        y += 6;

        // --- Totals ---
        const drawTotalLine = (label, value, isBold = false) => {
          doc.font(isBold ? 'Helvetica-Bold' : 'Helvetica').fontSize(isBold ? 9.5 : 8.5)
             .text(label, L, y)
             .text(value, L, y, { width: W, align: 'right' });
          y += isBold ? 12 : 11;
        };
        if (posTotalDiscount > 0) {
          drawTotalLine('Subtotal Bruto:', fmt(lineExtension + posTotalDiscount));
          drawTotalLine('Dscto Promoción:', `-${fmt(posTotalDiscount)}`);
        }
        drawTotalLine('TOTAL SIN IVA:', fmt(lineExtension));
        drawTotalLine('IVA:', fmt(taxAmount));
        if (posTotalInc > 0) drawTotalLine('IMPOCONSUMO:', fmt(posTotalInc));
        if (posTotalBag > 0) drawTotalLine('Imp. Bolsas Plásticas:', fmt(posTotalBag));
        if (posTotalOther > 0) drawTotalLine('ICUI / IBUA:', fmt(posTotalOther));
        drawTotalLine('TOTAL:', fmt(payableAmount), true);
        doc.font('Helvetica').fontSize(7.5).fillColor('#374151')
           .text('Total Registros:', L, y)
           .text(String(lines.length).padStart(4, '0'), L, y, { width: W, align: 'right' });
        y += 10;
        doc.text('Total Cantidades:', L, y)
           .text(Number(totalCantidades).toFixed(3), L, y, { width: W, align: 'right' });
        y += 12;
        doc.fillColor('#000000');
        
        // Dashed Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).dash(2, { space: 2 }).stroke().undash();
        y += 6;

        // --- Tax Breakdown ---
        const taxGroups = {};
        lines.forEach(line => {
          const isIncLine = (line.incAmount > 0 || line.incRate > 0);
          if (isIncLine) return;
          const rate = line.ivaRate || 0;
          if (!taxGroups[rate]) {
            taxGroups[rate] = { base: 0, tax: 0 };
          }
          const lineSub = line.subtotal != null ? line.subtotal : ((line.qty || 0) * (line.unitPrice || 0));
          const lineIva = line.ivaAmount != null ? line.ivaAmount : Math.max(0, (line.lineTotal || 0) - lineSub - (line.incAmount || 0) - (line.bagTaxAmount || 0) - (line.otherTaxAmount || 0));
          taxGroups[rate].base += lineSub;
          taxGroups[rate].tax += lineIva;
        });

        doc.font('Helvetica-Bold').fontSize(8)
           .text('INFORMACIÓN TRIBUTARIA', L, y, { width: W, align: 'center' });
        y += 11;
        doc.font('Helvetica-Bold').fontSize(7.5)
           .text('Tarifa', L, y)
           .text('Base', L + W * 0.35, y, { width: W * 0.3, align: 'right' })
           .text('Valor', L + W * 0.65, y, { width: W * 0.35, align: 'right' });
        y += 10;
        doc.font('Helvetica').fontSize(7.5);
        for (const rate of Object.keys(taxGroups).map(Number).sort((a,b)=>a-b)) {
          const group = taxGroups[rate];
          const lbl = rate === 0 ? 'Vta Exc (0%)' : `Vta ${rate}%`;
          doc.text(lbl, L, y)
             .text(fmt(group.base), L + W * 0.35, y, { width: W * 0.3, align: 'right' })
             .text(fmt(group.tax), L + W * 0.65, y, { width: W * 0.35, align: 'right' });
          y += 10;
        }
        if (posTotalInc > 0) {
          const incBase = lines.reduce((a, l) => a + ((l.incAmount > 0 || l.incRate > 0) ? (l.subtotal || 0) : 0), 0);
          doc.text('Impoconsumo', L, y)
             .text(fmt(incBase), L + W * 0.35, y, { width: W * 0.3, align: 'right' })
             .text(fmt(posTotalInc), L + W * 0.65, y, { width: W * 0.35, align: 'right' });
          y += 10;
        }
        if (posTotalBag > 0) {
          doc.text('INC Bolsas', L, y)
             .text(fmt(0), L + W * 0.35, y, { width: W * 0.3, align: 'right' })
             .text(fmt(posTotalBag), L + W * 0.65, y, { width: W * 0.35, align: 'right' });
          y += 10;
        }
        if (posTotalOther > 0) {
          doc.text('ICUI / IBUA', L, y)
             .text('—', L + W * 0.35, y, { width: W * 0.3, align: 'right' })
             .text(fmt(posTotalOther), L + W * 0.65, y, { width: W * 0.35, align: 'right' });
          y += 10;
        }

        // Solid Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        y += 6;

        // --- Payment Details ---
        const payCode = (invoiceData && invoiceData.paymentDianCode) || '10';
        doc.font('Helvetica').fontSize(8)
           .text('Medio Pago:', L, y)
           .text(isCredit ? 'Crédito' : `${payCode} ${paymentMethod}`, L, y, { width: W, align: 'right' });
        y += 11;
        if (isCredit) {
          doc.text('Vence:', L, y)
             .text(dueDate ? dueDate.slice(0, 10) : issueDate.slice(0, 10), L, y, { width: W, align: 'right' });
          y += 11;
          if (creditDays > 0) {
            doc.text('Plazo:', L, y)
               .text(`${creditDays} días`, L, y, { width: W, align: 'right' });
            y += 11;
          }
        }
        doc.text('Recibido:', L, y)
           .text(fmt(received), L, y, { width: W, align: 'right' });
        y += 11;
        doc.font('Helvetica-Bold')
           .text('Vueltas:', L, y)
           .text(fmt(change), L, y, { width: W, align: 'right' });
        y += 14;

        // Solid Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        y += 6;

        // --- Resolution and legal info ---
        const swName = (invoiceData && invoiceData.softwareName) || 'GRAVY POS';
        const swMaker = (invoiceData && invoiceData.softwareManufacturerCompany) || 'JULIAN ESPINOSA ARRUBLA';
        const swMakerNit = (invoiceData && invoiceData.softwareManufacturerNit) || '1130636393-2';
        const isFtech = (invoiceData && invoiceData.einvoiceMethod === 'facturatech');
        const provLabel = isFtech
          ? 'Proveedor Tecnológico: CADENA S.A. NIT 890.930.534-0'
          : `Proveedor Tecnológico (Software Propio): ${supplierName} NIT ${supplierNit}`;

        drawCentered(resolutionName, 'Helvetica-Bold', 8, '#000000', 3);
        if (resolutionNumber) {
          let monthsStr = '';
          if (resolutionDate && resolutionExpiry) {
            try {
              const d1 = new Date(resolutionDate);
              const d2 = new Date(resolutionExpiry);
              const m = (d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth());
              if (m > 0) monthsStr = ` - ${m} meses`;
            } catch (_) {}
          }
          drawCentered(`Autorización Numeración Facturación No. ${resolutionNumber}`, 'Helvetica', 7, '#4B5563', 2);
          drawCentered(`Vigente desde ${resolutionDate} hasta ${resolutionExpiry}${monthsStr}`, 'Helvetica', 7, '#4B5563', 2);
          const rPrefix = resolutionPrefix ? resolutionPrefix + ' ' : '';
          drawCentered(`Numeración: AUTORIZADA | Prefijo ${rPrefix}del ${resolutionRangeFrom} al ${resolutionRangeTo}`, 'Helvetica', 7, '#4B5563', 3);
        }
        drawCentered(`Software: ${swName}`, 'Helvetica', 7, '#4B5563', 2);
        drawCentered(`Fabricante: ${swMaker} (NIT ${swMakerNit})`, 'Helvetica', 7, '#4B5563', 2);
        drawCentered(provLabel, 'Helvetica', 7, '#4B5563', 5);

        // Solid Line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        y += 6;

        // --- QR Code ---
        let qrBuffer = null;
        if (cufe && cufe !== 'No disponible') {
          const qrUrlText = `https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=${cufe}`;
          qrBuffer = await fetchQrCode(qrUrlText);
        } else {
          const qrUrlText = `Num: ${docId} | Nit: ${supplierNit} | Cliente: ${customerNit} | Total: ${payableAmount} | CUFE: Temporal`;
          qrBuffer = await fetchQrCode(qrUrlText);
        }

        if (qrBuffer) {
          try {
            doc.image(qrBuffer, L + (W - 100) / 2, y, { width: 100, height: 100 });
            y += 105;
          } catch (qrErr) {
            console.warn("[ORCHESTRATOR] Error rendering QR code image:", qrErr.message);
          }
        }

        // --- CUFE / CUDE, Certification Date & Digital Signature ---
        doc.fillColor('#000000').font('Helvetica-Bold').fontSize(7.5)
           .text('CUDE:', L, y, { width: W, align: 'center' });
        y += 10;
        doc.font('Helvetica').fontSize(6)
            .text(cufe, L, y, { width: W, align: 'center' });
        y += 18;
        if (certDateStr) {
          doc.font('Helvetica').fontSize(6.5).fillColor('#374151')
             .text(`Fecha de certificación: ${certDateStr}`, L, y, { width: W, align: 'center' });
          y += 10;
        }
        if (signatureVal) {
          const sigShort = signatureVal.length > 140 ? `${signatureVal.slice(0, 140)}...` : signatureVal;
          doc.font('Helvetica').fontSize(5.5).fillColor('#4B5563')
             .text(`Firma digital: ${sigShort}`, L, y, { width: W, align: 'center' });
        }

        doc.end();
            } else {
        // --- High-fidelity minimalist black & white layout matching FE4.pdf ---
        // Generates the comprehensive legal Colombian invoice format
        const W     = doc.page.width - 60; // 552pt usable width for Letter size (612x792)
        const L     = 30; // left margin
        let y       = 30; // top margin

        // DV calculation helper
        const calcularDV = (nit) => {
          const cleanNit = String(nit || '').replace(/[^0-9]/g, '');
          if (!cleanNit) return '';
          const pesos = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
          let suma = 0;
          const len = cleanNit.length;
          for (let i = 0; i < len; i++) {
            const digito = parseInt(cleanNit.charAt(len - 1 - i), 10);
            suma += digito * pesos[i];
          }
          const residuo = suma % 11;
          return String(residuo > 1 ? 11 - residuo : residuo);
        };

        // Address parser helper to separate main address from city/department
        const parseAddress = (addr) => {
          const parts = String(addr || '').split(',');
          if (parts.length >= 3) {
            const mainAddr = parts.slice(0, parts.length - 2).join(',').trim();
            const city = parts[parts.length - 2].trim();
            const dept = parts[parts.length - 1].trim();
            return { mainAddr, cityDept: `${city}, ${dept}` };
          } else if (parts.length === 2) {
            return { mainAddr: parts[0].trim(), cityDept: parts[1].trim() };
          }
          return { mainAddr: addr, cityDept: '' };
        };

        const loadProductSpecs = (codes) => {
          return new Promise((res) => {
            if (!codes || !codes.length) return res({});
            try {
              const sqlite3 = require('sqlite3').verbose();
              const db = new sqlite3.Database(path.join(BASE_DIR, 'pb_data', 'data.db'), sqlite3.OPEN_READONLY);
              const placeholders = codes.map(() => '?').join(',');
              db.all(`SELECT code, unit, largo_cm, ancho_cm, und_empaque, peso_bruto FROM products WHERE code IN (${placeholders})`, codes, (err, rows) => {
                db.close();
                if (err || !rows) return res({});
                const specs = {};
                rows.forEach(r => {
                  specs[r.code] = {
                    unit: r.unit || 'ZZ',
                    largoCm: r.largo_cm || 0,
                    anchoCm: r.ancho_cm || 0,
                    undEmpaque: r.und_empaque || 0,
                    pesoBruto: r.peso_bruto || 0
                  };
                });
                res(specs);
              });
            } catch (_) {
              res({});
            }
          });
        };

        const getLineEquivalences = (qty, spec) => {
          if (!spec) {
            return { m2: 0, cajas: 0, unidades: qty, pesoKg: 0 };
          }
          const largoCm = spec.largoCm || 0;
          const anchoCm = spec.anchoCm || 0;
          const undEmpaque = spec.undEmpaque || 0;
          const pesoBruto = spec.pesoBruto || 0;
          const unit = spec.unit || 'ZZ';
          
          const areaPorFicha = (largoCm * anchoCm) / 10000;
          const areaPorCaja = areaPorFicha * undEmpaque;
          
          let qtyInM2 = 0;
          if (unit === 'MTK' || unit === 'M2') {
            qtyInM2 = qty;
          } else if (unit === 'CJ') {
            qtyInM2 = qty * areaPorCaja;
          } else {
            qtyInM2 = qty * areaPorFicha;
          }
          
          const m2 = qtyInM2;
          const cajas = areaPorCaja > 0 ? (qtyInM2 / areaPorCaja) : 0;
          const unidades = areaPorFicha > 0 ? (qtyInM2 / areaPorFicha) : qty;
          const pesoKg = cajas * pesoBruto;
          
          return { m2, cajas, unidades, pesoKg };
        };

        // SQLite settings loader
        const getSettingFromDb = (key) => {
          return new Promise((res) => {
            try {
              const sqlite3 = require('sqlite3').verbose();
              const db = new sqlite3.Database(path.join(BASE_DIR, 'pb_data', 'data.db'), sqlite3.OPEN_READONLY);
              db.get("SELECT value FROM settings WHERE key = ?", [key], (err, row) => {
                db.close();
                if (err || !row) res('');
                else res(row.value);
              });
            } catch (_) {
              res('');
            }
          });
        };

        const getCompanyCityDept = () => {
          return new Promise((res) => {
            try {
              const sqlite3 = require('sqlite3').verbose();
              const db = new sqlite3.Database(path.join(BASE_DIR, 'pb_data', 'data.db'), sqlite3.OPEN_READONLY);
              db.get("SELECT tp.city, tp.department FROM settings s JOIN third_parties tp ON s.value = tp.id WHERE s.key = 'company_third_party_id'", (err, row) => {
                db.close();
                if (err || !row || (!row.city && !row.department)) {
                  res('Cali, Valle del Cauca');
                } else {
                  const c = row.city || 'Cali';
                  const d = row.department || 'Valle del Cauca';
                  res(`${c}, ${d}`);
                }
              });
            } catch (_) {
              res('Cali, Valle del Cauca');
            }
          });
        };

        // Fetch configurable texts from settings
        let configHeader = invoiceData && invoiceData.headerText;
        if (!configHeader) {
          configHeader = await getSettingFromDb('invoice_header_text');
        }
        if (!configHeader) {
          configHeader = 'Actividad Económica Principal 6201\nNo somos Gran Contribuyente\nNo somos Agente Retenedor del Impuesto sobre las Ventas - IVA\nNo somos Autorretenedor del Impuesto sobre la Renta y Complementarios';
        }

        // --- 1. PARSE UBL XML CONTENT ---
        const isAppResponse = cleanXml.includes('ApplicationResponse');
        if (invoiceData && invoiceData.docId) {
          docId = invoiceData.docId;
        } else if (!isAppResponse && getTag('ID')) {
          docId = getTag('ID');
        } else {
          docId = filename;
        }
        issueDate   = getTag('IssueDate') || (invoiceData && invoiceData.issueDate) || '';
        issueTime   = getTag('IssueTime') || (invoiceData && invoiceData.issueTime) || '';
        cufe        = getTag('UUID') || (invoiceData && invoiceData.cufe) || 'No disponible';
        
        const docTypeRaw  = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?InvoiceTypeCode(?:\s[^>]*)?>(.*?)<\/(?:[a-zA-Z0-9_-]+:)?InvoiceTypeCode>/i);
        const docTypeCode = docTypeRaw ? stripTags(docTypeRaw[1].trim()) : '';

        const rawUpperDocId = String(docId || filename || '').toUpperCase();
        const isDS = !!(
          (invoiceData && (invoiceData.isDS || invoiceData.docType === 'DS')) ||
          rawUpperDocId.startsWith('DS-') ||
          rawUpperDocId.startsWith('DSE-') ||
          rawUpperDocId.startsWith('DS') ||
          rawUpperDocId.includes('DOC_SOPORTE') ||
          docTypeCode === '05'
        );
        const isNDS = !isDS && !!(
          (invoiceData && (invoiceData.isNDS || invoiceData.docType === 'NDS')) ||
          rawUpperDocId.startsWith('NDS-') ||
          rawUpperDocId.startsWith('NDSE-') ||
          rawUpperDocId.includes('AJUSTE') ||
          docTypeCode === '95'
        );
        const isNC = !isDS && !isNDS && (filename.toUpperCase().includes('NC') || docTypeCode === '91');
        const isND = !isDS && !isNDS && (filename.toUpperCase().includes('ND') || docTypeCode === '92');

        if (isNDS) {
          docTypeLabel = 'Nota de Ajuste al Documento Soporte Electrónico';
        } else if (isDS) {
          docTypeLabel = 'Documento electrónico de soporte para no obligados a facturar';
        } else if (isNC) {
          docTypeLabel = 'Nota Crédito';
        } else if (isND) {
          docTypeLabel = 'Nota Débito';
        } else {
          docTypeLabel = 'Factura Electrónica de Venta';
        }

        let configFooter = invoiceData && invoiceData.footerText;
        if (!configFooter) {
          configFooter = await getSettingFromDb(isDS ? 'doc_soporte_footer_text' : 'invoice_footer_text');
        }
        if (!configFooter) {
          if (isDS || isNDS) {
            configFooter = 'Este documento es la representación gráfica de un Documento Soporte Electrónico en adquisiciones efectuadas a sujetos no obligados a expedir factura de venta o documento equivalente, transmitido conforme a la Resolución 000167 de 2021 de la DIAN. La validez fiscal recae exclusivamente sobre el archivo XML firmado digitalmente.';
          } else {
            configFooter = 'Esta factura es un título valor según art. 774 del C.C. Factura generada por Software GRAVY / Autoriza Julian Espinosa Arrubla / NIT. 1130636393-2 / Cali - Colombia.';
          }
        }

        supplierName = extractField('AccountingSupplierParty', 'RegistrationName') || extractField('AccountingSupplierParty', 'Name') || (invoiceData && invoiceData.supplierName);
        supplierNit = extractField('AccountingSupplierParty', 'CompanyID') || (invoiceData && invoiceData.supplierNit);
        supplierEmail = extractField('AccountingSupplierParty', 'ElectronicMail') || (invoiceData && invoiceData.supplierEmail);
        supplierPhone = extractField('AccountingSupplierParty', 'Telephone') || (invoiceData && invoiceData.supplierPhone);
        supplierAddress = extractField('AccountingSupplierParty', 'Line') || extractField('AccountingSupplierParty', 'AddressLine') || (invoiceData && invoiceData.supplierAddress);

        customerName = extractField('AccountingCustomerParty', 'RegistrationName') || extractField('AccountingCustomerParty', 'Name') || (invoiceData && invoiceData.customerName);
        customerNit = extractField('AccountingCustomerParty', 'CompanyID') || (invoiceData && invoiceData.customerNit);
        customerEmail = extractField('AccountingCustomerParty', 'ElectronicMail') || (invoiceData && invoiceData.customerEmail);
        customerPhone = extractField('AccountingCustomerParty', 'Telephone') || (invoiceData && invoiceData.customerPhone);
        customerAddress = extractField('AccountingCustomerParty', 'Line') || extractField('AccountingCustomerParty', 'AddressLine') || (invoiceData && invoiceData.customerAddress);

        const xmlPayableAmount = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?PayableAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?PayableAmount>/i);
        payableAmount = xmlPayableAmount ? parseFloat(stripTags(xmlPayableAmount[1])) : (invoiceData && invoiceData.payableAmount) || 0;
        
        const xmlTaxAmount = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?TaxTotal>[\s\S]*?<(?:[a-zA-Z0-9_-]+:)?TaxAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?TaxAmount>/i);
        taxAmount = xmlTaxAmount ? parseFloat(stripTags(xmlTaxAmount[1])) : 0;
        
        const xmlLineExtension = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?LegalMonetaryTotal>[\s\S]*?<(?:[a-zA-Z0-9_-]+:)?LineExtensionAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?LineExtensionAmount>/i);
        lineExtension = xmlLineExtension ? parseFloat(stripTags(xmlLineExtension[1])) : 0;

        const authMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?InvoiceAuthorization[^>]*(?:Auto-habilitacion)?>([0-9]+)<\/(?:[a-zA-Z0-9_-]+:)?InvoiceAuthorization>/i);
        resolutionNumber = authMatch ? authMatch[1] : (invoiceData && invoiceData.resolutionNumber) || '';
        const startMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?StartDate[^>]*>([^<]+)<\/(?:[a-zA-Z0-9_-]+:)?StartDate>/i);
        resolutionDate = startMatch ? stripTags(startMatch[1]) : (invoiceData && invoiceData.resolutionDate) || '';
        const endMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?EndDate[^>]*>([^<]+)<\/(?:[a-zA-Z0-9_-]+:)?EndDate>/i);
        resolutionExpiry = endMatch ? stripTags(endMatch[1]) : (invoiceData && invoiceData.resolutionExpiry) || '';
        const fromMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?From[^>]*>([0-9]+)<\/(?:[a-zA-Z0-9_-]+:)?From>/i);
        resolutionRangeFrom = fromMatch ? fromMatch[1] : (invoiceData && invoiceData.resolutionRangeFrom) || '';
        const toMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?To[^>]*>([0-9]+)<\/(?:[a-zA-Z0-9_-]+:)?To>/i);
        resolutionRangeTo = toMatch ? toMatch[1] : (invoiceData && invoiceData.resolutionRangeTo) || '';
        const prefixMatch = cleanXml.match(/<(?:[a-zA-Z0-9_-]+:)?Prefix[^>]*>([^<]*)<\/(?:[a-zA-Z0-9_-]+:)?Prefix>/i);
        resolutionPrefix = prefixMatch ? stripTags(prefixMatch[1]) : (invoiceData && invoiceData.resolutionPrefix) || '';

        // Clean lines array
        lines = [];
        const linePattern = /<(?:[a-zA-Z0-9_-]+:)?(?:Invoice|CreditNote|DebitNote)Line>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?(?:Invoice|CreditNote|DebitNote)Line>/gi;
        let lineMatch;
        while ((lineMatch = linePattern.exec(cleanXml)) !== null) {
          const lineXml = lineMatch[1];
          let rawDesc = '';
          const itemMatch = lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?Item[\s>]([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?Item>/i);
          if (itemMatch) {
            const itemDescMatch = itemMatch[1].match(/<(?:[a-zA-Z0-9_-]+:)?Description[^>]*>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?Description>/i);
            if (itemDescMatch) rawDesc = itemDescMatch[1];
          }
          if (!rawDesc) {
            const nonPeriodLine = lineXml.replace(/<(?:[a-zA-Z0-9_-]+:)?InvoicePeriod[\s>][\s\S]*?<\/(?:[a-zA-Z0-9_-]+:)?InvoicePeriod>/gi, '');
            const fallbackDescMatch = nonPeriodLine.match(/<(?:[a-zA-Z0-9_-]+:)?Description[^>]*>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?Description>/i);
            rawDesc = (fallbackDescMatch || [])[1] || '';
          }
          const desc = fixUtf8Mojibake(stripTags(rawDesc));
          const qty = parseFloat(stripTags((lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?(?:Invoiced|Credited|Debited)Quantity(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?(?:Invoiced|Credited|Debited)Quantity>/i) || [])[1] || '0'));
          const unitPrice = parseFloat(stripTags((lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?PriceAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?PriceAmount>/i) || [])[1] || '0'));
          const lineTotal = parseFloat(stripTags((lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?LineExtensionAmount(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?LineExtensionAmount>/i) || [])[1] || '0'));
          
          const qtyMatch = lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?(?:Invoiced|Credited|Debited)Quantity(?:\s+[^>]*?unitCode="([^"]+)"[^>]*?)?>/i);
          const um = qtyMatch && qtyMatch[1] ? qtyMatch[1] : 'EA';

          const sellerIdMatch = lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?SellersItemIdentification>[\s\S]*?<(?:[a-zA-Z0-9_-]+:)?ID[^>]*>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?ID>/i);
          const sellerId = sellerIdMatch ? stripTags(sellerIdMatch[1]) : '—';

          const standardIdMatch = lineXml.match(/<(?:[a-zA-Z0-9_-]+:)?StandardItemIdentification>[\s\S]*?<(?:[a-zA-Z0-9_-]+:)?ID[^>]*>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?ID>/i);
          const standardId = standardIdMatch ? stripTags(standardIdMatch[1]) : '—';

          const allowanceMatch = lineXml.match(/<cac:AllowanceCharge>[\s\S]*?<cbc:ChargeIndicator[^>]*>false<\/cbc:ChargeIndicator>[\s\S]*?<cbc:Amount[^>]*>([\s\S]*?)<\/cbc:Amount>/i);
          let discountRate = 0;
          let discountVal = allowanceMatch ? parseFloat(stripTags(allowanceMatch[1])) : 0;
          
          const allowanceBlockMatch = lineXml.match(/<cac:AllowanceCharge>([\s\S]*?)<\/cac:AllowanceCharge>/i);
          if (allowanceBlockMatch) {
            const inner = allowanceBlockMatch[1];
            const rateM = inner.match(/<cbc:MultiplierFactorNumeric[^>]*>([\s\S]*?)<\/cbc:MultiplierFactorNumeric>/i);
            discountRate = rateM ? parseFloat(stripTags(rateM[1])) : 0;
            if (discountRate > 0 && discountRate < 1) discountRate *= 100;
          }

          let taxName = (isDS || isNDS) ? '—' : 'IVA';
          let taxPercent = 0;
          let taxVal = 0;
          if (!isDS && !isNDS) {
            const lineWithoutWithholdings = lineXml.replace(/<(?:[a-zA-Z0-9_-]+:)?WithholdingTaxTotal[\s>][\s\S]*?<\/(?:[a-zA-Z0-9_-]+:)?WithholdingTaxTotal>/gi, '');
            const taxSubtotalMatch = lineWithoutWithholdings.match(/<(?:[a-zA-Z0-9_-]+:)?TaxTotal[\s>][\s\S]*?<(?:[a-zA-Z0-9_-]+:)?TaxSubtotal>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?TaxSubtotal>/i);
            if (taxSubtotalMatch) {
              const taxSubxml = taxSubtotalMatch[1];
              taxPercent = parseFloat(stripTags((taxSubxml.match(/<cbc:Percent[^>]*>([\s\S]*?)<\/cbc:Percent>/i) || [])[1] || '0'));
              taxVal = parseFloat(stripTags((taxSubxml.match(/<cbc:TaxAmount[^>]*>([\s\S]*?)<\/cbc:TaxAmount>/i) || [])[1] || '0'));
              taxName = stripTags((taxSubxml.match(/<cac:TaxScheme>[\s\S]*?<cbc:Name[^>]*>([\s\S]*?)<\/cbc:Name>/i) || [])[1] || 'IVA');
            }
          }

          if (desc) {
            const hasSellerId = sellerId && sellerId !== '—';
            const hasStandardId = standardId && standardId !== '—';

            lines.push({
              desc,
              code: hasSellerId ? sellerId : (hasStandardId ? standardId : '—'),
              standardId: hasSellerId ? standardId : '—',
              qty,
              unitPrice,
              lineTotal,
              ivaRate: taxPercent,
              taxName,
              taxVal,
              discountRate,
              discountVal,
              um
            });
          }
        }

        // If XML contained no lines (e.g. ApplicationResponse, minimal event XML), fallback to invoiceData.lines
        if (lines.length === 0 && invoiceData && Array.isArray(invoiceData.lines) && invoiceData.lines.length > 0) {
          lines = invoiceData.lines.map((l, idx) => ({
            desc: l.desc || l.description || 'Producto / Concepto',
            code: l.code && l.code !== '—' ? l.code : (l.standardId || String(idx + 1)),
            standardId: l.standardId || '—',
            qty: parseFloat(l.qty || 1),
            unitPrice: parseFloat(l.unitPrice != null ? l.unitPrice : (l.price || 0)),
            lineTotal: parseFloat(l.lineTotal != null ? l.lineTotal : (l.total || ((l.qty || 1) * (l.unitPrice || 0)))),
            ivaRate: parseFloat(l.ivaRate || 0),
            taxName: l.taxName || 'IVA',
            taxVal: parseFloat(l.taxVal || 0),
            discountRate: parseFloat(l.discountRate || 0),
            discountVal: parseFloat(l.discountVal || 0),
            um: l.um || 'EA'
          }));
        } else if (invoiceData && Array.isArray(invoiceData.lines) && invoiceData.lines.length === lines.length) {
          // Harmonize generic test or placeholder items with actual business product details from invoice
          lines.forEach((l, idx) => {
            const dbLine = invoiceData.lines[idx];
            if (dbLine) {
              if (l.desc === 'Producto de venta' || !l.desc || l.desc === 'Producto / Concepto') {
                l.desc = dbLine.desc || dbLine.description || l.desc;
              }
              if (l.code === 'P-01' || l.code === '—' || !l.code) {
                l.code = dbLine.code || l.code;
              }
              if (l.um === 'ZZ' || !l.um || l.um === 'EA') {
                l.um = dbLine.um || dbLine.unit || '94';
              }
            }
          });
        }

        if (lineExtension === 0) {
          const computedSubtotal = lines.reduce((acc, l) => acc + (l.lineTotal || 0), 0);
          lineExtension = (invoiceData && (invoiceData.subtotal || invoiceData.payableAmount)) || computedSubtotal || payableAmount;
        }
        if (payableAmount === 0) {
          payableAmount = (invoiceData && invoiceData.payableAmount) || (lineExtension + taxAmount);
        }

        // Retrieve specs and calculate equivalences
        const uniqueCodes = Array.from(new Set(lines.map(line => line.code).filter(c => c && c !== '—')));
        const productSpecs = await loadProductSpecs(uniqueCodes);

        let totalCajas = 0;
        let totalUnidades = 0;
        let totalM2 = 0;
        let totalPesoKg = 0;

        lines.forEach(line => {
          const spec = productSpecs[line.code];
          if (spec) {
            const equiv = getLineEquivalences(line.qty, spec);
            totalCajas += equiv.cajas;
            totalUnidades += equiv.unidades;
            totalM2 += equiv.m2;
            totalPesoKg += equiv.pesoKg;
          } else {
            totalUnidades += line.qty;
          }
        });

        // Parse Document-level Taxes
        const docOnlyXml = cleanXml.replace(/<cac:(?:Invoice|CreditNote|DebitNote)Line>[\s\S]*?<\/cac:(?:Invoice|CreditNote|DebitNote)Line>/gi, '');

        const taxTotals = [];
        const taxTotalPattern = /<cac:TaxTotal>([\s\S]*?)<\/cac:TaxTotal>/gi;
        let taxTotalMatch;
        while ((taxTotalMatch = taxTotalPattern.exec(docOnlyXml)) !== null) {
          const block = taxTotalMatch[1];
          const subPattern = /<cac:TaxSubtotal>([\s\S]*?)<\/cac:TaxSubtotal>/gi;
          let subMatch;
          while ((subMatch = subPattern.exec(block)) !== null) {
            const subXml = subMatch[1];
            const base = parseFloat(stripTags((subXml.match(/<cbc:TaxableAmount[^>]*>([\s\S]*?)<\/cbc:TaxableAmount>/i) || [])[1] || '0'));
            const amount = parseFloat(stripTags((subXml.match(/<cbc:TaxAmount[^>]*>([\s\S]*?)<\/cbc:TaxAmount>/i) || [])[1] || '0'));
            const rate = parseFloat(stripTags((subXml.match(/<cbc:Percent[^>]*>([\s\S]*?)<\/cbc:Percent>/i) || [])[1] || '0'));
            const name = stripTags((subXml.match(/<cac:TaxScheme>[\s\S]*?<cbc:Name[^>]*>([\s\S]*?)<\/cbc:Name>/i) || [])[1] || 'IVA');
            if (amount > 0) {
              taxTotals.push({ name, rate, base, amount });
            }
          }
        }

        // Parse Document-level Withholdings
        const withholdingTotals = [];
        const wTotalPattern = /<cac:WithholdingTaxTotal>([\s\S]*?)<\/cac:WithholdingTaxTotal>/gi;
        let wTotalMatch;
        while ((wTotalMatch = wTotalPattern.exec(docOnlyXml)) !== null) {
          const block = wTotalMatch[1];
          const subPattern = /<cac:TaxSubtotal>([\s\S]*?)<\/cac:TaxSubtotal>/gi;
          let subMatch;
          while ((subMatch = subPattern.exec(block)) !== null) {
            const subXml = subMatch[1];
            const base = parseFloat(stripTags((subXml.match(/<cbc:TaxableAmount[^>]*>([\s\S]*?)<\/cbc:TaxableAmount>/i) || [])[1] || '0'));
            const amount = parseFloat(stripTags((subXml.match(/<cbc:TaxAmount[^>]*>([\s\S]*?)<\/cbc:TaxAmount>/i) || [])[1] || '0'));
            const rate = parseFloat(stripTags((subXml.match(/<cbc:Percent[^>]*>([\s\S]*?)<\/cbc:Percent>/i) || [])[1] || '0'));
            const name = stripTags((subXml.match(/<cac:TaxScheme>[\s\S]*?<cbc:Name[^>]*>([\s\S]*?)<\/cbc:Name>/i) || [])[1] || 'Retención');
            if (amount > 0) {
              withholdingTotals.push({ name, rate, base, amount });
            }
          }
        }

        if (withholdingTotals.length === 0 && invoiceData && Array.isArray(invoiceData.withholdings) && invoiceData.withholdings.length > 0) {
          invoiceData.withholdings.forEach(w => {
            if ((w.amount || 0) > 0) {
              withholdingTotals.push({
                name: w.name || 'Retención',
                rate: parseFloat(w.rate || 0),
                base: parseFloat(w.base || lineExtension || payableAmount || 0),
                amount: parseFloat(w.amount || 0)
              });
            }
          });
        }

        // --- 2. HEADER SECTION ---
        // Left Column: Large Company Logo at top left
        let logoHeight = 0;
        if (!companyLogo) {
          companyLogo = await getSettingFromDb('company_logo');
        }
        if (companyLogo) {
          try {
            const base64Data = companyLogo.replace(/^data:image\/\w+;base64,/, "");
            const logoBuffer = Buffer.from(base64Data, 'base64');
            doc.image(logoBuffer, L, y, { width: 110, height: 55, fit: [110, 55] });
            logoHeight = 55;
          } catch (logoErr) {
            console.warn("[ORCHESTRATOR] Error rendering company logo:", logoErr.message);
          }
        }

        let taxY = y + Math.max(logoHeight, 45) + 10;

        // Draw configurable header block (Supplier/Company name + paragraph layout)
        doc.font('Helvetica').fontSize(7.5).fillColor('#1F2937');
        const headerCompanyName = (isDS || isNDS) ? (customerName || 'GRAVY S.A.S') : (supplierName || 'GRAVY S.A.S');
        const headerParagraph = headerCompanyName 
          ? `${headerCompanyName}. ${configHeader.replace(/\\n/g, ' ')}`
          : configHeader.replace(/\\n/g, ' ');
          
        doc.text(headerParagraph, L, taxY, { width: 230, align: 'justify' });
        const headerTextHeight = doc.heightOfString(headerParagraph, { width: 230, align: 'justify' });
        taxY += headerTextHeight + 4;

        // Right Column: Document metadata
        const rx = 280;
        const rw = W - (rx - L);
        let ry = 30;

        // Determine document prefix for title (preserving original prefix: DSE, DS, FE, NC, ND, etc.)
        let docPrefix = '';
        let docNumOnly = docId;

        if (docId.includes('-')) {
          const parts = docId.split('-');
          docPrefix = parts[0].trim().toUpperCase();
          docNumOnly = parts.slice(1).join('-').trim();
        } else {
          const m = docId.match(/^([A-Za-z]+)(\d+)$/);
          if (m) {
            docPrefix = m[1].toUpperCase();
            docNumOnly = m[2];
          } else {
            docPrefix = (invoiceData && invoiceData.resolutionPrefix) || (isNDS ? 'NDS' : isDS ? 'DS' : isNC ? 'NC' : isND ? 'ND' : 'FE');
            docNumOnly = docId.replace(/^[A-Za-z\-]+/g, '') || docId;
          }
        }
        if (!docPrefix) {
          docPrefix = (invoiceData && invoiceData.resolutionPrefix) || (isNDS ? 'NDS' : isDS ? 'DS' : isNC ? 'NC' : isND ? 'ND' : 'FE');
        }

        // Extract referenced billing document for NC, ND and NDS
        let referencedDocId = '';
        if (isNC || isND || isNDS) {
          const billingRefMatch = cleanXml.match(/<cac:BillingReference>[\s\S]*?<cbc:ID[^>]*>([\s\S]*?)<\/cbc:ID>/i);
          if (billingRefMatch) referencedDocId = stripTags(billingRefMatch[1]);
          if (!referencedDocId) {
            const discRefMatch = cleanXml.match(/<cac:DiscrepancyResponse>[\s\S]*?<cbc:ReferenceID[^>]*>([\s\S]*?)<\/cbc:ReferenceID>/i);
            if (discRefMatch) referencedDocId = stripTags(discRefMatch[1]);
          }
          if (!referencedDocId && invoiceData && invoiceData.crossDocRef) {
            referencedDocId = invoiceData.crossDocRef;
          }
        }

        // Document Type Title + PREFIX - Number on same baseline
        const titleFontSize = (isDS || isNDS) ? 9.5 : 11.5;
        doc.fillColor('#000000').font('Helvetica-Bold').fontSize(titleFontSize);
        const docTitleStr = `${docTypeLabel.toUpperCase()}  ${docPrefix} - ${docNumOnly}`;
        doc.text(docTitleStr, rx, ry, { width: rw });
        const docTypeHeight = doc.heightOfString(docTitleStr, { width: rw });
        
        ry += docTypeHeight + 3;
        doc.font('Helvetica').fontSize(7).fillColor('#4B5563');

        // Authorization label and text — adapted per document type
        if (isNDS) {
          doc.text('Autorización Nota de Ajuste Documento Soporte', rx, ry);
          ry += 9;
          const resText = referencedDocId
            ? `Nota referenciada al Documento Soporte: ${referencedDocId}`
            : 'Nota emitida bajo resolución del documento soporte original';
          doc.text(resText, rx, ry, { width: rw });
          const resHeight = doc.heightOfString(resText, { width: rw });
          ry += Math.max(resHeight + 6, 18);
        } else if (isNC || isND) {
          const docTypeName = isNC ? 'Nota Crédito' : 'Nota Débito';
          doc.text(`Autorización ${docTypeName} Electrónica`, rx, ry);
          ry += 9;
          const resText = referencedDocId
            ? `Nota referenciada a la Factura: ${referencedDocId}`
            : 'Nota emitida bajo resolución de la factura original';
          doc.text(resText, rx, ry, { width: rw });
          const resHeight = doc.heightOfString(resText, { width: rw });
          ry += Math.max(resHeight + 6, 18);
        } else if (isDS) {
          doc.text('Autorización Numeración de Documento Soporte', rx, ry);
          ry += 9;
          const resText = resolutionNumber 
            ? `No. ${resolutionNumber} de ${resolutionDate} - ${resolutionExpiry} autoriza ${docPrefix} - ${resolutionRangeFrom} a ${docPrefix ? docPrefix + '-' : ''}${resolutionRangeTo}`
            : 'Autorización de documento soporte en proceso';
          doc.text(resText, rx, ry, { width: rw });
          const resHeight = doc.heightOfString(resText, { width: rw });
          ry += Math.max(resHeight + 6, 18);
        } else {
          doc.text('Autorización Numeración de Facturación Electrónica', rx, ry);
          ry += 9;
          const resText = resolutionNumber 
            ? `No. ${resolutionNumber} de ${resolutionDate} - ${resolutionExpiry} autoriza ${docPrefix} - ${resolutionRangeFrom} a ${docPrefix ? docPrefix + '-' : ''}${resolutionRangeTo}`
            : 'Autorización de facturación en proceso';
          doc.text(resText, rx, ry, { width: rw });
          const resHeight = doc.heightOfString(resText, { width: rw });
          ry += Math.max(resHeight + 6, 18);
        }

        // Metadata grid (Using full width since no logo/QR is present on the right side)
        const drawMetaLine = (label, val, yPos) => {
          doc.font('Helvetica-Bold').fontSize(7.5).fillColor('#1F2937').text(label, 280, yPos, { width: 100 });
          doc.font('Helvetica').fontSize(7.5).fillColor('#1F2937').text(val, 385, yPos, { width: 197, align: 'right' });
        };
        
        const fmtDate = (d) => {
          if (!d) return '';
          return d.slice(0, 10) + ' ' + (d.split(' ')[1] || '00:00').slice(0, 5);
        };

        const genDateStr = fmtDate(issueDate) || new Date().toISOString().slice(0, 10);
        const paymentModeStr = isCredit ? 'Crédito' : 'Contado';
        const paymentDetailStr = isCredit ? 'Acuerdo mutuo' : (paymentMethod === 'CREDITO' ? 'Acuerdo mutuo' : (paymentMethod || 'Consignación bancaria'));
        const dueDateStr = (isCredit && dueDate) ? (fmtDate(dueDate) || dueDate.slice(0, 10)) : genDateStr;

        // Build metadata rows — add referenced doc row for NC/ND/NDS
        const specialOp = (invoiceData && invoiceData.specialOp) || null;
        const opTypeStr = isNDS ? 'Nota Ajuste Doc. Soporte'
          : isDS ? 'Documento Soporte'
          : isNC ? 'Nota Crédito'
          : isND ? 'Nota Débito'
          : (specialOp && specialOp.type === 'mandate') ? 'Mandato'
          : (specialOp && specialOp.type === 'aiu') ? 'Servicios AIU'
          : 'Estándar';
        const metaRows = [
          ['Tipo de Operación', opTypeStr],
          ['Fecha de Generación', genDateStr],
          ['Fecha de Vencimiento', dueDateStr],
          ['Fecha de Validación', genDateStr],
        ];
        if (isCredit && creditDays > 0) {
          metaRows.push(['Plazo', `${creditDays} días`]);
        }
        if ((isNC || isND || isNDS) && referencedDocId) {
          metaRows.push(['Doc. Referenciado', referencedDocId]);
        }
        metaRows.push(['Forma de Pago', paymentModeStr]);
        metaRows.push(['Medio de Pago', paymentDetailStr]);
        metaRows.push(['Moneda', 'COP']);

        metaRows.forEach(([label, val], i) => drawMetaLine(label, val, ry + (i * 10)));

        // Fetch bottom QR Code buffer
        let qrBuffer = null;
        if (cufe && cufe !== 'No disponible') {
          const qrUrlText = `https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=${cufe}`;
          qrBuffer = await fetchQrCode(qrUrlText).catch(() => null);
        }

        // --- 3. DIVIDER ---
        y = Math.max(taxY + 10, ry + (metaRows.length * 10) + 8);
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.75).stroke();
        y += 8;

        // --- 4. EMITTER & CUSTOMER DETAILS SECTION ---
        doc.font('Helvetica-Bold').fontSize(9.5).fillColor('#000000');
        if (isDS || isNDS) {
          doc.text('DATOS DEL ADQUIRENTE', L, y, { width: 260, align: 'center' });
          doc.text('DATOS DEL PROVEEDOR (NO OBLIGADO)', L + 280, y, { width: 260, align: 'center' });
        } else {
          doc.text('DATOS DEL EMISOR', L, y, { width: 260, align: 'center' });
          doc.text('DATOS DEL CLIENTE', L + 280, y, { width: 260, align: 'center' });
        }
        
        y += 12;
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        
        // Vertical Divider line between Emitter and Customer details
        const detailsBoxHeight = 88;
        doc.moveTo(L + 270, y - 12).lineTo(L + 270, y + detailsBoxHeight).strokeColor('#E5E7EB').lineWidth(0.5).stroke();
        
        y += 6;

        const drawInfoLine = (label, val, xOffset, yOffset) => {
          doc.font('Helvetica').fontSize(8).fillColor('#000000').text(label, xOffset, yOffset, { width: 85 });
          doc.font('Helvetica').fontSize(8).fillColor('#1F2937').text(fixUtf8Mojibake(val || ''), xOffset + 90, yOffset, { width: 170 });
        };

        // Supplier clean NIT (strip existing DV)
        const rawSupplierNit = String(supplierNit || '').split('-')[0];
        const supplierDv = calcularDV(rawSupplierNit);

        // Extract real obligations from XML (TaxLevelCode)
        const supplierTaxLevel = extractField('AccountingSupplierParty', 'TaxLevelCode') || 'NO APLICA';
        const customerTaxLevel = extractField('AccountingCustomerParty', 'TaxLevelCode') || 'NO APLICA';

        const defaultCompanyCityDept = await getCompanyCityDept();

        // Emitter values
        const suppAddrInfo = parseAddress(supplierAddress);
        let suppCityDept = (invoiceData && (invoiceData.supplierCityDept || invoiceData.supplierCity))
          ? (invoiceData.supplierCityDept || `${invoiceData.supplierCity}${invoiceData.supplierDepartment ? ', ' + invoiceData.supplierDepartment : ''}`)
          : suppAddrInfo.cityDept;
        if (!suppCityDept) {
          suppCityDept = defaultCompanyCityDept;
        }


        // Customer clean NIT
        const rawCustomerNit = String(customerNit || '').split('-')[0];
        const custDv = calcularDV(rawCustomerNit);

        // Customer values
        const custAddrInfo = parseAddress(customerAddress);
        let custCityDept = (invoiceData && (invoiceData.customerCityDept || invoiceData.customerCity))
          ? (invoiceData.customerCityDept || `${invoiceData.customerCity}${invoiceData.customerDepartment ? ', ' + invoiceData.customerDepartment : ''}`)
          : custAddrInfo.cityDept;
        if (!custCityDept) {
          custCityDept = suppCityDept || 'Cali, Valle del Cauca';
        }

        // Left party: Adquirente (customer) in DS/NDS, Emitter (supplier) in FV
        const leftName = (isDS || isNDS) ? customerName : supplierName;
        const leftNitRaw = (isDS || isNDS) ? rawCustomerNit : rawSupplierNit;
        const leftDv = (isDS || isNDS) ? custDv : supplierDv;
        const leftTaxLevel = (isDS || isNDS) ? customerTaxLevel : supplierTaxLevel;
        const leftEmail = (isDS || isNDS) ? customerEmail : supplierEmail;
        const leftPhone = (isDS || isNDS) ? customerPhone : supplierPhone;
        const leftAddr = (isDS || isNDS) ? custAddrInfo.mainAddr : suppAddrInfo.mainAddr;
        const leftCity = (isDS || isNDS) ? custCityDept : suppCityDept;

        // Right party: Proveedor (supplier) in DS/NDS, Customer (customer) in FV
        const rightName = (isDS || isNDS) ? supplierName : customerName;
        const rightNitRaw = (isDS || isNDS) ? rawSupplierNit : rawCustomerNit;
        const rightDv = (isDS || isNDS) ? supplierDv : custDv;
        const rightTaxLevel = (isDS || isNDS) ? supplierTaxLevel : customerTaxLevel;
        const rightEmail = (isDS || isNDS) ? supplierEmail : customerEmail;
        const rightPhone = (isDS || isNDS) ? supplierPhone : customerPhone;
        const rightAddr = (isDS || isNDS) ? suppAddrInfo.mainAddr : custAddrInfo.mainAddr;
        const rightCity = (isDS || isNDS) ? suppCityDept : custCityDept;

        drawInfoLine('Razón Social', leftName, L, y);
        drawInfoLine('NIT', leftNitRaw + (leftDv ? ` - ${leftDv}` : ''), L, y + 11);
        drawInfoLine('Obligación', leftTaxLevel, L, y + 22);
        drawInfoLine('Email', leftEmail || '', L, y + 33);
        drawInfoLine('Teléfono', leftPhone || '', L, y + 44);
        drawInfoLine('Dirección Fiscal', leftAddr || '', L, y + 55);
        drawInfoLine('Ciudad, Depart.', leftCity, L, y + 66);

        drawInfoLine('Razón Social', rightName, L + 280, y);
        drawInfoLine('NIT', rightNitRaw + (rightDv ? ` - ${rightDv}` : ''), L + 280, y + 11);
        drawInfoLine('Obligación', rightTaxLevel, L + 280, y + 22);
        drawInfoLine('Email', rightEmail || '', L + 280, y + 33);
        drawInfoLine('Teléfono', rightPhone || '', L + 280, y + 44);
        drawInfoLine('Dirección', rightAddr || '', L + 280, y + 55);
        drawInfoLine('Ciudad, Depart.', rightCity, L + 280, y + 66);

        y += detailsBoxHeight + 8;

        if (specialOp && specialOp.type === 'mandate') {
          const mandNitFull = specialOp.mandanteDv ? `${specialOp.mandanteNit}-${specialOp.mandanteDv}` : (specialOp.mandanteNit || 'N/A');
          const mandName = specialOp.mandanteName || 'Mandante';
          const mandIncomeLabel = String(specialOp.incomeCode) === '0' ? '0 - Ingreso propio (Mandatario)' : '1 - Ingreso para terceros (Mandante)';
          const mandLine1 = `Mandante: ${mandName}  |  NIT/CC: ${mandNitFull}  |  Tipo Ingreso: ${mandIncomeLabel}`;
          const mandLegend = `Operación efectuada bajo contrato de mandato (Art. 1.6.1.4.9 Decreto 1625/2016 y Res. DIAN 000165/2023) por cuenta y representación de ${mandName} (NIT/CC ${mandNitFull}).`;
          const mandBoxText = `${mandLine1}\n${mandLegend}`;
          doc.font('Helvetica').fontSize(7.5);
          const mTextH = doc.heightOfString(mandBoxText, { width: W - 16 });
          const mBoxH = 22 + mTextH;
          doc.rect(L, y, W, mBoxH).fillAndStroke('#F5F3FF', '#C4B5FD');
          doc.fillColor('#4C1D95').font('Helvetica-Bold').fontSize(8)
             .text('FACTURACIÓN POR MANDATO / INTERMEDIACIÓN COMERCIAL (OPERACIÓN DIAN 11)', L + 8, y + 5, { width: W - 16 });
          doc.fillColor('#1F2937').font('Helvetica').fontSize(7.5)
             .text(mandBoxText, L + 8, y + 17, { width: W - 16 });
          y += mBoxH + 8;
        } else if (specialOp && specialOp.type === 'aiu') {
          const cObj = specialOp.contractObject || 'Servicios integrales AIU';
          const cNum = specialOp.contractNumber ? `Contrato/Acta: ${specialOp.contractNumber}  |  ` : '';
          const cDate = specialOp.contractDate ? `Fecha: ${specialOp.contractDate}  |  ` : '';
          const cWork = specialOp.workType ? `Tipo de Obra/Servicio: ${specialOp.workType}` : '';
          const line1 = `${cNum}${cDate}${cWork || `Objeto: ${cObj}`}`;
          const line2 = cWork ? `Objeto del Contrato: ${cObj}` : '';
          const pctLine = (specialOp.pctA != null || specialOp.pctI != null || specialOp.pctU != null)
            ? `Porcentajes A.I.U.: Administración ${specialOp.pctA ?? 0}%  |  Imprevistos ${specialOp.pctI ?? 0}%  |  Utilidad ${specialOp.pctU ?? 0}% (IVA 19% s/ Utilidad Art. 462-1 E.T.)`
            : 'IVA liquidado únicamente sobre la Utilidad / Base Gravable AIU (Art. 462-1 E.T.)';
          const boxText = [line1, line2, pctLine].filter(Boolean).join('\n');
          doc.font('Helvetica').fontSize(7.5);
          const textH = doc.heightOfString(boxText, { width: W - 16 });
          const boxH = 22 + textH;
          doc.rect(L, y, W, boxH).fillAndStroke('#EEF2FF', '#A5B4FC');
          doc.fillColor('#312E81').font('Helvetica-Bold').fontSize(8)
             .text('FACTURA DE SERVICIOS AIU - ADMINISTRACIÓN, IMPREVISTOS Y UTILIDAD (OPERACIÓN DIAN 09)', L + 8, y + 5, { width: W - 16 });
          doc.fillColor('#1F2937').font('Helvetica').fontSize(7.5)
             .text(boxText, L + 8, y + 17, { width: W - 16 });
          y += boxH + 8;
        }

        // --- 5. ITEMS TABLE HEADER ---
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.75).stroke();
        y += 2.5;
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.75).stroke();
        y += 5;

        doc.font('Helvetica-Bold').fontSize(6.5).fillColor('#000000');
        const cols = {
          no: L,
          ref: L + 18,
          ean: L + 63,
          desc: L + 118,
          um: L + 215,
          qty: L + 240,
          price: L + 265,
          dcto: L + 310,
          taxName: L + 340,
          taxPercent: L + 370,
          taxVal: L + 395,
          total: L + 440
        };

        doc.text('No', cols.no, y)
           .text('CÓDIGO', cols.ref, y)
           .text('REF / BARRAS', cols.ean, y)
           .text('DESCRIPCIÓN', cols.desc, y)
           .text('U/M', cols.um, y, { width: 22, align: 'right' })
           .text('CANT', cols.qty, y, { width: 22, align: 'right' })
           .text('PRECIO', cols.price, y, { width: 42, align: 'right' })
           .text('DCTO%', cols.dcto, y, { width: 27, align: 'right' })
           .text('IMP', cols.taxName, y, { width: 27, align: 'right' })
           .text('IMP%', cols.taxPercent, y, { width: 22, align: 'right' })
           .text('VAL IMP', cols.taxVal, y, { width: 42, align: 'right' })
           .text('TOTAL ITEM', cols.total, y, { width: 112, align: 'right' });
        
        y += 10;
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        y += 6;

        // --- 6. ITEMS ROWS ---
        doc.font('Helvetica').fontSize(6.5).fillColor('#1F2937');

        const isAiuDoc = !!(specialOp && specialOp.type === 'aiu');
        let orderedLines = lines;
        let aiuSplitIdx = -1;
        let aiuBaseSum = 0;
        if (isAiuDoc && lines.length > 0) {
          const isAiuFee = (d) => {
            const s = String(d || '').toLowerCase();
            return s.includes('administraci') || s.includes('imprevisto') || s.includes('utilidad');
          };
          const baseItems = lines.filter(l => !isAiuFee(l.desc));
          const feeItems = lines.filter(l => isAiuFee(l.desc));
          if (baseItems.length > 0 && feeItems.length > 0) {
            orderedLines = [...baseItems, ...feeItems];
            aiuSplitIdx = baseItems.length;
            aiuBaseSum = baseItems.reduce((acc, l) => acc + Number(l.lineTotal || 0), 0);
          }
        }
        
        orderedLines.forEach((line, idx) => {
          if (isAiuDoc && aiuSplitIdx > 0 && idx === aiuSplitIdx) {
            if (y > doc.page.height - 140) {
              doc.addPage();
              y = 40;
            }
            doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#CBD5E1').lineWidth(0.5).stroke();
            y += 4;
            doc.font('Helvetica-Bold').fontSize(6.5).fillColor('#312E81')
               .text('SUBTOTAL VALOR BRUTO / COSTO BASE AIU (EXENTO DE IVA)', cols.desc, y, { width: 250 })
               .text(fmt(aiuBaseSum), cols.total, y, { width: 112, align: 'right' });
            y += 10;
            doc.font('Helvetica-Bold').fontSize(6.5).fillColor('#4338CA')
               .text('DESGLOSE A.I.U. (ADMINISTRACIÓN, IMPREVISTOS Y UTILIDAD)', cols.desc, y, { width: 280 });
            y += 10;
            doc.font('Helvetica').fontSize(6.5).fillColor('#1F2937');
          }

          if (y > doc.page.height - 130) {
            doc.addPage();
            y = 40;
            
            // Repeat Header on new page
            doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.75).stroke();
            y += 2.5;
            doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.75).stroke();
            y += 5;
            doc.font('Helvetica-Bold').fontSize(6.5).fillColor('#000000');
            doc.text('No', cols.no, y).text('CÓDIGO', cols.ref, y).text('REF / BARRAS', cols.ean, y).text('DESCRIPCIÓN', cols.desc, y)
               .text('U/M', cols.um, y, { width: 22, align: 'right' }).text('CANT', cols.qty, y, { width: 22, align: 'right' })
               .text('PRECIO', cols.price, y, { width: 42, align: 'right' }).text('DCTO%', cols.dcto, y, { width: 27, align: 'right' })
               .text('IMP', cols.taxName, y, { width: 27, align: 'right' }).text('IMP%', cols.taxPercent, y, { width: 22, align: 'right' })
               .text('VAL IMP', cols.taxVal, y, { width: 42, align: 'right' }).text('TOTAL ITEM', cols.total, y, { width: 112, align: 'right' });
            y += 10;
            doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
            y += 6;
            doc.font('Helvetica').fontSize(6.5).fillColor('#1F2937');
          }

          const isMandateDoc = !!(specialOp && specialOp.type === 'mandate');
          const mLineCodes = (isMandateDoc && Array.isArray(specialOp.lineCodes)) ? specialOp.lineCodes : [];
          const mCode = isMandateDoc ? String(mLineCodes[idx] != null ? mLineCodes[idx] : (specialOp.incomeCode != null ? specialOp.incomeCode : '1')) : '';
          const mTag = isMandateDoc ? (mCode === '0' ? ' [Propio]' : ' [Mandante]') : '';
          const displayDesc = `${line.desc}${mTag}`;
          const descHeight = doc.heightOfString(displayDesc, { width: 95 });
          
          doc.text(String(idx + 1), cols.no, y)
             .text(line.code || '—', cols.ref, y, { width: 42 })
             .text(line.standardId || '—', cols.ean, y, { width: 52 })
             .text(displayDesc, cols.desc, y, { width: 95 })
             .text(line.um || 'EA', cols.um, y, { width: 22, align: 'right' })
             .text(String(line.qty), cols.qty, y, { width: 22, align: 'right' })
             .text(fmt(line.unitPrice), cols.price, y, { width: 42, align: 'right' })
             .text(line.discountRate ? `${line.discountRate}%` : '0%', cols.dcto, y, { width: 27, align: 'right' })
             .text((isDS || isNDS) ? '—' : (line.taxName || 'IVA'), cols.taxName, y, { width: 27, align: 'right' })
             .text((isDS || isNDS) ? '0%' : (line.ivaRate ? `${line.ivaRate}%` : '0%'), cols.taxPercent, y, { width: 22, align: 'right' })
             .text((isDS || isNDS) ? '$ 0' : fmt(line.taxVal), cols.taxVal, y, { width: 42, align: 'right' })
             .text(fmt(line.lineTotal), cols.total, y, { width: 112, align: 'right' });

          y += Math.max(descHeight + 4, 13);
        });

        // Table Bottom line
        doc.moveTo(L, y).lineTo(L + W, y).strokeColor('#000000').lineWidth(0.5).stroke();
        y += 8;

        // --- 7. TAXES, WITHHOLDINGS, AND TOTALS LAYOUT ---
        const rightColW = 220;
        const rightColX = L + W - rightColW;
        const leftColW = rightColX - L - 15;
        const leftColX = L;
        
        let leftY = y;
        let rightY = y;

        // Draw QR Code inside bottom left section
        let txX = leftColX;
        let txW = leftColW;
        if (qrBuffer) {
          try {
            doc.image(qrBuffer, leftColX, leftY, { width: 70, height: 70 });
            txX = leftColX + 80;
            txW = leftColW - 80;
          } catch (e) {
            console.warn("[ORCHESTRATOR] Error adding QR image at bottom:", e.message);
          }
        }

        // Draw Taxes Breakdown
        if (taxTotals.length > 0) {
          doc.font('Helvetica-Bold').fontSize(7.5).fillColor('#000000');
          doc.text('DISCRIMINACIÓN DE IMPUESTOS', txX, leftY);
          leftY += 10;
          doc.moveTo(txX, leftY).lineTo(txX + txW, leftY).strokeColor('#000000').lineWidth(0.5).stroke();
          leftY += 3;
          
          doc.font('Helvetica-Bold').fontSize(6.5);
          doc.text('IMPUESTO', txX, leftY)
             .text('TARIFA', txX + 50, leftY, { width: 35, align: 'right' })
             .text('BASE', txX + 90, leftY, { width: 50, align: 'right' })
             .text('VALOR IMPUESTO', txX + 145, leftY, { width: 70, align: 'right' });
          leftY += 11;
          doc.moveTo(txX, leftY).lineTo(txX + txW, leftY).stroke();
          leftY += 6;
          
          doc.font('Helvetica').fontSize(6.5).fillColor('#1F2937');
          taxTotals.forEach(t => {
            doc.text(t.name, txX, leftY)
               .text(`${t.rate}%`, txX + 50, leftY, { width: 35, align: 'right' })
               .text(fmt(t.base), txX + 90, leftY, { width: 50, align: 'right' })
               .text(fmt(t.amount), txX + 145, leftY, { width: 70, align: 'right' });
            leftY += 11;
          });
          doc.moveTo(txX, leftY).lineTo(txX + txW, leftY).strokeColor('#E5E7EB').lineWidth(0.5).stroke();
          leftY += 8;
        }

        // Draw Withholdings Breakdown
        if (withholdingTotals.length > 0) {
          doc.font('Helvetica-Bold').fontSize(7.5).fillColor('#000000');
          doc.text('DISCRIMINACIÓN DE RETENCIONES', txX, leftY);
          leftY += 10;
          doc.moveTo(txX, leftY).lineTo(txX + txW, leftY).strokeColor('#000000').lineWidth(0.5).stroke();
          leftY += 3;
          
          doc.font('Helvetica-Bold').fontSize(6.5);
          doc.text('RETENCION', txX, leftY)
             .text('TARIFA', txX + 50, leftY, { width: 35, align: 'right' })
             .text('BASE', txX + 90, leftY, { width: 50, align: 'right' })
             .text('VALOR RETENCION', txX + 145, leftY, { width: 70, align: 'right' });
          leftY += 11;
          doc.moveTo(txX, leftY).lineTo(txX + txW, leftY).stroke();
          leftY += 6;
          
          doc.font('Helvetica').fontSize(6.5).fillColor('#1F2937');
          withholdingTotals.forEach(w => {
            doc.text(w.name, txX, leftY)
               .text(`${w.rate}%`, txX + 50, leftY, { width: 35, align: 'right' })
               .text(fmt(w.base), txX + 90, leftY, { width: 50, align: 'right' })
               .text(fmt(w.amount), txX + 145, leftY, { width: 70, align: 'right' });
            leftY += 11;
          });
          doc.moveTo(txX, leftY).lineTo(txX + txW, leftY).strokeColor('#E5E7EB').lineWidth(0.5).stroke();
          leftY += 8;
        }

        // Draw Equivalences Summary
        if (totalCajas > 0 || totalM2 > 0 || totalPesoKg > 0) {
          doc.font('Helvetica-Bold').fontSize(7.5).fillColor('#000000');
          doc.text('RESUMEN DE EQUIVALENCIAS Y TOTALES', txX, leftY);
          leftY += 10;
          doc.moveTo(txX, leftY).lineTo(txX + txW, leftY).strokeColor('#000000').lineWidth(0.5).stroke();
          leftY += 6;
          
          doc.font('Helvetica').fontSize(7).fillColor('#1F2937');
          let equivLines = [];
          if (totalCajas > 0) equivLines.push(`Total Cajas: ${Number(totalCajas.toFixed(2))} CJ`);
          if (totalM2 > 0) equivLines.push(`Total Metros Cuadrados: ${Number(totalM2.toFixed(2))} M²`);
          if (totalUnidades > 0) equivLines.push(`Total Unidades: ${Number(totalUnidades.toFixed(2))} UND`);
          if (totalPesoKg > 0) equivLines.push(`Total Peso Estimado: ${Number(totalPesoKg.toFixed(2))} Kg`);
          
          equivLines.forEach(lineText => {
            doc.text(lineText, txX, leftY);
            leftY += 10;
          });
          doc.moveTo(txX, leftY).lineTo(txX + txW, leftY).strokeColor('#E5E7EB').lineWidth(0.5).stroke();
          leftY += 8;
        }
        
        if (qrBuffer) {
          leftY = Math.max(leftY, y + 75);
        }

        // Draw Totals Box
        doc.moveTo(rightColX, rightY).lineTo(L + W, rightY).strokeColor('#000000').lineWidth(0.75).stroke();
        rightY += 6;

        doc.font('Helvetica').fontSize(8.5).fillColor('#000000');
        if (specialOp && specialOp.type === 'aiu') {
          let aiuBaseCost = 0;
          let aiuAdmin = 0;
          let aiuImprev = 0;
          let aiuUtil = 0;
          lines.forEach(l => {
            const d = String(l.desc || '').toLowerCase();
            const sub = l.subtotal != null ? Number(l.subtotal) : (Number(l.qty || 0) * Number(l.unitPrice || 0));
            if (d.includes('administraci')) aiuAdmin += sub;
            else if (d.includes('imprevisto')) aiuImprev += sub;
            else if (d.includes('utilidad')) aiuUtil += sub;
            else aiuBaseCost += sub;
          });
          if (aiuBaseCost > 0) {
            doc.text('Costo Base AIU (Exento)', rightColX, rightY)
               .text(fmt(aiuBaseCost), rightColX + 115, rightY, { width: rightColW - 115, align: 'right' });
            rightY += 12;
          }
          if (aiuAdmin > 0) {
            const pA = specialOp.pctA != null ? ` (${specialOp.pctA}%)` : '';
            doc.text(`Administración${pA}`, rightColX, rightY)
               .text(fmt(aiuAdmin), rightColX + 115, rightY, { width: rightColW - 115, align: 'right' });
            rightY += 12;
          }
          if (aiuImprev > 0) {
            const pI = specialOp.pctI != null ? ` (${specialOp.pctI}%)` : '';
            doc.text(`Imprevistos${pI}`, rightColX, rightY)
               .text(fmt(aiuImprev), rightColX + 115, rightY, { width: rightColW - 115, align: 'right' });
            rightY += 12;
          }
          if (aiuUtil > 0) {
            const pU = specialOp.pctU != null ? ` (${specialOp.pctU}%)` : '';
            doc.text(`Utilidad${pU} (Base IVA)`, rightColX, rightY)
               .text(fmt(aiuUtil), rightColX + 115, rightY, { width: rightColW - 115, align: 'right' });
            rightY += 12;
          }
          doc.moveTo(rightColX, rightY).lineTo(L + W, rightY).strokeColor('#E5E7EB').lineWidth(0.5).stroke();
          rightY += 4;
        } else if (specialOp && specialOp.type === 'mandate') {
          let mandTerceros = 0;
          let mandPropios = 0;
          const mLineCodes = Array.isArray(specialOp.lineCodes) ? specialOp.lineCodes : [];
          lines.forEach((l, idx) => {
            const sub = l.subtotal != null ? Number(l.subtotal) : (Number(l.qty || 0) * Number(l.unitPrice || 0));
            const codeVal = String(mLineCodes[idx] != null ? mLineCodes[idx] : (specialOp.incomeCode != null ? specialOp.incomeCode : '1'));
            if (codeVal === '0') mandPropios += sub;
            else mandTerceros += sub;
          });
          if (mandTerceros > 0) {
            doc.text('Ingresos Terceros (Mandante)', rightColX, rightY)
               .text(fmt(mandTerceros), rightColX + 125, rightY, { width: rightColW - 125, align: 'right' });
            rightY += 12;
          }
          if (mandPropios > 0) {
            doc.text('Ingresos Propios (Mandatario)', rightColX, rightY)
               .text(fmt(mandPropios), rightColX + 125, rightY, { width: rightColW - 125, align: 'right' });
            rightY += 12;
          }
          doc.moveTo(rightColX, rightY).lineTo(L + W, rightY).strokeColor('#E5E7EB').lineWidth(0.5).stroke();
          rightY += 4;
        }
        doc.font('Helvetica-Bold').fontSize(8.5).fillColor('#000000');
        doc.text('Subtotal General', rightColX, rightY)
           .text(fmt(lineExtension), rightColX + 90, rightY, { width: rightColW - 90, align: 'right' });
        rightY += 13;
        doc.font('Helvetica').fontSize(8.5).fillColor('#000000');
        
        if (taxAmount > 0) {
          doc.text('IVA', rightColX, rightY)
             .text(fmt(taxAmount), rightColX + 90, rightY, { width: rightColW - 90, align: 'right' });
          rightY += 13;
        }

        const totalWithholdingVal = withholdingTotals.reduce((sum, w) => sum + w.amount, 0);
        if (totalWithholdingVal > 0) {
          doc.font('Helvetica').fontSize(8.5);
          doc.text('Total Retenciones', rightColX, rightY)
             .text(fmt(-totalWithholdingVal), rightColX + 90, rightY, { width: rightColW - 90, align: 'right' });
          rightY += 13;
        }

        doc.moveTo(rightColX, rightY).lineTo(L + W, rightY).strokeColor('#000000').lineWidth(0.5).stroke();
        rightY += 6;

        doc.font('Helvetica-Bold').fontSize(11).fillColor('#000000');
        doc.text('Total a Pagar', rightColX, rightY)
           .text(fmt(payableAmount - totalWithholdingVal), rightColX + 90, rightY, { width: rightColW - 90, align: 'right' });
        rightY += 16;
        
        y = Math.max(leftY, rightY) + 20;

        // --- 8. SIGNATURES SECTION ---
        if (y > doc.page.height - 90) {
          doc.addPage();
          y = 50;
        }
        
        const sigLineW = 160;
        const sigL = L + 30;
        const sigR = L + W - sigLineW - 30;

        doc.moveTo(sigL, y).lineTo(sigL + sigLineW, y).strokeColor('#000000').lineWidth(0.5).stroke();
        doc.moveTo(sigR, y).lineTo(sigR + sigLineW, y).stroke();
        
        y += 6;
        doc.font('Helvetica-Bold').fontSize(8).fillColor('#000000');
        if (isDS || isNDS) {
          doc.text('FIRMA ADQUIRENTE', sigL, y, { width: sigLineW, align: 'center' });
          doc.text('FIRMA PROVEEDOR (NO OBLIGADO)', sigR, y, { width: sigLineW, align: 'center' });
        } else {
          doc.text('FIRMA EMISOR', sigL, y, { width: sigLineW, align: 'center' });
          doc.text('FIRMA CLIENTE', sigR, y, { width: sigLineW, align: 'center' });
        }

        // --- 9. FOOTER SECTION ---
        const pageH = doc.page.height;
        doc.page.margins.bottom = 10;

        const cudeLabel = (isDS || isNDS || isNC || isND) ? 'CUDE: ' : 'CUFE: ';
        doc.font('Helvetica').fontSize(7);
        const footerH = doc.heightOfString(configFooter, { width: W, align: 'center' });
        doc.font('Helvetica').fontSize(6.5);
        const cufeH = doc.heightOfString(cudeLabel + cufe, { width: W });

        const pageNumY = pageH - 20;
        const footerY = pageNumY - footerH - 6;
        const cufeY = footerY - cufeH - 6;

        doc.font('Helvetica-Bold').fontSize(7.5).fillColor('#000000')
           .text(cudeLabel, L, cufeY, { continued: true })
           .font('Helvetica').fontSize(6.5).fillColor('#1F2937')
           .text(cufe, { width: W });

        doc.font('Helvetica').fontSize(7).fillColor('#4B5563')
           .text(configFooter, L, footerY, { width: W, align: 'center' });

        doc.font('Helvetica').fontSize(7.5).fillColor('#000000')
           .text('PÁGINA 1 / 1', L + W - 70, pageNumY, { width: 70, align: 'right' });

        doc.end();
      }
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * generateNominaPdf: Generates a high-contrast minimalist monochrome PDF graphic representation
 * for Nómina Electrónica and Notas de Ajuste de Nómina complying with DIAN Res. 000013/2021.
 */
function generateNominaPdf(xmlContent, filename, payrollData) {
  return new Promise(async (resolve, reject) => {
    try {
      let xml = String(xmlContent || '');
      let jsonObj = null;
      if (xml.trim().startsWith('{')) {
        try { jsonObj = JSON.parse(xml); } catch (_) {}
      } else if (xml.startsWith('PD94bWwg') || (!xml.includes('<') && !xml.trim().startsWith('{') && xml.length > 50)) {
        try {
          const dec = Buffer.from(xml, 'base64').toString('utf8');
          if (dec.includes('<') || dec.trim().startsWith('{')) {
            xml = dec;
            if (xml.trim().startsWith('{')) {
              try { jsonObj = JSON.parse(xml); } catch (_) {}
            }
          }
        } catch (_) {}
      }

      const pData = payrollData || {};
      const doc = new PDFDocument({ margin: 30, size: 'LETTER' });
      const buffers = [];
      doc.on('data', b => buffers.push(b));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      const fmt = (n) => '$ ' + Math.round(Number(n) || 0).toLocaleString('es-CO');

      function formatNumeroALetras(num) {
        const tempNum = parseFloat(String(num || 0)).toFixed(2).split('.');
        const entero = parseInt(tempNum[0], 10);
        const centavos = tempNum[1];
        if (entero === 0) return 'CERO PESOS M/CTE CON ' + centavos + '/100';

        function letras(n) {
          if (n < 10) return ['', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve'][n];
          if (n < 20) return ['Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve'][n - 10];
          if (n < 30) return n === 20 ? 'Veinte' : 'Veinti' + letras(n - 20).toLowerCase();
          if (n < 100) {
            const u = n % 10;
            const d = Math.floor(n / 10);
            const decenas = ['', '', '', 'Treinta', 'Cuarenta', 'Cincuenta', 'Sesenta', 'Setenta', 'Ochenta', 'Noventa'];
            return decenas[d] + (u > 0 ? ' y ' + letras(u).toLowerCase() : '');
          }
          if (n < 1000) {
            const d_u = n % 100;
            const c = Math.floor(n / 100);
            const centenas = ['', 'Cien', 'Doscientos', 'Trescientos', 'Cuatrocientos', 'Quinientos', 'Seiscientos', 'Setecientos', 'Ochocientos', 'Novecientos'];
            if (n === 100) return 'Cien';
            if (c === 1) return 'Ciento ' + letras(d_u).toLowerCase();
            return centenas[c] + (d_u > 0 ? ' ' + letras(d_u).toLowerCase() : '');
          }
          if (n < 1000000) {
            const mil = Math.floor(n / 1000);
            const resto = n % 1000;
            const t = mil === 1 ? 'Mil' : letras(mil) + ' mil';
            return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
          }
          if (n < 1000000000) {
            const millon = Math.floor(n / 1000000);
            const resto = n % 1000000;
            const t = millon === 1 ? 'Un millón' : letras(millon) + ' millones';
            return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
          }
          return String(n);
        }

        return (letras(entero) + ' PESOS M/CTE CON ' + centavos + '/100').toUpperCase();
      }

      function parseNominaXmlConcepts(xmlStr) {
        const devengos = [];
        const deducciones = [];
        if (!xmlStr) return { devengos, deducciones };

        // 1. JSON UBL 2.1 (MATIAS API / GRAVY)
        if (xmlStr.trim().startsWith('{')) {
          try {
            const j = JSON.parse(xmlStr);
            const earn = j.earn || j.accrued || {};
            const timeWorked = earn.basic?.worked_days || j.period?.time_worked || '30';

            // Básico
            if (earn.basic) {
              const val = parseFloat(earn.basic.salary_worked || 0);
              const days = earn.basic.worked_days || timeWorked;
              if (val > 0) devengos.push({ code: '001', name: 'Sueldo Básico', qty: `${days} días`, value: val });
            }

            // Auxilio de Transporte y Viáticos
            const tr = earn.transport || earn.transportation;
            if (tr) {
              const trObj = Array.isArray(tr) ? tr[0] : tr;
              const valAux = parseFloat(trObj?.transportation_assistance || trObj?.transport_assistance || 0);
              if (valAux > 0) devengos.push({ code: '040', name: 'Auxilio de Transporte', qty: `${timeWorked} días`, value: valAux });
              const valViatS = parseFloat(trObj?.viatic_maintenance || trObj?.viatic_salary_maintenance || 0);
              if (valViatS > 0) devengos.push({ code: '041', name: 'Viáticos Salariales', qty: '—', value: valViatS });
              const valViatNS = parseFloat(trObj?.viatic_non_salary_maintenance || 0);
              if (valViatNS > 0) devengos.push({ code: '042', name: 'Viáticos No Salariales', qty: '—', value: valViatNS });
            }

            // Horas Extras y Recargos
            const otConfig = [
              { key: 'HEDs', code: '101', name: 'Hora Extra Diurna', defaultPct: '25%' },
              { key: 'HENs', code: '102', name: 'Hora Extra Nocturna', defaultPct: '75%' },
              { key: 'HRNs', code: '103', name: 'Recargo Nocturno', defaultPct: '35%' },
              { key: 'HEDDFs', code: '104', name: 'Hora Extra Diurna Dominical/Festiva', defaultPct: '100%' },
              { key: 'HRDDFs', code: '105', name: 'Recargo Dominical/Festivo', defaultPct: '75%' },
              { key: 'HRDFs', code: '105', name: 'Recargo Dominical/Festivo', defaultPct: '75%' },
              { key: 'HENDFs', code: '106', name: 'Hora Extra Nocturna Dominical/Festiva', defaultPct: '150%' },
              { key: 'HRNDFs', code: '107', name: 'Recargo Nocturno Dominical/Festivo', defaultPct: '110%' }
            ];
            otConfig.forEach(cfg => {
              const items = earn[cfg.key];
              if (Array.isArray(items)) {
                items.forEach(it => {
                  const val = parseFloat(it.payment || 0);
                  if (val > 0) {
                    const cant = it.amount || '1';
                    const pct = it.percentage ? `${it.percentage}%` : cfg.defaultPct;
                    devengos.push({ code: cfg.code, name: `${cfg.name} (${pct})`, qty: `${cant} hrs`, value: val });
                  }
                });
              }
            });

            // Vacaciones (comunes o compensadas)
            if (earn.vacations) {
              const com = earn.vacations.common || earn.vacations.enjoyed;
              if (com) {
                const val = parseFloat(com.payment || 0);
                const cant = com.amount || '—';
                if (val > 0) devengos.push({ code: '085', name: 'Vacaciones Disfrutadas / Comunes', qty: `${cant} días`, value: val });
              }
              const paid = earn.vacations.paid || earn.vacations.compensated;
              if (paid) {
                const val = parseFloat(paid.payment || 0);
                const cant = paid.amount || '—';
                if (val > 0) devengos.push({ code: '086', name: 'Vacaciones Compensadas', qty: `${cant} días`, value: val });
              }
            }

            // Prima de Servicios
            const prima = earn.bonus || earn.service_bonus;
            if (prima) {
              const pObj = Array.isArray(prima) ? prima[0] : prima;
              const val = parseFloat(pObj?.payment || 0);
              const cant = pObj?.amount || '';
              if (val > 0) devengos.push({ code: '080', name: 'Prima de Servicios (Pagada)', qty: cant ? `${cant} días` : '—', value: val });
              const valNS = parseFloat(pObj?.non_salary_payment || 0);
              if (valNS > 0) devengos.push({ code: '081', name: 'Prima de Servicios (No Salarial)', qty: '—', value: valNS });
            }

            // Cesantías e Intereses de Cesantías
            const ces = earn.cesantias || earn.severance;
            if (ces) {
              const cObj = Array.isArray(ces) ? ces[0] : ces;
              const valP = parseFloat(cObj?.payment || 0);
              const valInt = parseFloat(cObj?.interest_payment || cObj?.payment_interest || 0);
              const pct = cObj?.percentage || '12.00';
              if (valP > 0) devengos.push({ code: '090', name: 'Cesantías Pagadas', qty: '—', value: valP });
              if (valInt > 0) devengos.push({ code: '091', name: 'Intereses a las Cesantías Pagados', qty: `${pct}%`, value: valInt });
            }

            // Incapacidades
            const incList = earn.work_disabilities || earn.incapacity;
            if (Array.isArray(incList)) {
              incList.forEach(inc => {
                const val = parseFloat(inc.payment || 0);
                const cant = inc.amount || '1';
                const tipo = String(inc.type || inc.type_id || '1');
                const tipoLabel = tipo === '1' ? 'Común' : (tipo === '2' ? 'Profesional' : 'Laboral');
                if (val > 0) devengos.push({ code: '120', name: `Incapacidad (${tipoLabel})`, qty: `${cant} días`, value: val });
              });
            }

            // Licencias
            const licMP = earn.maternities || (earn.licenses && [earn.licenses.licenseMP].filter(Boolean));
            if (Array.isArray(licMP)) {
              licMP.forEach(lic => {
                const val = parseFloat(lic.payment || 0);
                if (val > 0) devengos.push({ code: '131', name: 'Licencia Maternidad / Paternidad', qty: `${lic.amount || 1} días`, value: val });
              });
            }
            const licR = earn.paid_leaves || (earn.licenses && [earn.licenses.licenseR].filter(Boolean));
            if (Array.isArray(licR)) {
              licR.forEach(lic => {
                const val = parseFloat(lic.payment || 0);
                if (val > 0) devengos.push({ code: '130', name: 'Licencia Remunerada', qty: `${lic.amount || 1} días`, value: val });
              });
            }
            const licNR = earn.non_paid_leaves || (earn.licenses && [earn.licenses.licenseNR].filter(Boolean));
            if (Array.isArray(licNR)) {
              licNR.forEach(lic => {
                devengos.push({ code: '132', name: 'Licencia No Remunerada', qty: `${lic.amount || 1} días`, value: 0 });
              });
            }

            // Bonificaciones
            if (Array.isArray(earn.bonuses)) {
              earn.bonuses.forEach(b => {
                const valS = parseFloat(b.salary_bonus || b.bonusS || 0);
                const valNS = parseFloat(b.non_salary_bonus || b.bonusNS || 0);
                if (valS > 0) devengos.push({ code: '060', name: 'Bonificación Salarial', qty: '—', value: valS });
                if (valNS > 0) devengos.push({ code: '061', name: 'Bonificación No Salarial', qty: '—', value: valNS });
              });
            }

            // Auxilios (aid o assistances: alias)
            const auxList = earn.aid || earn.assistances;
            if (Array.isArray(auxList)) {
              auxList.forEach(a => {
                const valS = parseFloat(a.salary_assistance || a.assistanceS || 0);
                const valNS = parseFloat(a.non_salary_assistance || a.assistanceNS || 0);
                if (valS > 0) devengos.push({ code: '070', name: 'Auxilio Salarial', qty: '—', value: valS });
                if (valNS > 0) devengos.push({ code: '071', name: 'Auxilio No Salarial', qty: '—', value: valNS });
              });
            }

            // Comisiones
            if (Array.isArray(earn.commissions)) {
              earn.commissions.forEach(c => {
                const val = parseFloat(c.commission || c.payment || 0);
                if (val > 0) devengos.push({ code: '050', name: 'Comisiones', qty: '—', value: val });
              });
            }

            // Dotación
            const dotVal = parseFloat(earn.endowment || earn.dotacion || 0);
            if (dotVal > 0) devengos.push({ code: '140', name: 'Dotación', qty: '—', value: dotVal });

            // Otros conceptos
            if (Array.isArray(earn.other_concepts)) {
              earn.other_concepts.forEach(oc => {
                const cS = parseFloat(oc.conceptS || oc.salary_concept || 0);
                const cNS = parseFloat(oc.conceptNS || oc.non_salary_concept || 0);
                const desc = oc.description || oc.concept_description || 'Otros Devengados';
                if (cS > 0) devengos.push({ code: '190', name: `${desc} (Salarial)`, qty: '—', value: cS });
                if (cNS > 0) devengos.push({ code: '191', name: `${desc} (No Salarial)`, qty: '—', value: cNS });
              });
            }

            // Compensaciones
            if (Array.isArray(earn.compensations)) {
              earn.compensations.forEach(comp => {
                const ord = parseFloat(comp.ordinary_compensation || comp.compensationO || 0);
                const ext = parseFloat(comp.extraordinary_compensation || comp.compensationE || 0);
                if (ord > 0) devengos.push({ code: '160', name: 'Compensación Ordinaria', qty: '—', value: ord });
                if (ext > 0) devengos.push({ code: '161', name: 'Compensación Extraordinaria', qty: '—', value: ext });
              });
            }

            // Bonos canasta / EPCTV
            const bondList = earn.bondEPCTVs || earn.vouchers;
            if (Array.isArray(bondList)) {
              bondList.forEach(b => {
                const val = parseFloat(b.paymentNS || b.paymentS || b.payment || 0);
                if (val > 0) devengos.push({ code: '165', name: 'Bono de Alimentación / Canasta', qty: '—', value: val });
              });
            }

            // Teletrabajo
            const teleVal = parseFloat(earn.teleworking || earn.telecommuting || 0);
            if (teleVal > 0) devengos.push({ code: '170', name: 'Auxilio Teletrabajo', qty: '—', value: teleVal });

            // Apoyo de Sostenimiento
            const sustVal = parseFloat(earn.sustaining_support || earn.support_sustainability || 0);
            if (sustVal > 0) devengos.push({ code: '180', name: 'Apoyo Sostenimiento (SENA)', qty: '—', value: sustVal });

            // Bonificación por Retiro
            const retBonVal = parseFloat(earn.withdrawal_bonus || earn.end_work_bonus || 0);
            if (retBonVal > 0) devengos.push({ code: '185', name: 'Bonificación de Retiro', qty: '—', value: retBonVal });

            // Indemnización
            const indScalar = parseFloat(earn.indemnification || 0);
            if (indScalar > 0) {
              devengos.push({ code: '175', name: 'Indemnización', qty: '—', value: indScalar });
            } else if (Array.isArray(earn.indemnities)) {
              earn.indemnities.forEach(ind => {
                const val = parseFloat(ind.indemnity || 0);
                if (val > 0) devengos.push({ code: '175', name: 'Indemnización', qty: '—', value: val });
              });
            }

            // Reintegros devengos
            const refScalar = parseFloat(earn.refund || 0);
            if (refScalar > 0) {
              devengos.push({ code: '195', name: 'Reintegro Devengos', qty: '—', value: refScalar });
            } else if (Array.isArray(earn.refunds)) {
              earn.refunds.forEach(rf => {
                const val = parseFloat(rf.refund || 0);
                if (val > 0) devengos.push({ code: '195', name: 'Reintegro Devengos', qty: '—', value: val });
              });
            }

            // Pagos a Terceros
            const p3List = earn.payments_third_party || earn.third_party_payments;
            if (Array.isArray(p3List)) {
              p3List.forEach(p3 => {
                const val = parseFloat(p3.payment_third_party || p3.third_party_payment || 0);
                if (val > 0) devengos.push({ code: '196', name: 'Pago a Terceros (Devengo)', qty: '—', value: val });
              });
            }

            // ── DEDUCCIONES ──
            const ded = j.deductions || {};
            const saludObj = ded.health || ded.eps_type;
            if (saludObj) {
              const val = parseFloat(saludObj.deduction || 0);
              const pct = saludObj.percentage || '4.00';
              if (val > 0) deducciones.push({ code: '201', name: 'Salud (Aporte Trabajador)', qty: `${pct}%`, value: val });
            }

            const pensionObj = ded.pension_fund || ded.pension_type;
            if (pensionObj) {
              const val = parseFloat(pensionObj.deduction || 0);
              const pct = pensionObj.percentage || '4.00';
              if (val > 0) deducciones.push({ code: '202', name: 'Fondo Pensión (Aporte Trabajador)', qty: `${pct}%`, value: val });
            }

            const fspObj = ded.fundSP || ded.deduction_sp;
            if (fspObj) {
              const valSP = parseFloat(fspObj.deduction || fspObj.deduction_sp || 0);
              const valSub = parseFloat(fspObj.deductionSub || 0);
              const pct = fspObj.percentage || '1.00';
              if (valSP > 0) deducciones.push({ code: '203', name: 'Fondo de Solidaridad Pensional', qty: `${pct}%`, value: valSP });
              if (valSub > 0) deducciones.push({ code: '204', name: 'Fondo de Subsistencia Pensional', qty: '—', value: valSub });
            }

            if (Array.isArray(ded.trade_union)) {
              ded.trade_union.forEach(s => {
                const val = parseFloat(s.deduction || 0);
                const pct = s.percentage ? `${s.percentage}%` : '—';
                if (val > 0) deducciones.push({ code: '210', name: 'Cuota Sindical', qty: pct, value: val });
              });
            }

            if (Array.isArray(ded.sanctions)) {
              ded.sanctions.forEach(s => {
                const pub = parseFloat(s.sanctionPublic || s.public_sanction || 0);
                const priv = parseFloat(s.sanctionPriv || s.private_sanction || 0);
                const val = pub + priv;
                if (val > 0) deducciones.push({ code: '220', name: 'Sanciones Disciplinarias', qty: '—', value: val });
              });
            }

            if (Array.isArray(ded.libranzas)) {
              ded.libranzas.forEach(l => {
                const val = parseFloat(l.deduction || 0);
                const desc = l.description || 'Libranza';
                if (val > 0) deducciones.push({ code: '230', name: `Libranza (${desc})`, qty: '—', value: val });
              });
            }

            if (Array.isArray(ded.advances)) {
              ded.advances.forEach(a => {
                const val = parseFloat(a.advance || a.deduction || 0);
                if (val > 0) deducciones.push({ code: '235', name: 'Anticipos de Nómina', qty: '—', value: val });
              });
            }

            const retVal = parseFloat(ded.retefuente || ded.withholding_at_source || 0);
            if (retVal > 0) deducciones.push({ code: '240', name: 'Retención en la Fuente', qty: '—', value: retVal });

            if (Array.isArray(ded.other_deductions)) {
              ded.other_deductions.forEach(od => {
                const val = parseFloat(od.other_deduction || od.deduction || 0);
                const desc = od.description || 'Otras Deducciones';
                if (val > 0) deducciones.push({ code: '290', name: desc, qty: '—', value: val });
              });
            }

            return { devengos, deducciones };
          } catch (_) {}
        }

        const getAttr = (str, attr) => {
          const m = str ? str.match(new RegExp(`${attr}="([^"]*)"`, 'i')) : null;
          return m ? m[1] : '';
        };

        // Basico
        const mBasico = xmlStr.match(/<Basico\s+([^>]+)\/>/i);
        if (mBasico) {
          const dias = getAttr(mBasico[1], 'DiasTrabajados') || '30';
          const val = parseFloat(getAttr(mBasico[1], 'SueldoTrabajado') || '0');
          if (val > 0) devengos.push({ code: '001', name: 'Sueldo Básico', qty: `${dias} días`, value: val });
        }

        // Transporte
        const mTrans = xmlStr.match(/<Transporte\s+([^>]+)\/>/i);
        if (mTrans) {
          const aux = parseFloat(getAttr(mTrans[1], 'AuxilioTransporte') || '0');
          if (aux > 0) devengos.push({ code: '040', name: 'Auxilio de Transporte', qty: '30 días', value: aux });
        }

        // OtrosConceptos / OtroConcepto
        const ocRegex = /<OtroConcepto\s+([^>]+)\/>/gi;
        let ocMatch;
        while ((ocMatch = ocRegex.exec(xmlStr)) !== null) {
          const attrs = ocMatch[1];
          const desc = getAttr(attrs, 'DescripcionConcepto') || getAttr(attrs, 'Conceptoo') || getAttr(attrs, 'Descripcion') || 'Otros Devengados y Auxilios';
          const cNS = parseFloat(getAttr(attrs, 'ConceptoNS') || getAttr(attrs, 'PagoNS') || '0');
          const cS = parseFloat(getAttr(attrs, 'ConceptoS') || getAttr(attrs, 'PagoS') || '0');
          if (cS > 0) devengos.push({ code: '190', name: `${desc} (Salarial)`, qty: '—', value: cS });
          if (cNS > 0) devengos.push({ code: '191', name: `${desc} (No Salarial)`, qty: '—', value: cNS });
        }

        // Horas extras
        const heRegex = /<(HED|HEN|HRD|HRN|HEDDF|HENDF|HRDDF|HRNDDF)\s+([^>]+)\/>/gi;
        let heMatch;
        const heNames = {
          'HED': 'Hora Extra Diurna (25%)', 'HEN': 'Hora Extra Nocturna (75%)',
          'HRD': 'Recargo Diurno Festivo (75%)', 'HRN': 'Recargo Nocturno (35%)',
          'HEDDF': 'Hora Extra Diurna Dominical/Festiva (100%)', 'HENDF': 'Hora Extra Nocturna Dominical/Festiva (150%)',
          'HRDDF': 'Recargo Diurno Dominical/Festivo (75%)', 'HRNDDF': 'Recargo Nocturno Dominical/Festivo (110%)'
        };
        while ((heMatch = heRegex.exec(xmlStr)) !== null) {
          const tag = heMatch[1].toUpperCase();
          const attrs = heMatch[2];
          const cant = getAttr(attrs, 'Cantidad');
          const pago = parseFloat(getAttr(attrs, 'Pago') || '0');
          if (pago > 0) devengos.push({ code: '101', name: heNames[tag] || tag, qty: `${cant} hrs`, value: pago });
        }

        // Vacaciones / Primas / Cesantías
        const mVac = xmlStr.match(/<VacacionesComunes\s+([^>]+)\/>/i);
        if (mVac) {
          const d = getAttr(mVac[1], 'Cantidad');
          const v = parseFloat(getAttr(mVac[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '085', name: 'Vacaciones Disfrutadas / Comunes', qty: `${d} días`, value: v });
        }
        const mVacComp = xmlStr.match(/<VacacionesCompensadas\s+([^>]+)\/>/i);
        if (mVacComp) {
          const d = getAttr(mVacComp[1], 'Cantidad');
          const v = parseFloat(getAttr(mVacComp[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '086', name: 'Vacaciones Compensadas', qty: `${d} días`, value: v });
        }
        const mPrima = xmlStr.match(/<Primas\s+([^>]+)\/>/i);
        if (mPrima) {
          const v = parseFloat(getAttr(mPrima[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '080', name: 'Prima de Servicios (Pagada)', qty: '—', value: v });
        }
        const mCes = xmlStr.match(/<Cesantias\s+([^>]+)\/>/i);
        if (mCes) {
          const v = parseFloat(getAttr(mCes[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '090', name: 'Cesantías Pagadas', qty: '—', value: v });
          const vInt = parseFloat(getAttr(mCes[1], 'PagoIntereses') || '0');
          const pctInt = getAttr(mCes[1], 'Porcentaje') || '12.00';
          if (vInt > 0) devengos.push({ code: '091', name: 'Intereses a las Cesantías Pagados', qty: `${pctInt}%`, value: vInt });
        }

        // Dotación
        const mDot = xmlStr.match(/<Dotacion\s*([^>]*)>([^<]*)<\/Dotacion>/i) || xmlStr.match(/<Dotacion\s+([^>]+)\/>/i);
        if (mDot) {
          const v = parseFloat(mDot[2] || getAttr(mDot[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '140', name: 'Dotación', qty: '—', value: v });
        }

        // Incapacidades
        const incRegex = /<Incapacidad\s+([^>]+)\/>/gi;
        let incMatch;
        while ((incMatch = incRegex.exec(xmlStr)) !== null) {
          const attrs = incMatch[1];
          const cant = getAttr(attrs, 'Cantidad') || '1';
          const pago = parseFloat(getAttr(attrs, 'Pago') || '0');
          const tipo = getAttr(attrs, 'Tipo') || '1';
          const tipoLbl = tipo === '1' ? 'Común' : (tipo === '2' ? 'Profesional' : 'Laboral');
          if (pago > 0) devengos.push({ code: '120', name: `Incapacidad (${tipoLbl})`, qty: `${cant} días`, value: pago });
        }

        // Licencias
        const licRegex = /<(LicenciaMP|LicenciaR|LicenciaNR)\s+([^>]+)\/>/gi;
        let licMatch;
        while ((licMatch = licRegex.exec(xmlStr)) !== null) {
          const tag = licMatch[1];
          const attrs = licMatch[2];
          const cant = getAttr(attrs, 'Cantidad') || '1';
          const pago = parseFloat(getAttr(attrs, 'Pago') || '0');
          if (tag === 'LicenciaMP' && pago > 0) devengos.push({ code: '131', name: 'Licencia Maternidad / Paternidad', qty: `${cant} días`, value: pago });
          else if (tag === 'LicenciaR' && pago > 0) devengos.push({ code: '130', name: 'Licencia Remunerada', qty: `${cant} días`, value: pago });
          else if (tag === 'LicenciaNR') devengos.push({ code: '132', name: 'Licencia No Remunerada', qty: `${cant} días`, value: 0 });
        }

        // Bonificaciones
        const bonRegex = /<Bonificacion\s+([^>]+)\/>/gi;
        let bonMatch;
        while ((bonMatch = bonRegex.exec(xmlStr)) !== null) {
          const attrs = bonMatch[1];
          const bonS = parseFloat(getAttr(attrs, 'BonificacionS') || '0');
          const bonNS = parseFloat(getAttr(attrs, 'BonificacionNS') || '0');
          if (bonS > 0) devengos.push({ code: '060', name: 'Bonificación Salarial', qty: '—', value: bonS });
          if (bonNS > 0) devengos.push({ code: '061', name: 'Bonificación No Salarial', qty: '—', value: bonNS });
        }

        // Auxilios
        const auxRegex = /<Auxilio\s+([^>]+)\/>/gi;
        let auxMatch;
        while ((auxMatch = auxRegex.exec(xmlStr)) !== null) {
          const attrs = auxMatch[1];
          const auxS = parseFloat(getAttr(attrs, 'AuxilioS') || '0');
          const auxNS = parseFloat(getAttr(attrs, 'AuxilioNS') || '0');
          if (auxS > 0) devengos.push({ code: '070', name: 'Auxilio Salarial', qty: '—', value: auxS });
          if (auxNS > 0) devengos.push({ code: '071', name: 'Auxilio No Salarial', qty: '—', value: auxNS });
        }

        // Teletrabajo / ApoyoSost / BonifRetiro / Indemnizacion
        const mTele = xmlStr.match(/<Teletrabajo\s*([^>]*)>([^<]*)<\/Teletrabajo>/i);
        if (mTele) {
          const v = parseFloat(mTele[2] || getAttr(mTele[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '170', name: 'Auxilio Teletrabajo', qty: '—', value: v });
        }
        const mSost = xmlStr.match(/<ApoyoSost\s*([^>]*)>([^<]*)<\/ApoyoSost>/i);
        if (mSost) {
          const v = parseFloat(mSost[2] || getAttr(mSost[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '180', name: 'Apoyo Sostenimiento (SENA)', qty: '—', value: v });
        }
        const mBRet = xmlStr.match(/<BonifRetiro\s*([^>]*)>([^<]*)<\/BonifRetiro>/i);
        if (mBRet) {
          const v = parseFloat(mBRet[2] || getAttr(mBRet[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '185', name: 'Bonificación Retiro', qty: '—', value: v });
        }
        const mInd = xmlStr.match(/<Indemnizacion\s*([^>]*)>([^<]*)<\/Indemnizacion>/i);
        if (mInd) {
          const v = parseFloat(mInd[2] || getAttr(mInd[1], 'Pago') || '0');
          if (v > 0) devengos.push({ code: '175', name: 'Indemnización', qty: '—', value: v });
        }

        // Deducciones: Salud
        const mSalud = xmlStr.match(/<Salud\s+([^>]+)\/>/i);
        if (mSalud) {
          const ded = parseFloat(getAttr(mSalud[1], 'Deduccion') || '0');
          const pct = getAttr(mSalud[1], 'Porcentaje') || '4.00';
          if (ded > 0) deducciones.push({ code: '201', name: 'Salud (Aporte Trabajador)', qty: `${pct}%`, value: ded });
        }

        // Pensión
        const mPension = xmlStr.match(/<FondoPension\s+([^>]+)\/>/i);
        if (mPension) {
          const ded = parseFloat(getAttr(mPension[1], 'Deduccion') || '0');
          const pct = getAttr(mPension[1], 'Porcentaje') || '4.00';
          if (ded > 0) deducciones.push({ code: '202', name: 'Pensión (Aporte Trabajador)', qty: `${pct}%`, value: ded });
        }

        // Fondo SP
        const mFsp = xmlStr.match(/<FondoSP\s+([^>]+)\/>/i);
        if (mFsp) {
          const ded = parseFloat(getAttr(mFsp[1], 'DeduccionSP') || getAttr(mFsp[1], 'Deduccion') || '0');
          if (ded > 0) deducciones.push({ code: '203', name: 'Fondo Solidaridad Pensional', qty: '1%', value: ded });
          const dedSub = parseFloat(getAttr(mFsp[1], 'DeduccionSub') || '0');
          if (dedSub > 0) deducciones.push({ code: '204', name: 'Fondo Subsistencia Pensional', qty: '—', value: dedSub });
        }

        // Retención en la Fuente
        const mRet = xmlStr.match(/<RetencionFuente>([^<]+)<\/RetencionFuente>/i);
        if (mRet) {
          const ded = parseFloat(mRet[1] || '0');
          if (ded > 0) deducciones.push({ code: '240', name: 'Retención en la Fuente', qty: '—', value: ded });
        }

        // Libranzas
        const libRegex = /<Libranza\s+([^>]+)\/>/gi;
        let libMatch;
        while ((libMatch = libRegex.exec(xmlStr)) !== null) {
          const attrs = libMatch[1];
          const ded = parseFloat(getAttr(attrs, 'Deduccion') || '0');
          const desc = getAttr(attrs, 'Descripcion') || 'Libranza';
          if (ded > 0) deducciones.push({ code: '230', name: `Libranza (${desc})`, qty: '—', value: ded });
        }

        // Anticipos
        const antRegex = /<Anticipo>([^<]+)<\/Anticipo>/gi;
        let antMatch;
        while ((antMatch = antRegex.exec(xmlStr)) !== null) {
          const ded = parseFloat(antMatch[1] || '0');
          if (ded > 0) deducciones.push({ code: '235', name: 'Anticipos de Nómina', qty: '—', value: ded });
        }

        return { devengos, deducciones };
      }

      const isDelete = (jsonObj && (jsonObj.payroll_type === 'delete' || (jsonObj.type_xml_id === 103 && jsonObj.deleting_predecessor))) || xml.includes('Eliminar') || xml.includes('TipoNota="2"') || (pData && pData.payrollType === 'delete');
      const isReplace = !isDelete && ((jsonObj && (jsonObj.payroll_type === 'replace' || jsonObj.replacing_predecessor || jsonObj.relevant_predecessor)) || xml.includes('Reemplazar') || xml.includes('TipoNota="1"'));
      const isAjuste = isDelete || isReplace || xml.includes('NominaIndividualDeAjuste') || xml.includes('TipoXML="103"') || String(filename || '').toUpperCase().startsWith('NAN');

      let docTitle = 'Documento Soporte de Pago de Nómina Electrónica';
      if (isDelete) {
        docTitle = 'Nota de Ajuste de Nómina Electrónica — Eliminación (Tipo 2)';
      } else if (isReplace) {
        docTitle = 'Nota de Ajuste de Nómina Electrónica — Reemplazo (Tipo 1)';
      } else if (isAjuste) {
        docTitle = 'Nota de Ajuste de Nómina Electrónica';
      }

      const getAttr = (tagRegex, attr) => {
        const m = xml.match(tagRegex);
        if (!m) return '';
        const mAttr = m[1].match(new RegExp(`${attr}="([^"]*)"`, 'i'));
        return mAttr ? mAttr[1] : '';
      };

      const pred = jsonObj?.deleting_predecessor || jsonObj?.replacing_predecessor || jsonObj?.relevant_predecessor || {};
      const predNum = pred.number || pred.document_number || getAttr(/<(Predecesor|Eliminar|Reemplazar)\s+([^>]+)\/>/i, 'NumeroPred') || pData.predecessorNumber || '';
      const predCune = pred.cune || getAttr(/<(Predecesor|Eliminar|Reemplazar)\s+([^>]+)\/>/i, 'CUNEPred') || pData.predecessorCune || '';
      const predDate = pred.generation_date || getAttr(/<(Predecesor|Eliminar|Reemplazar)\s+([^>]+)\/>/i, 'FechaGenPred') || pData.predecessorDate || '';

      const razonSocial = getAttr(/<Empleador\s+([^>]+)\/>/i, 'RazonSocial') || jsonObj?.company?.company_name || pData.companyName || 'EMPRESA';
      const nitEmp = getAttr(/<Empleador\s+([^>]+)\/>/i, 'NIT') || jsonObj?.company?.identification_number || pData.companyNit || '';
      const dvEmp = getAttr(/<Empleador\s+([^>]+)\/>/i, 'DV') || jsonObj?.company?.dv || '0';
      const nitCompleto = dvEmp ? `${nitEmp}-${dvEmp}` : nitEmp;

      const fIngreso = getAttr(/<Periodo\s+([^>]+)\/>/i, 'FechaIngreso') || jsonObj?.period?.date_entry || pData.dateHired || pData.startDate || pData.fIngreso || '—';
      const fRetiroRaw = getAttr(/<Periodo\s+([^>]+)\/>/i, 'FechaRetiro') || jsonObj?.period?.departure_date || pData.dateEnd || pData.retirementDate || pData.endDate || pData.fRetiro || '';
      const fRetiro = fRetiroRaw ? `${fRetiroRaw} (Cese de Contrato)` : 'Vigente (Sin Retiro)';

      let fLiqInicio = getAttr(/<Periodo\s+([^>]+)\/>/i, 'FechaLiquidacionInicio') || jsonObj?.period?.settlement_start_date || pData.settlementStartDate || pData.fLiqInicio || '';
      let fLiqFin = getAttr(/<Periodo\s+([^>]+)\/>/i, 'FechaLiquidacionFin') || jsonObj?.period?.settlement_end_date || pData.settlementEndDate || pData.fLiqFin || '';

      if (!fLiqInicio || fLiqInicio === '—') {
        if (pData.ano && pData.mes) {
          const mStr = String(pData.mes).padStart(2, '0');
          const lastDay = new Date(pData.ano, pData.mes, 0).getDate();
          fLiqInicio = `${pData.ano}-${mStr}-01`;
          fLiqFin = `${pData.ano}-${mStr}-${String(lastDay).padStart(2, '0')}`;
        } else if (predDate && predDate.length >= 7) {
          const parts = predDate.split('-');
          fLiqInicio = `${parts[0]}-${parts[1]}-01`;
          fLiqFin = `${parts[0]}-${parts[1]}-30`;
        }
      }
      if (!fLiqInicio) fLiqInicio = '—';
      if (!fLiqFin) fLiqFin = '—';

      const numSec = filename || (getAttr(/<NumeroSecuenciaXML\s+([^>]+)\/>/i, 'Numero')) || (jsonObj ? `${jsonObj.prefix || 'NOM'}-${jsonObj.document_number || '1'}` : 'NOM');
      const fEmision = getAttr(/<InformacionGeneral\s+([^>]+)\/>/i, 'FechaGen')
        ? `${getAttr(/<InformacionGeneral\s+([^>]+)\/>/i, 'FechaGen')} ${getAttr(/<InformacionGeneral\s+([^>]+)\/>/i, 'HoraGen') || ''}`.trim()
        : (jsonObj?.general_information?.generation_date ? `${jsonObj.general_information.generation_date} ${jsonObj.general_information.generation_time || ''}`.trim() : (pData.issueDate || new Date().toISOString().slice(0, 10)));

      const xmlEmpName = [
        getAttr(/<Trabajador\s+([^>]+)\/>/i, 'PrimerNombre'),
        getAttr(/<Trabajador\s+([^>]+)\/>/i, 'SegundoNombre'),
        getAttr(/<Trabajador\s+([^>]+)\/>/i, 'PrimerApellido'),
        getAttr(/<Trabajador\s+([^>]+)\/>/i, 'SegundoApellido')
      ].filter(Boolean).join(' ');
      const jsonEmpName = jsonObj?.employee ? [jsonObj.employee.first_name, jsonObj.employee.other_names, jsonObj.employee.first_surname, jsonObj.employee.second_surname].filter(Boolean).join(' ') : '';
      const empName = xmlEmpName || jsonEmpName || pData.empName || 'Colaborador';

      const empDoc = getAttr(/<Trabajador\s+([^>]+)\/>/i, 'NumeroDocumento') || jsonObj?.employee?.document_number || pData.empDoc || '—';
      const empAddress = getAttr(/<Trabajador\s+([^>]+)\/>/i, 'LugarTrabajoDireccion') || jsonObj?.employee?.work_address || pData.empAddress || '—';
      const empCityDept = pData.empCityDept || '—';
      const empPhone = pData.empPhone || '—';
      const empEmail = pData.empEmail || '—';

      const cargo = pData.cargo || 'Colaborador';
      const centroCostos = pData.costCenter || 'General / Colaboradores';
      const sueldoBase = parseFloat(getAttr(/<Trabajador\s+([^>]+)\/>/i, 'Sueldo') || jsonObj?.employee?.salary || pData.basicSalary || 0);

      function formatPaymentMethod(m) {
        const str = String(m || '').trim();
        const code = (str.match(/\d+/) || [str])[0];
        const methods = {
          '10': '10 - Efectivo',
          '42': '42 - Consignación Bancaria',
          '30': '30 - Transferencia ACH',
          '47': '47 - Transferencia Débito Bancaria',
          '20': '20 - Cheque',
          '48': '48 - Tarjeta Crédito',
          '49': '49 - Tarjeta Débito',
          '1': '01 - Instrumento no definido'
        };
        if (methods[code]) return methods[code];
        if (str.length > 3) return str;
        return str ? `${str} - Transferencia Bancaria` : '42 - Consignación Bancaria';
      }
      const rawPayMethod = pData.paymentMethod || getAttr(/<Pago\s+([^>]+)\/>/i, 'Metodo') || jsonObj?.payment?.means_payment_id || '42';
      const metodoPago = formatPaymentMethod(rawPayMethod);
      const payMethodCode = (String(rawPayMethod).match(/\d+/) || [''])[0];
      const isNonBankPay = payMethodCode === '10' || payMethodCode === '20';

      const banco = getAttr(/<Pago\s+([^>]+)\/>/i, 'Banco') || jsonObj?.payment?.bank || jsonObj?.payment?.bank_name || pData.bankName || 'Banco';
      const tipoCta = getAttr(/<Pago\s+([^>]+)\/>/i, 'TipoCuenta') || jsonObj?.payment?.account_type || pData.bankAccountType || 'Ahorros';
      const rawNumCta = String(getAttr(/<Pago\s+([^>]+)\/>/i, 'NumeroCuenta') || jsonObj?.payment?.account_number || pData.bankAccount || '').trim();
      const numCta = (isNonBankPay || rawNumCta === '0000000000') ? '' : rawNumCta;
      const ctaLabel = numCta ? `${banco} · ${tipoCta}: ${numCta}` : (payMethodCode === '10' ? 'Efectivo / Sin cuenta' : 'Sin cuenta bancaria');

      const epsLabel = pData.healthEntity || 'No asignada';
      const afpLabel = pData.pensionEntity || 'No asignada';
      const arlLabel = pData.arlEntity || 'No asignada';
      const cajaLabel = pData.cajaEntity || 'No asignada';
      const fechasPago = (xml.match(/<FechaPago>([^<]+)<\/FechaPago>/i) || [])[1] || (jsonObj?.payment_dates && jsonObj.payment_dates[0]) || fLiqFin;

      const cune = getAttr(/<InformacionGeneral\s+([^>]+)\/>/i, 'CUNE') || jsonObj?.cune || (xml.match(/documentkey=([a-f0-9]{64,})/i) || [])[1] || pData.cune || '—';

      const xmlSigningTime = (xml.match(/<(?:xades:)?SigningTime>([^<]+)<\/(?:xades:)?SigningTime>/i) || [])[1] || '';
      const formatColTimestamp = (rawTs) => {
        if (!rawTs) return '';
        const s = String(rawTs).trim();
        // Si ya viene con offset -05:00, extraer YYYY-MM-DD HH:mm:ss directo
        const mOffset = s.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2}:\d{2})(?:-05:00)?$/);
        if (mOffset && (s.includes('-05:00') || (!s.endsWith('Z') && !s.includes('+')))) {
          return `${mOffset[1]} ${mOffset[2]}`;
        }
        const parsedDate = new Date(s.includes('T') ? s : s.replace(' ', 'T') + 'Z');
        if (!isNaN(parsedDate.getTime())) {
          const col = new Date(parsedDate.getTime() - 5 * 3600 * 1000);
          return `${col.toISOString().slice(0, 10)} ${col.toISOString().slice(11, 19)}`;
        }
        return s;
      };
      const fFirmado = formatColTimestamp(xmlSigningTime) || formatColTimestamp(pData.issueDate) || fEmision;

      const xmlSigVal = ((xml.match(/<(?:ds:)?SignatureValue[^>]*>([^<]+)<\/(?:ds:)?SignatureValue>/i) || [])[1] || '').replace(/\s+/g, '');
      const firmaDigital = pData.digitalSignature || (xmlSigVal ? `${xmlSigVal.slice(0, 48)}...` : (cune && cune.length > 32 ? `${cune.slice(0, 32)}...` : 'SMbWtszsoY4c35SftX23XLEjWd0w9oDxB/jkn9H3H0eb4kz3kccNtRuWUqia4Ygm...'));

      const isWorkerPensioner = Boolean(
        getAttr(/<Trabajador\s+([^>]+)\/>/i, 'SubTipoTrabajador') === '01' ||
        jsonObj?.employee?.worker_subtype_id === 2 ||
        String(jsonObj?.employee?.worker_subtype_id || '') === '01' ||
        jsonObj?.employee?.worker_subtype?.code === '01' ||
        jsonObj?.employee?.is_pensioner ||
        pData.isPensioner ||
        pData.is_pensioner
      );

      // Totales oficiales
      let devTotal = 0;
      let dedTotal = 0;
      let netoTotal = 0;
      if (!isDelete) {
        devTotal = parseFloat((xml.match(/<DevengadosTotal>([^<]+)<\/DevengadosTotal>/i) || [])[1] || jsonObj?.total_earned || pData.totalDevengos || 0);
        dedTotal = parseFloat((xml.match(/<DeduccionesTotal>([^<]+)<\/DeduccionesTotal>/i) || [])[1] || jsonObj?.deductions_total || pData.totalDeducciones || 0);
        netoTotal = parseFloat((xml.match(/<ComprobanteTotal>([^<]+)<\/ComprobanteTotal>/i) || [])[1] || jsonObj?.total_voucher || pData.totalNeto || (devTotal - dedTotal));
      }
      const valorEnLetras = isDelete
        ? 'CERO PESOS M/CTE (DOCUMENTO DE ANULACIÓN TRIBUTARIA DIAN TIPO 2)'
        : (pData.valorEnLetras || formatNumeroALetras(Math.round(netoTotal)));

      const parsed = parseNominaXmlConcepts(xml);
      let isPensionerExento = false;

      if (!isDelete) {
        // Filtrar deducción de pensión ficticia (workaround Matías API) para pensionados Subtipo 01
        const sumDedBeforeFilter = parsed.deducciones.reduce((acc, x) => acc + x.value, 0);
        const pensionIdx = parsed.deducciones.findIndex(x => x.code === '202');
        if (pensionIdx !== -1) {
          const pensionVal = parsed.deducciones[pensionIdx].value;
          const matchesWithoutPension = Math.abs((sumDedBeforeFilter - pensionVal) - dedTotal) < 0.5 && Math.abs(sumDedBeforeFilter - dedTotal) >= 0.5;
          if (isWorkerPensioner || matchesWithoutPension) {
            parsed.deducciones.splice(pensionIdx, 1);
            isPensionerExento = true;
          }
        }

        // Verificación y balance de consistencia
        const sumDev = parsed.devengos.reduce((acc, x) => acc + x.value, 0);
        const diffDev = Math.round((devTotal - sumDev) * 100) / 100;
        if (Math.abs(diffDev) >= 0.01) {
          if (parsed.devengos.length === 0) {
            parsed.devengos.push({ code: '001', name: 'Sueldo Básico', qty: '30 días', value: devTotal });
          } else if (diffDev > 0) {
            parsed.devengos.push({ code: '099', name: 'Otros Devengados Período', qty: '—', value: diffDev });
          }
        }

        const sumDed = parsed.deducciones.reduce((acc, x) => acc + x.value, 0);
        const diffDed = Math.round((dedTotal - sumDed) * 100) / 100;
        if (Math.abs(diffDed) >= 0.01) {
          if (parsed.deducciones.length === 0 && dedTotal > 0) {
            parsed.deducciones.push({ code: '299', name: 'Deducciones de Nómina', qty: '—', value: dedTotal });
          } else if (diffDed > 0) {
            parsed.deducciones.push({ code: '299', name: 'Otras Deducciones Período', qty: '—', value: diffDed });
          }
        }
      }

      // QR Code Buffer
      const xmlQr = (xml.match(/<CodigoQR>([^<]+)<\/CodigoQR>/i) || [])[1] || '';
      const qrData = xmlQr || jsonObj?.qrDian || jsonObj?.qrData || pData.qrData || `NumFac=${numSec}&FecFac=${fEmision}&NitFac=${nitEmp}&DocAdq=${empDoc}&ValDev=${devTotal}&ValDed=${dedTotal}&ValTol=${netoTotal}&CUFE=${cune}`;
      let qrBuffer = null;
      try {
        qrBuffer = await fetchQrCode(qrData);
      } catch (_) {}

      // Coordenadas fijas página Carta
      const margin = 30;
      const W = 612 - (margin * 2); // 552
      let y = margin;

      doc.fillColor('#000000').font('Helvetica-Bold').fontSize(9.5).text(docTitle, margin, y);
      y += 14;

      doc.fillColor('#000000').font('Helvetica-Bold').fontSize(13).text(razonSocial, margin, y);
      y += 16;

      doc.fillColor('#333333').font('Helvetica').fontSize(8).text(`NIT: ${nitCompleto}`, margin, y);
      y += 11;

      doc.fillColor('#4B5563').font('Helvetica').fontSize(8).text(`Periodo de pago: ${fLiqInicio} al ${fLiqFin}`, margin, y);
      y += 11;

      doc.fillColor('#000000').font('Helvetica-Bold').fontSize(9).text(`Secuencia: ${numSec}`, margin, y);
      y += 12;

      doc.fillColor('#6B7280').font('Helvetica').fontSize(7.5).text(`Fecha emisión: ${fEmision}`, margin, y);

      // QR Code en la esquina superior derecha
      const qrSize = 64;
      const qrX = margin + W - qrSize;
      const qrY = margin;
      if (qrBuffer) {
        try {
          doc.image(qrBuffer, qrX, qrY, { width: qrSize, height: qrSize });
        } catch (_) {
          doc.rect(qrX, qrY, qrSize, qrSize).lineWidth(0.5).strokeColor('#000000').stroke();
          doc.fillColor('#666666').font('Helvetica').fontSize(7).text('QR DIAN', qrX, qrY + 28, { width: qrSize, align: 'center' });
        }
      } else {
        doc.rect(qrX, qrY, qrSize, qrSize).lineWidth(0.5).strokeColor('#000000').stroke();
        doc.fillColor('#666666').font('Helvetica').fontSize(7).text('QR DIAN', qrX, qrY + 28, { width: qrSize, align: 'center' });
      }

      y = Math.max(y + 8, margin + qrSize + 8);

      // Línea divisoria
      doc.moveTo(margin, y).lineTo(margin + W, y).lineWidth(0.75).strokeColor('#000000').stroke();
      y += 6;

      // ── 2. FICHA EMPLEADO Y AFILIACIONES (8 FILAS COMPLEMENTARIAS) ──
      const colW1 = W * 0.16;
      const colW2 = W * 0.34;
      const colW3 = W * 0.18;
      const colW4 = W * 0.32;

      const metaRows = [
        [ 'Empleado:', empName, 'Identificación:', empDoc ],
        [ 'Dirección:', empAddress, 'Ciudad / Depto:', empCityDept ],
        [ 'Teléfono:', empPhone, 'Correo Electrónico:', empEmail ],
        [ 'Sueldo Base:', fmt(sueldoBase), 'Banco / Cuenta:', ctaLabel ],
        [ 'Fecha Ingreso:', fIngreso, 'Fecha Retiro:', fRetiro ],
        [ 'Método de Pago:', metodoPago, 'Fechas de Pago:', fechasPago ],
        [ 'Entidad Salud:', epsLabel, 'Entidad Pensión:', afpLabel ],
        [ 'Entidad ARL:', arlLabel, 'Entidad Caja:', cajaLabel ]
      ];

      const rowH = 13.5;
      metaRows.forEach((r) => {
        doc.rect(margin, y, colW1, rowH).fillAndStroke('#F9FAFB', '#D1D5DB');
        doc.fillColor('#000000').font('Helvetica-Bold').fontSize(6.5).text(r[0], margin + 4, y + 3);

        doc.rect(margin + colW1, y, colW2, rowH).fillAndStroke('#FFFFFF', '#D1D5DB');
        doc.fillColor('#000000').font('Helvetica').fontSize(6.5).text(r[1], margin + colW1 + 4, y + 3, { width: colW2 - 8, lineBreak: false });

        doc.rect(margin + colW1 + colW2, y, colW3, rowH).fillAndStroke('#F9FAFB', '#D1D5DB');
        doc.fillColor('#000000').font('Helvetica-Bold').fontSize(6.5).text(r[2], margin + colW1 + colW2 + 4, y + 3);

        doc.rect(margin + colW1 + colW2 + colW3, y, colW4, rowH).fillAndStroke('#FFFFFF', '#D1D5DB');
        doc.fillColor('#000000').font('Helvetica').fontSize(6.5).text(r[3], margin + colW1 + colW2 + colW3 + 4, y + 3, { width: colW4 - 8, lineBreak: false });

        y += rowH;
      });

      y += 8;

      if (isDelete) {
        // ── BLOQUE OFICIAL DE ANULACIÓN / ELIMINACIÓN TRIBUTARIA (TIPO 2) ──
        const blockH = 135;
        doc.rect(margin, y, W, blockH).fillAndStroke('#FFFBEB', '#D97706').lineWidth(1);

        doc.fillColor('#92400E').font('Helvetica-Bold').fontSize(9.5)
           .text('ACTA DE ANULACIÓN TRIBUTARIA — NOTA DE AJUSTE DE ELIMINACIÓN (TIPO 2)', margin + 10, y + 10, { width: W - 20, align: 'center' });

        doc.fillColor('#78350F').font('Helvetica').fontSize(7.5)
           .text('Resolución DIAN 000013 de 2021 | Anexo Técnico de Documento Soporte de Pago de Nómina Electrónica v1.0', margin + 10, y + 25, { width: W - 20, align: 'center' });

        const boxY = y + 40;
        const boxH = 55;
        doc.rect(margin + 10, boxY, W - 20, boxH).fillAndStroke('#FFFFFF', '#FCD34D').lineWidth(0.5);

        doc.fillColor('#1F2937').font('Helvetica-Bold').fontSize(7.5).text('DOCUMENTO PREDECESOR ANULADO:', margin + 18, boxY + 8);
        doc.font('Helvetica-Bold').fillColor('#B45309').text(predNum || 'NOM', margin + 180, boxY + 8);

        doc.fillColor('#1F2937').font('Helvetica-Bold').fontSize(7.5).text('FECHA GENERACIÓN PREDECESOR:', margin + 18, boxY + 22);
        doc.font('Helvetica').fillColor('#374151').text(predDate || '—', margin + 180, boxY + 22);

        doc.fillColor('#1F2937').font('Helvetica-Bold').fontSize(7.5).text('CUNE DEL DOCUMENTO PREDECESOR:', margin + 18, boxY + 36);
        doc.font('Courier').fontSize(6).fillColor('#1F2937').text(predCune || '—', margin + 180, boxY + 37, { width: W - 200, lineBreak: false });

        doc.fillColor('#4B5563').font('Helvetica-Oblique').fontSize(7)
           .text('Efecto Legal y Tributario: Esta Nota de Ajuste de Tipo 2 (Eliminar) anula y deja sin efectos tributarios ni laborales ante la DIAN el documento soporte predecesor citado. Al tratarse de un acto de anulación total, no incorpora nuevos devengos ni deducciones.', margin + 12, y + 102, { width: W - 24, align: 'justify' });

        y += blockH + 10;

        // Fila Totales de Anulación
        const totalH = 18;
        doc.rect(margin, y, W, totalH).fillAndStroke('#FEF3C7', '#D97706');
        doc.fillColor('#78350F').font('Helvetica-Bold').fontSize(8);
        doc.text('EFECTO MONETARIO RESULTANTE: ANULACIÓN TOTAL ($ 0)', margin, y + 5, { width: W, align: 'center' });
        y += totalH + 10;

      } else {
        // Banner de Reemplazo si es Tipo 1
        if (isReplace && (predNum || predCune)) {
          const repH = 26;
          doc.rect(margin, y, W, repH).fillAndStroke('#EFF6FF', '#2563EB').lineWidth(0.75);
          doc.fillColor('#1E40AF').font('Helvetica-Bold').fontSize(7.5)
             .text('NOTA DE AJUSTE POR REEMPLAZO (TIPO 1) — SUSTITUCIÓN ÍNTEGRA DE NÓMINA PREDECESORA', margin + 8, y + 4);
          doc.fillColor('#1F2937').font('Helvetica').fontSize(6.5)
             .text(`Comprobante Predecesor: ${predNum || 'NOM'}   |   Fecha Predecesor: ${predDate || '—'}   |   CUNE: ${predCune || '—'}`, margin + 8, y + 14, { width: W - 16, lineBreak: false });
          y += repH + 6;
        }

        // ── 3. TABLA DE CONCEPTOS (5 COLUMNAS UNIFICADAS) ──
        const tColW = [ W * 0.10, W * 0.42, W * 0.14, W * 0.17, W * 0.17 ];
        const tColX = [
          margin,
          margin + tColW[0],
          margin + tColW[0] + tColW[1],
          margin + tColW[0] + tColW[1] + tColW[2],
          margin + tColW[0] + tColW[1] + tColW[2] + tColW[3]
        ];

        const headerH = 15;
        doc.rect(margin, y, W, headerH).fillAndStroke('#F3F4F6', '#000000');
        doc.fillColor('#000000').font('Helvetica-Bold').fontSize(7.5);
        doc.text('Código', tColX[0] + 4, y + 4, { width: tColW[0] - 8, align: 'left' });
        doc.text('Descripción', tColX[1] + 4, y + 4, { width: tColW[1] - 8, align: 'left' });
        doc.text('Unidades / %', tColX[2] + 4, y + 4, { width: tColW[2] - 8, align: 'center' });
        doc.text('Devengos', tColX[3] + 4, y + 4, { width: tColW[3] - 8, align: 'right' });
        doc.text('Deducciones', tColX[4] + 4, y + 4, { width: tColW[4] - 8, align: 'right' });
        y += headerH;

        const cRowH = 13.5;
        parsed.devengos.forEach((d, idx) => {
          const bg = (idx % 2 === 0) ? '#FFFFFF' : '#FAFAFA';
          doc.rect(margin, y, W, cRowH).fillAndStroke(bg, '#E5E7EB');
          doc.fillColor('#000000').font('Helvetica').fontSize(6.8);
          doc.text(d.code, tColX[0] + 4, y + 3.5, { width: tColW[0] - 8 });
          doc.text(d.name, tColX[1] + 4, y + 3.5, { width: tColW[1] - 8, lineBreak: false });
          doc.text(d.qty, tColX[2] + 4, y + 3.5, { width: tColW[2] - 8, align: 'center' });
          doc.text(fmt(d.value), tColX[3] + 4, y + 3.5, { width: tColW[3] - 8, align: 'right' });
          doc.fillColor('#9CA3AF').text('—', tColX[4] + 4, y + 3.5, { width: tColW[4] - 8, align: 'right' });
          y += cRowH;
        });

        parsed.deducciones.forEach((d, idx) => {
          const bg = ((parsed.devengos.length + idx) % 2 === 0) ? '#FFFFFF' : '#FAFAFA';
          doc.rect(margin, y, W, cRowH).fillAndStroke(bg, '#E5E7EB');
          doc.fillColor('#000000').font('Helvetica').fontSize(6.8);
          doc.text(d.code, tColX[0] + 4, y + 3.5, { width: tColW[0] - 8 });
          doc.text(d.name, tColX[1] + 4, y + 3.5, { width: tColW[1] - 8, lineBreak: false });
          doc.text(d.qty, tColX[2] + 4, y + 3.5, { width: tColW[2] - 8, align: 'center' });
          doc.fillColor('#9CA3AF').text('—', tColX[3] + 4, y + 3.5, { width: tColW[3] - 8, align: 'right' });
          doc.fillColor('#000000').text(fmt(d.value), tColX[4] + 4, y + 3.5, { width: tColW[4] - 8, align: 'right' });
          y += cRowH;
        });

        doc.rect(margin, y - (cRowH * (parsed.devengos.length + parsed.deducciones.length)), W, cRowH * (parsed.devengos.length + parsed.deducciones.length)).strokeColor('#000000').lineWidth(0.5).stroke();

        // Fila Totales
        const totalH = 15;
        doc.rect(margin, y, W, totalH).fillAndStroke('#F9FAFB', '#000000');
        doc.fillColor('#000000').font('Helvetica-Bold').fontSize(7.5);
        doc.text('Totales:', margin + 4, y + 4, { width: tColW[0] + tColW[1] + tColW[2] - 8, align: 'right' });
        doc.text(fmt(devTotal), tColX[3] + 4, y + 4, { width: tColW[3] - 8, align: 'right' });
        doc.text(fmt(dedTotal), tColX[4] + 4, y + 4, { width: tColW[4] - 8, align: 'right' });
        y += totalH;

        // Fila Neto a Pagar
        const netoH = 17;
        doc.rect(margin, y, W, netoH).fillAndStroke('#F3F4F6', '#000000');
        doc.fillColor('#000000').font('Helvetica-Bold').fontSize(8.5);
        doc.text('Neto a Pagar:', margin + 4, y + 4.5, { width: tColW[0] + tColW[1] + tColW[2] - 8, align: 'right' });
        doc.font('Helvetica-Bold').fontSize(9.5).text(fmt(netoTotal), tColX[3] + 4, y + 4, { width: tColW[3] + tColW[4] - 8, align: 'right' });
        y += netoH + 8;
      }

      // ── 4. VALOR EN LETRAS ──
      doc.rect(margin, y, W, 15).fillAndStroke('#FAFAFA', '#D1D5DB');
      doc.fillColor('#000000').font('Helvetica-Bold').fontSize(6.5).text('Valor en letras: ', margin + 6, y + 4.5, { continued: true });
      doc.font('Helvetica').text(valorEnLetras);
      y += 20;

      // ── 5. NOTAS ──
      const notaTexto = isPensionerExento
        ? 'Comprobante de nómina procesado electrónicamente. Trabajador pensionado (Subtipo 01): exento de aporte a pensión (Art. 4 Ley 797 de 2003).'
        : 'Comprobante de nómina procesado electrónicamente. Documento válido ante las autoridades tributarias y laborales.';
      doc.rect(margin, y, W, 14).fillAndStroke('#FFFFFF', '#E5E7EB');
      doc.fillColor('#000000').font('Helvetica-Bold').fontSize(6.5).text('Notas: ', margin + 6, y + 3.5, { continued: true });
      doc.font('Helvetica').text(notaTexto);
      y += 19;

      // ── 6. BLOQUE DIAN LEGAL ──
      doc.rect(margin, y, W, 40).fillAndStroke('#FFFFFF', '#000000').lineWidth(0.5);
      doc.fillColor('#000000').font('Helvetica-Bold').fontSize(6.5).text('CUNE:', margin + 6, y + 4, { continued: true });
      doc.font('Courier').fontSize(6.5).text(` ${cune || '—'}`);

      doc.fillColor('#000000').font('Helvetica-Bold').fontSize(6.5).text('Fecha Firmado:', margin + 6, y + 16, { continued: true });
      doc.font('Helvetica').fontSize(6.5).text(` ${fFirmado}`);

      doc.fillColor('#000000').font('Helvetica-Bold').fontSize(6.5).text('Firma Digital:', margin + 6, y + 27, { continued: true });
      doc.font('Courier').fontSize(5.5).text(` ${firmaDigital}`);

      // ── 7. FOOTER ──
      doc.fillColor('#6B7280').font('Helvetica').fontSize(6).text(
        'Representación Gráfica de Nómina Individual. Software: GRAVY v2.0 | Emisión Electrónica DIAN UBL 2.1.',
        margin, 750, { width: W, align: 'center' }
      );

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

app.post('/api/dian/download-zip', async (req, res) => {
  try {
    const { xmlContent, filename, invoiceData } = req.body;
    if (!xmlContent || !filename) {
      return res.status(400).json({ error: 'Faltan parámetros requeridos (xmlContent, filename).' });
    }

    let finalXml = String(xmlContent || '');
    if (finalXml.startsWith('PD94bWwg') || (!finalXml.includes('<') && !finalXml.trim().startsWith('{') && finalXml.length > 50)) {
      try {
        finalXml = Buffer.from(finalXml, 'base64').toString('utf8');
      } catch (_) {}
    }

    // Generate PDF representation
    const isNomina = req.body.isNomina || finalXml.includes('NominaIndividual') || finalXml.includes('NominaIndividualDeAjuste') || String(filename || '').toUpperCase().startsWith('NOM') || String(filename || '').toUpperCase().startsWith('NAN');
    let pdfBuffer = null;
    try {
      if (isNomina) {
        pdfBuffer = await generateNominaPdf(finalXml, filename, req.body.payrollData || invoiceData);
      } else {
        pdfBuffer = await generateInvoicePdf(finalXml, filename, invoiceData);
      }
      console.log(`[GRAVY ORCHESTRATOR] PDF generado: ${pdfBuffer.length} bytes para ${filename}`);
    } catch (pdfErr) {
      console.warn(`[GRAVY ORCHESTRATOR] No se pudo generar PDF (se incluirá solo XML): ${pdfErr.message}`);
    }

    const zip = new AdmZip();
    zip.addFile(`${filename}.xml`, Buffer.from(finalXml, 'utf-8'));
    if (pdfBuffer) {
      zip.addFile(`${filename}.pdf`, pdfBuffer);
    }

    const zipBuffer = zip.toBuffer();
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}.zip"`);
    res.send(zipBuffer);
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error al generar ZIP:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/dian/generate-zip-file', async (req, res) => {
  try {
    const { xmlContent, filename, invoiceData } = req.body;
    if (!xmlContent || !filename) {
      return res.status(400).json({ error: 'Faltan parámetros requeridos (xmlContent, filename).' });
    }

    let finalXml = String(xmlContent || '');
    if (finalXml.startsWith('PD94bWwg') || (!finalXml.includes('<') && !finalXml.trim().startsWith('{') && finalXml.length > 50)) {
      try {
        finalXml = Buffer.from(finalXml, 'base64').toString('utf8');
      } catch (_) {}
    }

    const isNomina = req.body.isNomina || finalXml.includes('NominaIndividual') || finalXml.includes('NominaIndividualDeAjuste') || String(filename || '').toUpperCase().startsWith('NOM') || String(filename || '').toUpperCase().startsWith('NAN');
    let pdfBuffer = null;
    try {
      if (isNomina) {
        pdfBuffer = await generateNominaPdf(finalXml, filename, req.body.payrollData || invoiceData);
      } else {
        pdfBuffer = await generateInvoicePdf(finalXml, filename, invoiceData);
      }
      console.log(`[GRAVY ORCHESTRATOR] PDF generado para ZIP de correo: ${pdfBuffer.length} bytes para ${filename}`);
    } catch (pdfErr) {
      console.warn(`[GRAVY ORCHESTRATOR] No se pudo generar PDF para ZIP de correo (se incluirá solo XML): ${pdfErr.message}`);
    }

    const zip = new AdmZip();
    zip.addFile(`${filename}.xml`, Buffer.from(finalXml, 'utf-8'));
    if (pdfBuffer) {
      zip.addFile(`${filename}.pdf`, pdfBuffer);
    }

    const zipBuffer = zip.toBuffer();
    const tempDir = path.resolve(__dirname, '..', 'temp_zips');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    
    const absoluteZipPath = path.join(tempDir, `${filename}.zip`);
    fs.writeFileSync(absoluteZipPath, zipBuffer);
    
    console.log(`[GRAVY ORCHESTRATOR] ZIP temporal de correo guardado en: ${absoluteZipPath}`);
    res.json({ success: true, zipPath: absoluteZipPath });
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error al generar archivo ZIP de correo:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/dian/generate-pdf', async (req, res) => {
  try {
    const { xmlContent, filename = 'document', invoiceData, format } = req.body;
    const isNomina = req.body.isNomina || (xmlContent || '').includes('NominaIndividual') || (xmlContent || '').includes('NominaIndividualDeAjuste') || String(filename || '').toUpperCase().startsWith('NOM') || String(filename || '').toUpperCase().startsWith('NAN');
    let pdfBuffer;
    if (isNomina) {
      pdfBuffer = await generateNominaPdf(xmlContent || '', filename, req.body.payrollData || invoiceData || null);
    } else {
      pdfBuffer = await generateInvoicePdf(xmlContent || '', filename, invoiceData || null);
    }
    if (format === 'base64' || req.query.format === 'base64') {
      return res.json({
        success: true,
        pdfBase64: pdfBuffer.toString('base64'),
        filename: `${filename}.pdf`
      });
    }
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Length': pdfBuffer.length,
      'Content-Disposition': `inline; filename="${filename}.pdf"`
    });
    res.send(pdfBuffer);
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error al generar PDF DIAN:', err);
    res.status(500).json({ error: err.message });
  }
});

function renderPhStatementPage(doc, statementData, pageIndex = 0, totalPages = 1, sharedOptions = {}) {
  const d = statementData || {};
  const c = sharedOptions.companyData || {};
  const companyName = d.companyName || c.companyName || 'COPROPIEDAD RESIDENCIAL P.H.';
  const companyNit = d.companyNit || c.companyNit || '';
  const companyAddress = d.companyAddress || c.companyAddress || '';
  const companyPhone = d.companyPhone || c.companyPhone || '';
  const companyEmail = d.companyEmail || c.companyEmail || '';
  const companyCity = d.companyCity || c.companyCity || '';
  const companyLogo = d.companyLogo || c.companyLogo || '';
  const sharedLogo = sharedOptions.sharedLogo || null;

  const docType = d.docType || 'invoice';
  const docLabel = docType === 'statement' ? 'ESTADO DE CUENTA' : 'CUENTA DE COBRO';
  const docNumber = d.docNumber || '0000';
  const period = d.period || '';

  const getMonthNameUpper = (p) => {
    if (!p) return '—';
    const parts = String(p).split('-');
    const m = parseInt(parts[1], 10) || 1;
    const months = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
    return months[m - 1] || '';
  };
  const periodName = getMonthNameUpper(period);
  const periodYear = period.split('-')[0] || '';

  const fmtDateDDMMYYYY = (dStr) => {
    if (!dStr) return '—';
    const s = String(dStr).trim();
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return `${m[3]}/${m[2]}/${m[1]}`;
    return s;
  };

  const date = fmtDateDDMMYYYY(d.date);
  const dueDate = fmtDateDDMMYYYY(d.dueDate || d.date);

  const ownerName = d.ownerName || 'Copropietario';
  const ownerNit = d.ownerDocNumber || d.ownerNit || '—';
  const ownerAddress = d.ownerAddress || '';
  const ownerPhone = d.ownerPhone || '—';
  const ownerEmail = d.ownerEmail || '—';

  const prevMonthUnitRecaudo = Number(d.prevMonthUnitRecaudo) || 0;
  const prevMonthTotalRecaudo = Number(d.prevMonthTotalRecaudo) || 0;
  const prevMonthName = d.prevMonthName || '';

  const propertyName = d.propertyName || 'Unidad';
  const propertyCode = d.propertyCode || propertyName;
  const propertyArea = d.propertyArea || '';
  const propertyCoef = d.propertyCoef || '';
  const propertyMatricula = d.propertyMatricula || '';

  const getCanonicalConceptName = (rawDesc) => {
    if (!rawDesc) return 'CONCEPTO';
    const str = String(rawDesc).trim();
    const norm = str
      .toLowerCase()
      .replace(/[áàäâ]/g, 'a')
      .replace(/[éèëê]/g, 'e')
      .replace(/[íìïî]/g, 'i')
      .replace(/[óòöô]/g, 'o')
      .replace(/[úùüû]/g, 'u');

    if (
      (norm.includes('interes') && norm.includes('mora')) ||
      norm === 'mora' ||
      norm.startsWith('mora ') ||
      norm.includes('intereses mora')
    ) {
      return 'INTERESES DE MORA';
    }

    if (
      norm.includes('cuota de administracion') ||
      norm.includes('cuota administracion') ||
      norm.includes('cuota ordinaria') ||
      norm === 'administracion'
    ) {
      return 'CUOTA ADMINISTRACION';
    }

    if (
      norm.includes('fondo de imprevistos') ||
      norm.includes('fondo imprevistos')
    ) {
      return 'FONDO DE IMPREVISTOS';
    }

    return str;
  };

  // Regrupar conceptos por rubro (ID-First con unificación canónica de mora)
  const rawList = d.conceptsList || [];
  const conceptsMap = {};
  rawList.forEach(item => {
    const rawId = item.conceptId || item.concept_id || '';
    const desc = getCanonicalConceptName(item.description);
    const isMora = desc === 'INTERESES DE MORA' || String(item.description || '').toLowerCase().includes('mora');
    const groupKey = isMora ? '__MORA__' : (rawId ? ('ID_' + rawId) : ('__TEXT_' + desc));
    const displayName = isMora ? 'INTERESES DE MORA' : (item.description ? String(item.description).toUpperCase() : desc);

    if (!conceptsMap[groupKey]) {
      conceptsMap[groupKey] = {
        conceptId: rawId,
        description: displayName,
        saldoAnterior: 0,
        cobrosMes: 0,
        saldoActual: 0
      };
    }
    conceptsMap[groupKey].saldoAnterior += Number(item.saldoAnterior) || 0;
    conceptsMap[groupKey].cobrosMes += Number(item.cobrosMes) || 0;
    conceptsMap[groupKey].saldoActual += Number(item.saldoActual) || 0;
  });

  const conceptsList = Object.keys(conceptsMap).map(k => conceptsMap[k]);
  conceptsList.sort((a, b) => {
    const nameA = a.description.toUpperCase();
    const nameB = b.description.toUpperCase();
    const isAntA = nameA.includes('ANTICIPO') || nameA.includes('SALDO A FAVOR');
    const isAntB = nameB.includes('ANTICIPO') || nameB.includes('SALDO A FAVOR');
    if (isAntA && !isAntB) return 1;
    if (!isAntA && isAntB) return -1;

    if (nameA.includes('ADMIN') && !nameB.includes('ADMIN')) return -1;
    if (!nameA.includes('ADMIN') && nameB.includes('ADMIN')) return 1;
    if (nameA.includes('MORA') && !nameB.includes('MORA')) return 1;
    if (!nameA.includes('MORA') && nameB.includes('MORA')) return -1;
    return nameA.localeCompare(nameB);
  });

  const totalActual = conceptsList.reduce((s, c) => s + c.saldoActual, 0);
  const notes = (d.notes || 'CONSIGNAR EN LAS CUENTAS BANCARIAS AUTORIZADAS DE LA COPROPIEDAD INDICANDO LA REFERENCIA DE UNIDAD PARA RECAUDO.').trim();

  const cleanFmt = (value) => {
    if (value === undefined || value === null || isNaN(Number(value))) return "0.00";
    var num = Number(value);
    var isNeg = num < 0;
    var absParts = Math.abs(num).toFixed(2).split('.');
    absParts[0] = absParts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (isNeg ? "- " : "") + absParts[0];
  };

  const numeroALetras = (num) => {
    var rawFloat = parseFloat(String(num));
    if (isNaN(rawFloat) || Math.abs(rawFloat) < 0.01) return 'SON: CERO PESOS M/CTE';
    var isNegative = rawFloat < 0;
    var absVal = Math.abs(rawFloat);
    var tempNum = absVal.toFixed(2).split('.');
    var entero = parseInt(tempNum[0], 10);
    if (entero === 0) return 'SON: CERO PESOS M/CTE';
    function letras(n) {
      if (n <= 0) return '';
      if (n < 10) return ['', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve'][n] || '';
      if (n < 20) return ['Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve'][n - 10] || '';
      if (n < 30) return n === 20 ? 'Veinte' : 'Veinti' + letras(n - 20).toLowerCase();
      if (n < 100) {
        var u = n % 10;
        var d = Math.floor(n / 10);
        var decenas = ['', '', '', 'Treinta', 'Cuarenta', 'Cincuenta', 'Sesenta', 'Setenta', 'Ochenta', 'Noventa'];
        return (decenas[d] || '') + (u > 0 ? ' y ' + letras(u).toLowerCase() : '');
      }
      if (n < 1000) {
        var d_u = n % 100;
        var c = Math.floor(n / 100);
        var centenas = ['', 'Cien', 'Doscientos', 'Trescientos', 'Cuatrocientos', 'Quinientos', 'Seiscientos', 'Setecientos', 'Ochocientos', 'Novecientos'];
        if (n === 100) return 'Cien';
        if (c === 1) return 'Ciento ' + letras(d_u).toLowerCase();
        return (centenas[c] || '') + (d_u > 0 ? ' ' + letras(d_u).toLowerCase() : '');
      }
      if (n < 1000000) {
        var mil = Math.floor(n / 1000);
        var resto = n % 1000;
        var t = mil === 1 ? 'Mil' : letras(mil) + ' mil';
        return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
      }
      if (n < 1000000000) {
        var millon = Math.floor(n / 1000000);
        var resto = n % 1000000;
        var t = millon === 1 ? 'Un millón' : letras(millon) + ' millones';
        return t + (resto > 0 ? ' ' + letras(resto).toLowerCase() : '');
      }
      return String(n);
    }
    var res = letras(entero) || 'Cero';
    res = res.charAt(0).toUpperCase() + res.slice(1);
    var prefix = isNegative ? 'MENOS ' : '';
    return ('Son: ' + prefix + res + ' PESOS M/CTE').toUpperCase();
  };

  // ─── PALETA MONOCROMÁTICA EJECUTIVA (NEUTRAL MINIMALIST) ──
  const COLOR_PRIMARY      = '#111827';
  const COLOR_TEXT         = '#1f2937';
  const COLOR_MUTED        = '#4b5563';
  const COLOR_LIGHT        = '#d1d5db';
  const COLOR_BORDER       = '#d1d5db';
  const COLOR_BORDER_LIGHT = '#e5e7eb';
  const COLOR_BG_CARD      = '#f9fafb';
  const COLOR_BG_ALT       = '#f3f4f6';

  const W = doc.page.width - 56;
  const L = 28;
  let y = 22;

  // ─── 1. HEADER EJECUTIVO (Logo con Máximo Protagonismo Visual) ──
  const colLogoW = 140;
  const colBoxW  = 165;
  const colCenterW = W - colLogoW - colBoxW - 16;
  const headerBoxH = 72;

  let logoRendered = false;
  if (sharedLogo) {
    try {
      doc.image(sharedLogo, L, y + 2, { fit: [colLogoW - 5, headerBoxH - 4] });
      logoRendered = true;
    } catch (e) {
      console.warn('[ORCHESTRATOR PH] Error rendering shared logo:', e.message);
    }
  } else if (companyLogo) {
    try {
      const base64Data = companyLogo.replace(/^data:image\/\w+;base64,/, '');
      const imgBuf = Buffer.from(base64Data, 'base64');
      doc.image(imgBuf, L, y + 2, { fit: [colLogoW - 5, headerBoxH - 4] });
      logoRendered = true;
    } catch (e) {
      console.warn('[ORCHESTRATOR PH] Error rendering logo:', e.message);
    }
  }
  if (!logoRendered) {
    doc.roundedRect(L, y + 2, colLogoW - 15, headerBoxH - 6, 4)
       .fillAndStroke(COLOR_BG_CARD, COLOR_BORDER);
    doc.font('Helvetica-Bold').fontSize(16).fillColor(COLOR_PRIMARY)
       .text(companyName.substring(0, 4).toUpperCase(), L, y + 24, { width: colLogoW - 15, align: 'center' });
  }

  // Datos Copropiedad
  const centerX = L + colLogoW;
  doc.font('Helvetica-Bold').fontSize(11.5).fillColor(COLOR_PRIMARY)
     .text(companyName.toUpperCase(), centerX, y + 2, { width: colCenterW, align: 'center' });
  
  let curCenterY = y + 17;
  if (companyNit) {
    doc.font('Helvetica-Bold').fontSize(8.5).fillColor(COLOR_TEXT)
       .text(`NIT ${companyNit}`, centerX, curCenterY, { width: colCenterW, align: 'center' });
    curCenterY += 11;
  }
  
  doc.font('Helvetica').fontSize(7.5).fillColor(COLOR_MUTED);
  if (companyAddress) {
    doc.text(companyAddress, centerX, curCenterY, { width: colCenterW, align: 'center' });
    curCenterY += 9.5;
  }
  if (companyPhone || companyEmail) {
    const contactLine = [companyPhone ? `Tel: ${companyPhone}` : '', companyEmail].filter(Boolean).join('  •  ');
    doc.text(contactLine, centerX, curCenterY, { width: colCenterW, align: 'center' });
    curCenterY += 9.5;
  }
  if (companyCity) {
    doc.text(companyCity, centerX, curCenterY, { width: colCenterW, align: 'center' });
    curCenterY += 9.5;
  }

  // Voucher Card
  const boxX = L + W - colBoxW;
  doc.roundedRect(boxX, y, colBoxW, headerBoxH, 5)
     .fillAndStroke('#ffffff', COLOR_BORDER);
  
  doc.roundedRect(boxX, y, colBoxW, 19, 4)
     .fill(COLOR_PRIMARY);
  doc.font('Helvetica-Bold').fontSize(8).fillColor('#ffffff')
     .text(docLabel, boxX, y + 5.5, { width: colBoxW, align: 'center', characterSpacing: 0.5 });

  doc.font('Helvetica-Bold').fontSize(13.5).fillColor(COLOR_PRIMARY)
     .text(`No. ${docNumber}`, boxX, y + 26, { width: colBoxW, align: 'center' });

  doc.moveTo(boxX + 10, y + 47).lineTo(boxX + colBoxW - 10, y + 47).strokeColor(COLOR_BORDER_LIGHT).lineWidth(0.6).stroke();

  doc.font('Helvetica-Bold').fontSize(7.5).fillColor(COLOR_MUTED)
     .text(`PERÍODO: `, boxX, y + 53, { width: colBoxW / 2 - 2, align: 'right' });
  doc.font('Helvetica-Bold').fontSize(7.5).fillColor(COLOR_PRIMARY)
     .text(`${periodName} ${periodYear}`.trim(), boxX + colBoxW / 2, y + 53, { width: colBoxW / 2 - 4, align: 'left' });

  y += headerBoxH + 7;

  doc.moveTo(L, y).lineTo(L + W, y).strokeColor(COLOR_BORDER).lineWidth(0.8).stroke();
  y += 6;

  // ─── 2. BLOQUE METADATOS: 3 PANELES ESTRUCTURADOS ────────
  const metaH = 80;
  const col1W = 250;
  const col2W = 145;
  const col3W = W - col1W - col2W - 12;

  // Panel 1: Datos del Copropietario
  const p1X = L;
  doc.roundedRect(p1X, y, col1W, metaH, 4).fillAndStroke(COLOR_BG_CARD, COLOR_BORDER);
  doc.rect(p1X, y, col1W, 16).fill(COLOR_PRIMARY);
  doc.font('Helvetica-Bold').fontSize(7).fillColor('#ffffff')
     .text('INFORMACIÓN DEL COPROPIETARIO', p1X + 8, y + 4.5);

  let p1Y = y + 21;
  const renderMetaRow = (label, val, x, yPos, labelW, valW) => {
    doc.font('Helvetica-Bold').fontSize(7).fillColor(COLOR_MUTED).text(label, x, yPos);
    doc.font('Helvetica-Bold').fontSize(7.5).fillColor(COLOR_TEXT).text(val || '—', x + labelW, yPos, { width: valW, ellipsis: true });
  };

  renderMetaRow('Nombre:', ownerName, p1X + 8, p1Y, 52, col1W - 68);
  p1Y += 13.5;
  renderMetaRow('NIT / C.C.:', ownerNit, p1X + 8, p1Y, 52, col1W - 68);
  p1Y += 13.5;
  renderMetaRow('Dirección:', ownerAddress || propertyName, p1X + 8, p1Y, 52, col1W - 68);
  p1Y += 13.5;
  renderMetaRow('Contacto:', [ownerPhone, ownerEmail].filter(s => s && s !== '—').join(' • ') || '—', p1X + 8, p1Y, 52, col1W - 68);

  // Panel 2: Unidad y Referencia Bancaria
  const p2X = p1X + col1W + 6;
  doc.roundedRect(p2X, y, col2W, metaH, 4).fillAndStroke(COLOR_BG_CARD, COLOR_BORDER);
  doc.rect(p2X, y, col2W, 16).fill(COLOR_PRIMARY);
  doc.font('Helvetica-Bold').fontSize(7).fillColor('#ffffff')
     .text('INMUEBLE & REFERENCIA', p2X, y + 4.5, { width: col2W, align: 'center' });

  doc.font('Helvetica').fontSize(6.5).fillColor(COLOR_MUTED).text('UNIDAD / INMUEBLE', p2X, y + 21, { width: col2W, align: 'center' });
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor(COLOR_PRIMARY).text(propertyName, p2X, y + 30, { width: col2W, align: 'center' });

  doc.moveTo(p2X + 12, y + 45).lineTo(p2X + col2W - 12, y + 45).strokeColor(COLOR_BORDER_LIGHT).lineWidth(0.5).stroke();

  doc.font('Helvetica-Bold').fontSize(6.5).fillColor(COLOR_MUTED).text('REF. BANCO / RECAUDO', p2X, y + 49, { width: col2W, align: 'center' });
  doc.roundedRect(p2X + 12, y + 59, col2W - 24, 15, 3).fillAndStroke('#ffffff', COLOR_PRIMARY);
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(COLOR_PRIMARY)
     .text(propertyCode || propertyName, p2X + 12, y + 62.5, { width: col2W - 24, align: 'center' });

  // Panel 3: Fechas y Coeficiente
  const p3X = p2X + col2W + 6;
  doc.roundedRect(p3X, y, col3W, metaH, 4).fillAndStroke(COLOR_BG_CARD, COLOR_BORDER);
  doc.rect(p3X, y, col3W, 16).fill(COLOR_PRIMARY);
  doc.font('Helvetica-Bold').fontSize(7).fillColor('#ffffff')
     .text('CONTROL & FECHAS', p3X, y + 4.5, { width: col3W, align: 'center' });

  let p3Y = y + 21;
  doc.font('Helvetica-Bold').fontSize(7).fillColor(COLOR_MUTED).text('Emisión:', p3X + 8, p3Y);
  doc.font('Helvetica-Bold').fontSize(7.5).fillColor(COLOR_TEXT).text(date, p3X + 68, p3Y);
  p3Y += 13.5;

  doc.font('Helvetica-Bold').fontSize(7).fillColor(COLOR_PRIMARY).text('Vence:', p3X + 8, p3Y);
  doc.font('Helvetica-Bold').fontSize(8).fillColor(COLOR_PRIMARY).text(dueDate, p3X + 68, p3Y);
  p3Y += 13.5;

  doc.font('Helvetica-Bold').fontSize(7).fillColor(COLOR_MUTED).text('Área:', p3X + 8, p3Y);
  doc.font('Helvetica-Bold').fontSize(7.5).fillColor(COLOR_TEXT).text(propertyArea ? `${propertyArea} m²` : '—', p3X + 68, p3Y);
  p3Y += 13.5;

  doc.font('Helvetica-Bold').fontSize(7).fillColor(COLOR_MUTED).text('Coeficiente:', p3X + 8, p3Y);
  doc.font('Helvetica-Bold').fontSize(7.5).fillColor(COLOR_TEXT).text(propertyCoef ? `${propertyCoef}` : '—', p3X + 68, p3Y);

  y += metaH + 7;

  // ─── 3. BARRA DE RECAUDO UNIDAD HABITACIONAL & SALDO ANTERIOR ─
  const recH = 21;
  const prevMonthLabel = prevMonthName ? `(${prevMonthName})` : '';
  const halfGap = 8;
  const boxW = (W - halfGap) / 2;

  // Box 1 (Izquierda): Recaudo Mes Anterior de la Unidad
  const b1X = L;
  doc.roundedRect(b1X, y, boxW, recH, 3).fillAndStroke(COLOR_BG_ALT, COLOR_BORDER);
  doc.font('Helvetica-Bold').fontSize(7.2).fillColor(COLOR_TEXT)
     .text(`RECAUDO MES ANTERIOR UNIDAD ${prevMonthLabel}:`.toUpperCase(), b1X + 8, y + 6, { width: boxW - 95 });
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(COLOR_PRIMARY)
     .text(`$ ${cleanFmt(prevMonthUnitRecaudo)}`, b1X + boxW - 88, y + 5.5, { width: 80, align: 'right' });

  // Box 2 (Derecha): Saldo Anterior al Corte
  const b2X = L + boxW + halfGap;
  let prevBal = 0;
  if (d.previousBalance !== undefined && d.previousBalance !== null) {
    prevBal = Number(d.previousBalance) || 0;
  } else if (Number(d.totalAdvanceAvailable) > 0.01) {
    prevBal = -Number(d.totalAdvanceAvailable);
  } else {
    const antSum = conceptsList.reduce((s, c) => s + (Number(c.saldoAnterior) || 0), 0);
    prevBal = antSum;
  }

  let prevBalLabel = '$ 0 (AL DÍA)';
  let prevBalColor = COLOR_PRIMARY;
  if (prevBal < -0.01) {
    prevBalLabel = `-$ ${cleanFmt(Math.abs(prevBal))} (A FAVOR)`;
    prevBalColor = '#047857';
  } else if (prevBal > 0.01) {
    prevBalLabel = `+$ ${cleanFmt(prevBal)} (EN MORA)`;
    prevBalColor = '#b91c1c';
  }

  doc.roundedRect(b2X, y, boxW, recH, 3).fillAndStroke(COLOR_BG_ALT, COLOR_BORDER);
  doc.font('Helvetica-Bold').fontSize(7.2).fillColor(COLOR_TEXT)
     .text('SALDO ANTERIOR AL CORTE:', b2X + 8, y + 6, { width: 130 });
  doc.font('Helvetica-Bold').fontSize(8.2).fillColor(prevBalColor)
     .text(prevBalLabel, b2X + 135, y + 5.5, { width: boxW - 143, align: 'right' });

  y += recH + 8;

  // ─── 4. TABLA DE CONCEPTOS & LIQUIDACIÓN ─────────────────
  const thH = 20;
  const cWidths = [W * 0.46, W * 0.18, W * 0.18, W * 0.18];
  const cX = [
    L,
    L + cWidths[0],
    L + cWidths[0] + cWidths[1],
    L + cWidths[0] + cWidths[1] + cWidths[2]
  ];

  doc.roundedRect(L, y, W, thH, 3).fill(COLOR_PRIMARY);
  doc.font('Helvetica-Bold').fontSize(7.5).fillColor('#ffffff')
     .text('CONCEPTO / DESCRIPCIÓN', cX[0] + 8, y + 6, { width: cWidths[0] - 12, align: 'left' })
     .text('SALDO ANTERIOR', cX[1], y + 6, { width: cWidths[1] - 8, align: 'right' })
     .text('COBROS DEL MES', cX[2], y + 6, { width: cWidths[2] - 8, align: 'right' })
     .text('SALDO TOTAL', cX[3], y + 6, { width: cWidths[3] - 10, align: 'right' });

  y += thH;

  const rowItemH = 17;
  const targetRows = Math.max(conceptsList.length, 5);

  for (let i = 0; i < targetRows; i++) {
    const item = conceptsList[i];
    const isEven = i % 2 === 0;
    const rowBg = isEven ? '#ffffff' : COLOR_BG_CARD;

    doc.rect(L, y, W, rowItemH).fillAndStroke(rowBg, COLOR_BORDER_LIGHT);

    doc.moveTo(cX[1], y).lineTo(cX[1], y + rowItemH).strokeColor(COLOR_BORDER_LIGHT).lineWidth(0.5).stroke();
    doc.moveTo(cX[2], y).lineTo(cX[2], y + rowItemH).strokeColor(COLOR_BORDER_LIGHT).lineWidth(0.5).stroke();
    doc.moveTo(cX[3], y).lineTo(cX[3], y + rowItemH).strokeColor(COLOR_BORDER_LIGHT).lineWidth(0.5).stroke();

    if (item) {
      const isNeg = (item.saldoActual < -0.01) || (item.saldoAnterior < -0.01) || (item.cobrosMes < -0.01) ||
                    String(item.description || '').toUpperCase().includes('ANTICIPO') ||
                    String(item.description || '').toUpperCase().includes('SALDO A FAVOR');
      const textColor = isNeg ? '#047857' : COLOR_TEXT;

      doc.font('Helvetica-Bold').fontSize(7.5).fillColor(textColor)
         .text(item.description, cX[0] + 8, y + 4.5, { width: cWidths[0] - 14, ellipsis: true });

      const formatCol = (val, isTotalCol = false) => {
        const n = Number(val) || 0;
        if (Math.abs(n) < 0.01) return isTotalCol ? '$ 0' : '—';
        if (n < 0) return `-$ ${cleanFmt(Math.abs(n))}`;
        return `$ ${cleanFmt(n)}`;
      };

      const sAnt = formatCol(item.saldoAnterior, false);
      const cMes = formatCol(item.cobrosMes, false);
      const sAct = formatCol(item.saldoActual, true);

      const sAntColor = (item.saldoAnterior < -0.01) ? '#047857' : (item.saldoAnterior > 0.01 ? COLOR_TEXT : COLOR_MUTED);
      const cMesColor = (item.cobrosMes < -0.01) ? '#047857' : COLOR_TEXT;
      const sActColor = (item.saldoActual < -0.01) ? '#047857' : (item.saldoActual > 0.01 ? COLOR_PRIMARY : COLOR_MUTED);

      doc.font((item.saldoAnterior < -0.01) ? 'Helvetica-Bold' : 'Helvetica').fontSize(7.5).fillColor(sAntColor)
         .text(sAnt, cX[1], y + 4.5, { width: cWidths[1] - 8, align: 'right' });
      doc.font((item.cobrosMes < -0.01) ? 'Helvetica-Bold' : 'Helvetica').fontSize(7.5).fillColor(cMesColor)
         .text(cMes, cX[2], y + 4.5, { width: cWidths[2] - 8, align: 'right' });
      doc.font('Helvetica-Bold').fontSize(8).fillColor(sActColor)
         .text(sAct, cX[3], y + 4.5, { width: cWidths[3] - 10, align: 'right' });
    }
    y += rowItemH;
  }

  y += 8;

  // ─── 5. TOTALES Y BLOQUE DE RECAUDO ──────────────────────
  const totalsBoxW = 195;
  const notesBoxW  = W - totalsBoxW - 12;
  const totBoxH    = 60;

  doc.roundedRect(L, y, notesBoxW, 23, 3).fillAndStroke(COLOR_BG_CARD, COLOR_BORDER);
  doc.font('Helvetica-Bold').fontSize(7).fillColor(COLOR_PRIMARY)
     .text(numeroALetras(totalActual), L + 8, y + 6.5, { width: notesBoxW - 16, ellipsis: true });

  const totX = L + W - totalsBoxW;
  doc.roundedRect(totX, y, totalsBoxW, totBoxH, 5)
     .fillAndStroke(COLOR_PRIMARY, COLOR_PRIMARY);

  doc.font('Helvetica-Bold').fontSize(8).fillColor(COLOR_LIGHT)
     .text('TOTAL A PAGAR', totX, y + 9, { width: totalsBoxW, align: 'center', characterSpacing: 1 });

  doc.font('Helvetica-Bold').fontSize(17).fillColor('#ffffff')
     .text(`$ ${cleanFmt(totalActual)}`, totX, y + 25, { width: totalsBoxW, align: 'center' });

  doc.font('Helvetica').fontSize(6.5).fillColor(COLOR_LIGHT)
     .text(`PAGAR ANTES DE: ${dueDate}`, totX, y + 47, { width: totalsBoxW, align: 'center' });

  const notesY = y + 28;
  const notesH = totBoxH - 28;
  doc.roundedRect(L, notesY, notesBoxW, notesH, 3).fillAndStroke('#ffffff', COLOR_BORDER);
  doc.font('Helvetica-Bold').fontSize(6.5).fillColor(COLOR_PRIMARY)
     .text('INSTRUCCIONES DE CONSIGNACIÓN Y PAGO:', L + 8, notesY + 5);
  doc.font('Helvetica').fontSize(6.8).fillColor(COLOR_TEXT)
     .text(notes.toUpperCase(), L + 8, notesY + 14, { width: notesBoxW - 16, lineGap: 1.5 });

  y += totBoxH + 10;

  // ─── 6. FOOTER BLINDADO (GARANTÍA 1 PÁGINA) ──────────────
  const footerLineY = doc.page.height - 24;
  doc.moveTo(L, footerLineY).lineTo(L + W, footerLineY).strokeColor(COLOR_BORDER_LIGHT).lineWidth(0.6).stroke();

  doc.font('Helvetica').fontSize(6.5).fillColor(COLOR_MUTED)
     .text('Documento emitido por GRAVY v2.0 / NIT. 901.442.115-3 — Sistema Integral de Control y Gestión de Propiedad Horizontal.', L, footerLineY + 5, { width: W - 110, align: 'left', lineBreak: false });
  
  const pageLabel = totalPages > 1 ? `Pág. ${pageIndex + 1} de ${totalPages}` : 'Página 1 de 1';
  doc.font('Helvetica-Bold').fontSize(6.5).fillColor(COLOR_MUTED)
     .text(pageLabel, L + W - 100, footerLineY + 5, { width: 100, align: 'right', lineBreak: false });
}

/**
 * Generador de PDF individual de Cuentas de Cobro / Estados de Cuenta para Copropiedades
 */
function generatePhStatementPdf(statementData) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        margins: { top: 22, bottom: 10, left: 28, right: 28 },
        size: 'LETTER',
        bufferPages: true,
        autoFirstPage: true
      });

      const buffers = [];
      doc.on('data', chunk => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      renderPhStatementPage(doc, statementData, 0, 1);

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * Generador de PDF ÚNICO MULTIPÁGINA consolidando todas las facturas de un lote/período
 * Optimizado: Streaming directo (sin bufferPages en RAM) y logo pre-parseado una sola vez.
 */
function generatePhMultiStatementPdf(statementsArray, companyData = {}) {
  return new Promise((resolve, reject) => {
    try {
      const list = Array.isArray(statementsArray) ? statementsArray : [];
      const totalPages = list.length;

      const doc = new PDFDocument({
        margins: { top: 22, bottom: 10, left: 28, right: 28 },
        size: 'LETTER',
        bufferPages: false, // STREAMING DIRECTO: libera cada página de RAM inmediatamente (elimina GC Thrashing)
        autoFirstPage: false
      });

      const buffers = [];
      doc.on('data', chunk => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      // Pre-cargar y pre-parsear el logotipo UNA SOLA VEZ para todo el documento
      let sharedLogo = null;
      const rawLogo = (companyData && companyData.companyLogo) || (list[0] && list[0].companyLogo) || '';
      if (rawLogo) {
        try {
          const base64Data = rawLogo.replace(/^data:image\/\w+;base64,/, '');
          const imgBuf = Buffer.from(base64Data, 'base64');
          sharedLogo = doc.openImage(imgBuf);
        } catch (e) {
          console.warn('[ORCHESTRATOR PH] Advertencia al pre-parsear logo único:', e.message);
        }
      }

      const sharedOptions = {
        sharedLogo,
        companyData: companyData || {}
      };

      if (list.length === 0) {
        doc.addPage({ margins: { top: 22, bottom: 10, left: 28, right: 28 } });
        doc.font('Helvetica').fontSize(12).text('No hay facturas para mostrar en este período.', 50, 100);
      } else {
        for (let i = 0; i < list.length; i++) {
          doc.addPage({ margins: { top: 22, bottom: 10, left: 28, right: 28 } });
          renderPhStatementPage(doc, list[i], i, totalPages, sharedOptions);
        }
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

app.post('/api/ph/generate-pdf', async (req, res) => {
  try {
    const { filename = 'cuenta_cobro', statementData, format } = req.body;
    const pdfBuffer = await generatePhStatementPdf(statementData);
    
    // Si se solicita en formato base64 para descarga en frontend
    if (format === 'base64') {
      const sanitizedFilename = String(filename).replace(/[^a-zA-Z0-9_\-]/g, '_');
      return res.json({
        success: true,
        pdfBase64: pdfBuffer.toString('base64'),
        filename: `${sanitizedFilename}.pdf`
      });
    }

    // Si se solicita explícitamente en formato binario para visualización o descarga
    if (format === 'binary' || req.query.download === '1') {
      res.set({
        'Content-Type': 'application/pdf',
        'Content-Length': pdfBuffer.length,
        'Content-Disposition': `inline; filename="${filename}.pdf"`
      });
      return res.send(pdfBuffer);
    }

    // Por defecto guardar en temp_pdfs y retornar ruta absoluta para consumo seguro en PocketBase
    const tempDir = path.resolve(__dirname, '..', 'temp_pdfs');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const sanitizedFilename = String(filename).replace(/[^a-zA-Z0-9_\-]/g, '_');
    const absolutePdfPath = path.join(tempDir, `${sanitizedFilename}.pdf`);
    fs.writeFileSync(absolutePdfPath, pdfBuffer);

    console.log(`[GRAVY ORCHESTRATOR] PDF de copropiedad guardado en: ${absolutePdfPath}`);
    res.json({
      success: true,
      pdfPath: absolutePdfPath,
      filename: `${sanitizedFilename}.pdf`
    });
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error al generar PDF Copropiedades:', err);
    res.status(500).json({ error: err.message });
  }
});

// ──────────────────────────────────────────────────────────
// ROUTE: Generar PDF Único Unificado (Multipágina) para el lote del período
// ──────────────────────────────────────────────────────────
app.post('/api/ph/generate-bulk-pdf', async (req, res) => {
  try {
    const { filename = 'Facturas_Copropiedad', statements = [], companyData = {}, format = 'base64' } = req.body;
    console.log(`[GRAVY ORCHESTRATOR] Generando PDF unificado con ${statements.length} facturas/páginas (modo streaming de alto rendimiento)...`);

    const pdfBuffer = await generatePhMultiStatementPdf(statements, companyData);
    const sanitizedFilename = String(filename).replace(/[^a-zA-Z0-9_\-]/g, '_');

    if (format === 'base64') {
      return res.json({
        success: true,
        pdfBase64: pdfBuffer.toString('base64'),
        filename: `${sanitizedFilename}.pdf`,
        totalPages: statements.length
      });
    }

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Length': pdfBuffer.length,
      'Content-Disposition': `attachment; filename="${sanitizedFilename}.pdf"`
    });
    return res.send(pdfBuffer);
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error al generar PDF unificado Copropiedades:', err);
    res.status(500).json({ error: err.message });
  }
});





const ORCHESTRATOR_PORT = Number(process.env.GRAVY_ORCHESTRATOR_PORT) || 8088;

function startExistingCompanies() {
  try {
    if (!fs.existsSync(EMPRESAS_DIR)) {
      console.log(`[GRAVY ORCHESTRATOR] Directorio de empresas no encontrado: ${EMPRESAS_DIR}`);
      return;
    }
    
    const bindIp = process.env.GRAVY_BIND_IP || '127.0.0.1';
    const files = fs.readdirSync(EMPRESAS_DIR);
    const pbExe = getPocketBaseExe();
    
    if (!fs.existsSync(pbExe)) {
      console.error(`[GRAVY ORCHESTRATOR] Binario de PocketBase no encontrado en ${pbExe}`);
      return;
    }
    
    for (const file of files) {
      const dirPath = path.join(EMPRESAS_DIR, file);
      if (!fs.statSync(dirPath).isDirectory()) continue;
      
      const match = file.match(/^empresa_(\d+)$/);
      if (!match) continue;
      
      const port = parseInt(match[1], 10);
      const companyPbData = path.join(dirPath, 'pb_data');
      const companyPbHooks = path.join(dirPath, 'pb_hooks');
      
      // Sincronizar hooks genéricos desde la raíz a la empresa
      if (fs.existsSync(PB_HOOKS_DIR) && fs.existsSync(companyPbHooks)) {
        try {
          const hookFiles = fs.readdirSync(PB_HOOKS_DIR);
          for (const hFile of hookFiles) {
            if (hFile === 'setup.pb.js' || hFile === 'zz_seed_user.pb.js') continue;
            const srcPath = path.join(PB_HOOKS_DIR, hFile);
            const destPath = path.join(companyPbHooks, hFile);
            if (fs.statSync(srcPath).isFile()) {
              fs.copyFileSync(srcPath, destPath);
            }
          }
          console.log(`[GRAVY ORCHESTRATOR] Hooks genéricos sincronizados para empresa ${port}.`);
        } catch (syncErr) {
          console.warn(`[GRAVY ORCHESTRATOR] Advertencia al sincronizar hooks para empresa ${port}:`, syncErr.message);
        }
      }

      startCompanyProcess(port);
    }
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error auto-arrancando empresas existentes:', err);
  }
}

function startCompanyProcess(port) {
  const dirPath = path.join(EMPRESAS_DIR, `empresa_${port}`);
  if (!fs.existsSync(dirPath)) return;
  const companyPbData = path.join(dirPath, 'pb_data');
  const companyPbHooks = path.join(dirPath, 'pb_hooks');
  const pbExe = getPocketBaseExe();
  const bindIp = process.env.GRAVY_BIND_IP || '0.0.0.0';

  console.log(`[GRAVY ORCHESTRATOR] Auto-arrancando empresa en puerto ${port} (bind: ${bindIp})...`);
  const pbProcess = spawn(pbExe, [
    'serve',
    `--http=${bindIp}:${port}`,
    `--dir=${companyPbData}`,
    `--hooksDir=${companyPbHooks}`,
    `--publicDir=${PB_PUBLIC_DIR}`,
    `--migrationsDir=${PB_MIGRATIONS_DIR}`
  ], {
    cwd: dirPath,
    detached: true,
    stdio: 'ignore'
  });
  pbProcess.unref();
  activeProcesses[port] = { port, pid: pbProcess.pid, startedAt: Date.now() };
}

// Supervisor continuo para mantener vivas todas las empresas secundarias
async function superviseCompanies() {
  try {
    if (!fs.existsSync(EMPRESAS_DIR)) return;
    const files = fs.readdirSync(EMPRESAS_DIR);
    for (const file of files) {
      const match = file.match(/^empresa_(\d+)$/);
      if (!match) continue;
      const port = parseInt(match[1], 10);

      // Si el proceso se inició hace menos de 25 segundos, dar tiempo de arranque
      const procInfo = activeProcesses[port];
      if (procInfo && procInfo.startedAt && (Date.now() - procInfo.startedAt < 25000)) {
        continue;
      }

      const isAlive = await new Promise((resolve) => {
        const req = http.get(`http://127.0.0.1:${port}/api/health`, (res) => {
          resolve(res.statusCode === 200);
        });
        req.on('error', () => resolve(false));
        req.setTimeout(2500, () => { req.destroy(); resolve(false); });
      });

      if (!isAlive) {
        console.log(`[GRAVY SUPERVISOR] Empresa en puerto ${port} no responde tras período de gracia. Reiniciando...`);
        startCompanyProcess(port);
      }
    }
  } catch (err) {
    console.error('[GRAVY SUPERVISOR] Error en supervisión:', err);
  }
}

// Endpoint bajo demanda para verificar/asegurar que una empresa esté activa
app.get('/api/orchestrate/ensure/:port', async (req, res) => {
  const port = parseInt(req.params.port, 10);
  if (!port) return res.status(400).json({ error: 'Puerto inválido' });
  const isAlive = await new Promise((resolve) => {
    const r = http.get(`http://127.0.0.1:${port}/api/health`, (resp) => resolve(resp.statusCode === 200));
    r.on('error', () => resolve(false));
    r.setTimeout(1500, () => { r.destroy(); resolve(false); });
  });
  if (!isAlive) {
    startCompanyProcess(port);
  }
  res.json({ success: true, port, wasAlive: isAlive });
});

// Endpoint para forzar reinicio limpio y recarga de hooks de una empresa
app.all('/api/orchestrate/restart/:port', async (req, res) => {
  const port = parseInt(req.params.port, 10);
  if (!port) return res.status(400).json({ error: 'Puerto inválido' });

  console.log(`[ORCHESTRATOR] Solicitando reinicio forzado de la empresa en el puerto ${port}...`);

  // 1. Detener el proceso que escucha en ese puerto (Windows / Linux / macOS)
  await killProcessOnPort(port);

  // 2. Sincronizar hooks desde pb_hooks a la empresa
  const dirPath = path.join(EMPRESAS_DIR, `empresa_${port}`);
  const companyPbHooks = path.join(dirPath, 'pb_hooks');
  if (fs.existsSync(PB_HOOKS_DIR) && fs.existsSync(companyPbHooks)) {
    try {
      const hookFiles = fs.readdirSync(PB_HOOKS_DIR);
      for (const hFile of hookFiles) {
        if (hFile === 'setup.pb.js' || hFile === 'zz_seed_user.pb.js') continue;
        const srcPath = path.join(PB_HOOKS_DIR, hFile);
        const destPath = path.join(companyPbHooks, hFile);
        if (fs.statSync(srcPath).isFile()) {
          fs.copyFileSync(srcPath, destPath);
        }
      }
      console.log(`[ORCHESTRATOR] Hooks sincronizados para empresa ${port}.`);
    } catch (e) {
      console.warn(`[ORCHESTRATOR] Error sincronizando hooks:`, e.message);
    }
  }

  // 3. Reiniciar la empresa
  await new Promise(r => setTimeout(r, 1000));
  startCompanyProcess(port);

  res.json({ success: true, message: `Empresa ${port} reiniciada exitosamente.` });
});


// Registrar rutas y programador de respaldos desatendidos

// ── SERVICIO WHATSAPP BOT (OPENWA) Y GENERACIÓN PDF DE ÓRDENES ──────
const whatsappService = require('./whatsapp-service');

app.get('/api/whatsapp/status', async (req, res) => {
  try {
    const status = await whatsappService.getStatus();
    res.json(status);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/whatsapp/qr', async (req, res) => {
  try {
    const qrData = await whatsappService.getQr();
    res.json(qrData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/whatsapp/init', async (req, res) => {
  try {
    const force = !!(req.body && req.body.force);
    const result = await whatsappService.initWhatsApp(force);
    res.json(result);
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error en /api/whatsapp/init:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/whatsapp/logout', async (req, res) => {
  try {
    const result = await whatsappService.logoutWhatsApp();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/whatsapp/send-pdf', async (req, res) => {
  try {
    const { phone, filename = 'documento.pdf', caption = '', pdfBase64 } = req.body;
    if (!phone) {
      return res.status(400).json({ error: 'El número de teléfono es obligatorio.' });
    }
    if (!pdfBase64) {
      return res.status(400).json({ error: 'El archivo PDF (Base64) es obligatorio.' });
    }
    const result = await whatsappService.sendPdfDocument(phone, pdfBase64, filename, caption);
    res.json(result);
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error enviando WhatsApp:', err);
    res.status(500).json({ error: err.message });
  }
});

function generateOrderPdf(order, lines, company = {}) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'LETTER', margin: 40 });
      const buffers = [];
      doc.on('data', b => buffers.push(b));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', err => reject(err));

      const isCotiz = String(order.number || '').startsWith('COT-') || String(order.notes || '').toLowerCase().includes('cotiz') || order.order_type === 'COTIZACION';
      const docTitle = isCotiz ? 'COTIZACIÓN DE VENTA' : 'PEDIDO DE VENTA';

      const compName = company.name || 'GRAVY S.A.S';
      const compNit = company.nit || '1130636393-2';
      const compPhone = company.phone || '';
      const compEmail = company.email || '';
      const compAddress = company.address || '';

      doc.fillColor('#0F172A').fontSize(16).font('Helvetica-Bold').text(compName, 40, 40);
      doc.fillColor('#64748B').fontSize(9).font('Helvetica').text('NIT: ' + compNit);
      if (compAddress) doc.text(compAddress);
      if (compPhone || compEmail) doc.text((compPhone ? 'Tel: ' + compPhone + '  ' : '') + compEmail);

      doc.fillColor('#1E3A8A').fontSize(14).font('Helvetica-Bold').text(docTitle, 360, 40, { align: 'right' });
      doc.fillColor('#DC2626').fontSize(12).font('Helvetica-Bold').text(order.number || 'AUTO', 360, 58, { align: 'right' });
      doc.fillColor('#475569').fontSize(8.5).font('Helvetica')
        .text('Fecha Emisión: ' + (order.date || ''), 360, 74, { align: 'right' })
        .text('Vencimiento: ' + (order.due_date || 'Inmediato'), 360, 86, { align: 'right' })
        .text('Estado: ' + String(order.status || 'PENDIENTE').toUpperCase(), 360, 98, { align: 'right' });

      doc.moveTo(40, 115).lineTo(572, 115).strokeColor('#E2E8F0').lineWidth(1).stroke();

      const client = order.expand && order.expand.customer_id ? order.expand.customer_id : (order.customer || {});
      const clientName = client.name || 'Cliente Ocasional';
      const clientNit = client.doc_number || client.nit || '222222222222';
      const clientPhone = client.phone || '';
      const clientAddr = client.address || '';

      doc.rect(40, 125, 532, 54).fillAndStroke('#F8FAFC', '#E2E8F0');
      doc.fillColor('#1E293B').fontSize(9).font('Helvetica-Bold').text('INFORMACIÓN DEL CLIENTE / ADQUIRENTE', 50, 133);
      doc.fillColor('#334155').fontSize(8.5).font('Helvetica')
        .text('Nombre / Razón Social: ' + clientName, 50, 147)
        .text('NIT / Documento: ' + clientNit, 50, 160)
        .text('Teléfono / WhatsApp: ' + (clientPhone || '—'), 320, 147)
        .text('Dirección: ' + (clientAddr || '—'), 320, 160);

      let currentY = 190;
      doc.rect(40, currentY, 532, 20).fill('#0F172A');
      doc.fillColor('#FFFFFF').fontSize(8).font('Helvetica-Bold')
        .text('DESCRIPCIÓN DEL PRODUCTO / SERVICIO', 48, currentY + 6)
        .text('CANT.', 330, currentY + 6, { width: 45, align: 'right' })
        .text('PRECIO UNIT.', 380, currentY + 6, { width: 65, align: 'right' })
        .text('IVA %', 450, currentY + 6, { width: 35, align: 'right' })
        .text('TOTAL', 490, currentY + 6, { width: 75, align: 'right' });

      currentY += 20;

      const fmt = (v) => '$ ' + Number(v || 0).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
      const fmtN = (v) => Number(v || 0).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

      for (let i = 0; i < lines.length; i++) {
        const l = lines[i];
        const prodName = (l.expand && l.expand.product_id ? l.expand.product_id.name : '') || l.description || 'Ítem';
        const parts = String(prodName).split(' — ');
        const mainName = parts[0] || 'Ítem';
        const comment = l.item_notes || (parts.length > 1 ? parts.slice(1).join(' — ') : '');

        doc.fontSize(8.5).font('Helvetica');
        const mainHeight = doc.heightOfString(mainName, { width: 275 });
        let commentHeight = 0;
        if (comment) {
          doc.fontSize(7.5).font('Helvetica-Oblique');
          commentHeight = doc.heightOfString(comment, { width: 270 }) + 3;
        }
        const rowHeight = Math.max(22, mainHeight + commentHeight + 8);

        if (currentY + rowHeight > 680) {
          doc.addPage();
          currentY = 40;
        }

        if (i % 2 === 1) {
          doc.rect(40, currentY, 532, rowHeight).fill('#F8FAFC');
        }

        doc.fillColor('#1E293B').fontSize(8.5).font('Helvetica-Bold')
          .text(mainName, 48, currentY + 4, { width: 275 });

        if (comment) {
          doc.fillColor('#64748B').fontSize(7.5).font('Helvetica-Oblique')
            .text('Nota: ' + comment, 52, currentY + 4 + mainHeight + 2, { width: 270 });
        }

        doc.fillColor('#334155').fontSize(8.5).font('Helvetica')
          .text(fmtN(l.qty), 330, currentY + 4, { width: 45, align: 'right' })
          .text(fmt(l.unit_price), 380, currentY + 4, { width: 65, align: 'right' })
          .text(Number(l.iva_rate || 0) + '%', 450, currentY + 4, { width: 35, align: 'right' });

        doc.fillColor('#1E3A8A').fontSize(8.5).font('Helvetica-Bold')
          .text(fmt(l.total), 490, currentY + 4, { width: 75, align: 'right' });

        doc.moveTo(40, currentY + rowHeight).lineTo(572, currentY + rowHeight).strokeColor('#F1F5F9').lineWidth(0.5).stroke();
        currentY += rowHeight;
      }

      doc.moveTo(40, currentY).lineTo(572, currentY).strokeColor('#0F172A').lineWidth(1).stroke();
      currentY += 8;

      if (currentY + 100 > 720) {
        doc.addPage();
        currentY = 40;
      }

      const notesY = currentY;
      doc.rect(40, notesY, 320, 65).fillAndStroke('#F8FAFC', '#E2E8F0');
      doc.fillColor('#475569').fontSize(7.5).font('Helvetica-Bold').text('OBSERVACIONES GENERALES:', 48, notesY + 6);
      doc.fillColor('#334155').fontSize(7.5).font('Helvetica').text(order.notes || 'Documento emitido sin observaciones adicionales.', 48, notesY + 18, { width: 304, height: 42 });

      doc.fillColor('#64748B').fontSize(8.5).font('Helvetica')
        .text('Subtotal Base:', 380, currentY, { width: 100, align: 'right' });
      doc.fillColor('#1E293B').font('Helvetica-Bold')
        .text(fmt(order.subtotal || 0), 490, currentY, { width: 75, align: 'right' });

      currentY += 14;
      doc.fillColor('#64748B').font('Helvetica')
        .text('IVA Liquidado:', 380, currentY, { width: 100, align: 'right' });
      doc.fillColor('#1E293B').font('Helvetica-Bold')
        .text(fmt(order.iva_total || 0), 490, currentY, { width: 75, align: 'right' });

      currentY += 16;
      doc.moveTo(380, currentY).lineTo(572, currentY).strokeColor('#CBD5E1').lineWidth(0.5).stroke();
      currentY += 6;

      doc.fillColor('#1E3A8A').fontSize(11).font('Helvetica-Bold')
        .text('TOTAL:', 380, currentY, { width: 100, align: 'right' });
      doc.fillColor('#1E3A8A').fontSize(11).font('Helvetica-Bold')
        .text(fmt(order.total || 0), 490, currentY, { width: 75, align: 'right' });

      doc.fillColor('#94A3B8').fontSize(7).font('Helvetica')
        .text('Este documento constituye una oferta comercial administrativa y no representa una factura de venta ni título valor contable.', 40, 740, { align: 'center', width: 532 })
        .text('Generado automáticamente por GRAVY ERP · ' + new Date().toLocaleString('es-CO'), 40, 750, { align: 'center', width: 532 });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

app.post('/api/orders/generate-pdf', async (req, res) => {
  try {
    const { order, lines, company = {} } = req.body;
    if (!order) return res.status(400).json({ error: 'Datos de orden no proporcionados.' });
    const pdfBuffer = await generateOrderPdf(order, lines || [], company);
    if (req.body.format === 'base64' || req.query.format === 'base64') {
      return res.json({
        success: true,
        pdfBase64: pdfBuffer.toString('base64'),
        filename: (order.number || 'pedido') + '.pdf'
      });
    }
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Length': pdfBuffer.length,
      'Content-Disposition': 'inline; filename="' + (order.number || 'pedido') + '.pdf"'
    });
    res.send(pdfBuffer);
  } catch (err) {
    console.error('[GRAVY ORCHESTRATOR] Error al generar PDF de pedido/cotización:', err);
    res.status(500).json({ error: err.message });
  }
});

backupService.registerRoutes(app);
backupService.setupScheduler(2); // Ejecutar respaldo automático diario a las 2:00 AM

// Registrar rutas de sincronización e ingesta IMAP (RADIAN)
imapService.registerRoutes(app);

// --- GESTIÓN DE MODO SERVIDOR WINDOWS Y CLOUDFLARE TUNNEL ---
const net = require('net');
const CONFIG_DIR = path.join(BASE_DIR, 'config');
const CF_ENV_FILE = path.join(CONFIG_DIR, 'cloudflare.env');
const SERVER_CFG_FILE = path.join(CONFIG_DIR, 'server.json');
const PORTS_ENV_FILE = path.join(CONFIG_DIR, 'ports.env');

function readServerConfigState() {
  const ports = { main: 8090, hub: 8089, orchestrator: ORCHESTRATOR_PORT };
  if (fs.existsSync(PORTS_ENV_FILE)) {
    const lines = fs.readFileSync(PORTS_ENV_FILE, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*(GRAVY_MAIN_PORT|GRAVY_HUB_PORT|GRAVY_ORCHESTRATOR_PORT)\s*=\s*(\d+)/i);
      if (m) {
        if (m[1].toUpperCase() === 'GRAVY_MAIN_PORT') ports.main = Number(m[2]);
        if (m[1].toUpperCase() === 'GRAVY_HUB_PORT') ports.hub = Number(m[2]);
        if (m[1].toUpperCase() === 'GRAVY_ORCHESTRATOR_PORT') ports.orchestrator = Number(m[2]);
      }
    }
  }

  let serverJson = { mode: process.env.GRAVY_SERVER_MODE || 'desktop', autostart: false, updatedAt: null };
  if (fs.existsSync(SERVER_CFG_FILE)) {
    try {
      serverJson = Object.assign(serverJson, JSON.parse(fs.readFileSync(SERVER_CFG_FILE, 'utf8')));
    } catch (_) {}
  }

  let hasToken = false;
  let tokenPreview = '';
  if (fs.existsSync(CF_ENV_FILE)) {
    const raw = fs.readFileSync(CF_ENV_FILE, 'utf8');
    const m = raw.match(/^CLOUDFLARE_TUNNEL_TOKEN=(.+)$/m);
    if (m && m[1] && m[1].trim()) {
      const t = m[1].trim();
      hasToken = true;
      tokenPreview = t.length > 14 ? `${t.slice(0, 8)}...${t.slice(-6)}` : '********';
    }
  }

  return { ports, serverJson, hasToken, tokenPreview };
}

function checkTcpPort(port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let settled = false;
    const done = (ok) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(600);
    socket.once('connect', () => done(true));
    socket.once('timeout', () => done(false));
    socket.once('error', () => done(false));
    socket.connect(port, '127.0.0.1');
  });
}

function getWindowsServicesStatus() {
  if (process.platform !== 'win32') {
    return Promise.resolve({ supported: false, pm2: null, cloudflared: null });
  }
  return new Promise((resolve) => {
    const psCmd = 'Get-Service -Name PM2,cloudflared -ErrorAction SilentlyContinue | Select-Object Name,@{N="Status";E={$_.Status.ToString()}},@{N="StartType";E={$_.StartType.ToString()}} | ConvertTo-Json -Compress';
    exec(`powershell -NoProfile -Command "${psCmd.replace(/"/g, '\\"')}"`, { timeout: 5000 }, (err, stdout) => {
      const result = { supported: true, pm2: { status: 'NotInstalled', startType: 'None' }, cloudflared: { status: 'NotInstalled', startType: 'None' } };
      if (!err && stdout && stdout.trim()) {
        try {
          const parsed = JSON.parse(stdout.trim());
          const list = Array.isArray(parsed) ? parsed : [parsed];
          for (const svc of list) {
            if (!svc || !svc.Name) continue;
            const key = svc.Name.toLowerCase();
            if (key === 'pm2') result.pm2 = { status: svc.Status, startType: svc.StartType };
            if (key === 'cloudflared') result.cloudflared = { status: svc.Status, startType: svc.StartType };
          }
        } catch (_) {}
      }
      resolve(result);
    });
  });
}

app.get('/api/system/server-status', async (req, res) => {
  try {
    const state = readServerConfigState();
    const [mainOk, hubOk, orchOk, services] = await Promise.all([
      checkTcpPort(state.ports.main),
      checkTcpPort(state.ports.hub),
      checkTcpPort(state.ports.orchestrator),
      getWindowsServicesStatus()
    ]);

    const cfBinExists = fs.existsSync(path.join(BASE_DIR, 'bin', 'cloudflared.exe'));
    const subCompaniesCount = Object.keys(activeProcesses).length;

    res.json({
      success: true,
      platform: process.platform,
      serverMode: state.serverJson.mode,
      autostart: Boolean(state.serverJson.autostart) || (services.pm2?.status === 'Running' && services.cloudflared?.status === 'Running'),
      updatedAt: state.serverJson.updatedAt,
      cloudflare: {
        binaryPresent: cfBinExists,
        hasToken: state.hasToken,
        tokenPreview: state.tokenPreview
      },
      ports: {
        main: { port: state.ports.main, listening: mainOk },
        hub: { port: state.ports.hub, listening: hubOk },
        orchestrator: { port: state.ports.orchestrator, listening: orchOk }
      },
      services,
      subCompaniesCount,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/system/server-config', async (req, res) => {
  try {
    const { cloudflareToken, action } = req.body || {};
    if (!fs.existsSync(CONFIG_DIR)) {
      fs.mkdirSync(CONFIG_DIR, { recursive: true });
    }

    if (typeof cloudflareToken === 'string' && cloudflareToken.trim()) {
      const cleanToken = cloudflareToken.trim();
      fs.writeFileSync(CF_ENV_FILE, `# GRAVY Cloudflare Tunnel Configuration\nCLOUDFLARE_TUNNEL_TOKEN=${cleanToken}\n`, 'utf8');
    }

    if (action === 'save-token') {
      return res.json({
        success: true,
        message: 'Tunnel Token guardado en config/cloudflare.env.'
      });
    }

    if (action === 'activate-server-mode' || action === 'deactivate-server-mode') {
      if (process.platform !== 'win32') {
        return res.status(400).json({ success: false, error: 'El registro de servicios nativos solo aplica en Windows Server.' });
      }
      const scriptPath = path.join(BASE_DIR, 'scripts', 'install-server-service.ps1');
      if (!fs.existsSync(scriptPath)) {
        return res.status(404).json({ success: false, error: 'No se encontró scripts/install-server-service.ps1' });
      }
      const args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', `"${scriptPath}"`, '-Silent'];
      if (action === 'deactivate-server-mode') args.push('-Uninstall');

      exec(`powershell ${args.join(' ')}`, { cwd: BASE_DIR, timeout: 60000 }, (err, stdout, stderr) => {
        if (err) {
          const detail = (stderr || stdout || err.message || '').trim();
          const needsAdmin = /Administrador|Administrator|Access is denied|Acceso denegado/i.test(detail);
          return res.status(needsAdmin ? 403 : 500).json({
            success: false,
            requiresAdmin: needsAdmin,
            error: needsAdmin
              ? 'El servicio actual no tiene privilegios de Administrador para registrar servicios de Windows. Ejecuta "activar-modo-servidor.bat" como Administrador en el Windows Server.'
              : `Error configurando servicios: ${detail}`
          });
        }
        return res.json({
          success: true,
          message: action === 'activate-server-mode'
            ? 'Modo Servidor Desatendido activado correctamente (PM2 + Cloudflare Tunnel).'
            : 'Modo Servidor Desatendido desactivado.'
        });
      });
      return;
    }

    return res.json({ success: true, message: 'Configuración procesada.' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Iniciar inquilinos registrados antes de escuchar
startExistingCompanies();

// Iniciar supervisor tras 30 segundos de gracia inicial para permitir arranque completo
setTimeout(() => {
  setInterval(superviseCompanies, 15000);
}, 30000);

app.listen(ORCHESTRATOR_PORT, () => {
  console.log(`GRAVY Orchestrator running on port ${ORCHESTRATOR_PORT}`);
}).on('error', (err) => {
  writeCrashLog('LISTEN_ERROR', err);
});

module.exports = { generateInvoicePdf, generateNominaPdf, generatePhStatementPdf, app };

