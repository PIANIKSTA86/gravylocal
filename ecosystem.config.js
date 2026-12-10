// PM2 process definition for GRAVY v2.0 (Windows & Linux/macOS ARM64/x64).
//
// - En Windows (modo por defecto con start.bat): supervisa 'gravy-orchestrator' (:8088)
//   para no colisionar con las consolas de HUB (:8089) y Principal (:8090) abiertas por start.bat.
//   (Si se define GRAVY_PM2_ALL=1 en Windows Server desatendido, supervisa los 3 servicios).
// - En Linux / Oracle Cloud VPS / macOS: supervisa automáticamente los 3 servicios núcleo:
//     1) gravy-hub          (:8089) -> SSO y licencias centrales
//     2) gravy-main         (:8090) -> Empresa principal + pb_public
//     3) gravy-orchestrator (:8088) -> Firma DIAN, PDFs, WhatsApp, Backups y auto-arranque de 'empresas/*'
const path = require('path');

const isWin = process.platform === 'win32';
const manageAllInPm2 = !isWin || process.env.GRAVY_PM2_ALL === '1';

const bindIp = process.env.GRAVY_BIND_IP || '127.0.0.1';
const hubPort = process.env.GRAVY_HUB_PORT || '8089';
const mainPort = process.env.GRAVY_MAIN_PORT || '8090';
const orchPort = process.env.GRAVY_ORCHESTRATOR_PORT || '8088';

const pbBinary = process.env.POCKETBASE_BIN || path.join(__dirname, isWin ? 'pocketbase.exe' : 'pocketbase');

const apps = [];

if (manageAllInPm2) {
  apps.push(
    {
      name: 'gravy-hub',
      script: pbBinary,
      args: [
        'serve',
        `--http=${bindIp}:${hubPort}`,
        `--dir=${path.join(__dirname, 'hub', 'pb_data')}`,
        `--hooksDir=${path.join(__dirname, 'hub', 'pb_hooks')}`
      ],
      cwd: __dirname,
      interpreter: 'none',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      min_uptime: '10s',
      max_restarts: 50,
      restart_delay: 2000,
      watch: false,
      env: {
        TZ: 'America/Bogota'
      },
      out_file: 'logs/pm2/hub-out.log',
      error_file: 'logs/pm2/hub-error.log',
      merge_logs: true,
      time: true
    },
    {
      name: 'gravy-main',
      script: pbBinary,
      args: [
        'serve',
        `--http=${bindIp}:${mainPort}`,
        `--dir=${path.join(__dirname, 'pb_data')}`,
        `--publicDir=${path.join(__dirname, 'pb_public')}`,
        `--hooksDir=${path.join(__dirname, 'pb_hooks')}`,
        `--migrationsDir=${path.join(__dirname, 'pb_migrations')}`
      ],
      cwd: __dirname,
      interpreter: 'none',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      min_uptime: '10s',
      max_restarts: 50,
      restart_delay: 2000,
      watch: false,
      env: {
        TZ: 'America/Bogota'
      },
      out_file: 'logs/pm2/main-out.log',
      error_file: 'logs/pm2/main-error.log',
      merge_logs: true,
      time: true
    }
  );
}

apps.push({
  name: 'gravy-orchestrator',
  script: 'hub/orchestrator.js',
  cwd: __dirname,
  exec_mode: 'fork',
  instances: 1,
  autorestart: true,
  // Backoff between restarts so a fast crash-loop doesn't hammer the CPU.
  min_uptime: '10s',
  max_restarts: 50,
  restart_delay: 2000,
  watch: false,
  max_memory_restart: '768M',
  env: {
    NODE_ENV: 'production',
    TZ: 'America/Bogota',
    GRAVY_BIND_IP: bindIp,
    GRAVY_HUB_PORT: hubPort,
    GRAVY_MAIN_PORT: mainPort,
    GRAVY_ORCHESTRATOR_PORT: orchPort
  },
  out_file: 'logs/pm2/orchestrator-out.log',
  error_file: 'logs/pm2/orchestrator-error.log',
  merge_logs: true,
  time: true
});

module.exports = { apps };
