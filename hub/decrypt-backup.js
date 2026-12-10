/**
 * GRAVY v2.0 — decrypt-backup.js
 * Utilidad CLI para descifrar respaldos .zip.enc descargados de Google Drive.
 * Uso: node decrypt-backup.js <archivo.zip.enc> <clave_secreta> [archivo_salida.zip]
 */

const fs = require('fs');
const crypto = require('crypto');

const [, , inputPath, secretKey, explicitOut] = process.argv;

if (!inputPath || !secretKey) {
  console.error('Uso: node decrypt-backup.js <archivo.zip.enc> <clave_secreta> [salida.zip]');
  process.exit(1);
}

const outputPath = explicitOut || inputPath.replace(/\.enc$/i, '');
const buf = fs.readFileSync(inputPath);
const magic = buf.subarray(0, 9).toString('utf8');

if (magic !== 'GRAVYENC1') {
  console.error('Formato de archivo inválido (no corresponde a un respaldo cifrado GRAVYENC1).');
  process.exit(1);
}

const salt = buf.subarray(9, 25);
const iv = buf.subarray(25, 37);
const authTag = buf.subarray(buf.length - 16);
const ciphertext = buf.subarray(37, buf.length - 16);

const key = crypto.scryptSync(String(secretKey), salt, 32);
const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
decipher.setAuthTag(authTag);

const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
fs.writeFileSync(outputPath, decrypted);
console.log(`Respaldo descifrado correctamente en: ${outputPath}`);
