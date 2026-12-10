// PM2 process definition for GRAVY Windows Server Headless Mode (Session 0 / No Login).
// Supervises all 3 core engines with auto-restart and rotating logs:
//   - gravy-hub          (PocketBase HUB on port 8089)
//   - gravy-main         (PocketBase Main Company + Frontend on port 8090)
//   - gravy-orchestrator (Node.js DIAN Signer, Backups, Sub-tenants on port 8088)
const fs = require('fs');
const path = require('path');

function loadPortsEnv() {
  const ports = {
    GRAVY_MAIN_PORT: '8090',
    GRAVY_HUB_PORT: '8089',
    GRAVY_ORCHESTRATOR_PORT: '8088'
  };
  const envPath = path.join(__dirname, 'config', 'ports.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*(GRAVY_MAIN_PORT|GRAVY_HUB_PORT|GRAVY_ORCHESTRATOR_PORT)\s*=\s*(\d+)/i);
      if (m) ports[m[1].toUpperCase()] = m[2];
    }
  }
  return ports;
}

const ports = loadPortsEnv();
const pbBin = path.join(__dirname, process.platform === 'win32' ? 'pocketbase.exe' : 'pocketbase');
const portableNode = path.join(__dirname, 'bin', 'node.exe');
const nodeInterpreter = fs.existsSync(portableNode) ? portableNode : 'node';

module.exports = {
  apps: [
    {
      name: 'gravy-hub',
      script: pbBin,
      args: [
        'serve',
        `--http=127.0.0.1:${ports.GRAVY_HUB_PORT}`,
        `--dir=${path.join(__dirname, 'hub', 'pb_data')}`,
        `--hooksDir=${path.join(__dirname, 'hub', 'pb_hooks')}`
      ],
      cwd: __dirname,
      interpreter: 'none',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      windowsHide: true,
      min_uptime: '5s',
      max_restarts: 50,
      restart_delay: 2000,
      out_file: 'logs/pm2/hub-out.log',
      error_file: 'logs/pm2/hub-error.log',
      merge_logs: true,
      time: true
    },
    {
      name: 'gravy-main',
      script: pbBin,
      args: [
        'serve',
        `--http=127.0.0.1:${ports.GRAVY_MAIN_PORT}`,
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
      windowsHide: true,
      min_uptime: '5s',
      max_restarts: 50,
      restart_delay: 2000,
      out_file: 'logs/pm2/main-out.log',
      error_file: 'logs/pm2/main-error.log',
      merge_logs: true,
      time: true
    },
    {
      name: 'gravy-orchestrator',
      script: 'hub/orchestrator.js',
      cwd: __dirname,
      interpreter: nodeInterpreter,
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      windowsHide: true,
      min_uptime: '10s',
      max_restarts: 50,
      restart_delay: 2000,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        GRAVY_SERVER_MODE: 'windows-server',
        GRAVY_MAIN_PORT: ports.GRAVY_MAIN_PORT,
        GRAVY_HUB_PORT: ports.GRAVY_HUB_PORT,
        GRAVY_ORCHESTRATOR_PORT: ports.GRAVY_ORCHESTRATOR_PORT
      },
      out_file: 'logs/pm2/orchestrator-out.log',
      error_file: 'logs/pm2/orchestrator-error.log',
      merge_logs: true,
      time: true
    }
  ]
};
