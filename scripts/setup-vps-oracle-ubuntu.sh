#!/usr/bin/env bash
# ==============================================================================
# GRAVY v2.0 — Aprovisionamiento Automatizado para Oracle Cloud (Ubuntu LTS)
# Compatible con: Ampere A1 ARM64 (Always-Free 4 OCPU / 24 GB RAM) y AMD/Intel x64
#
# Qué configura este script:
#   1. Zona horaria oficial Colombia (America/Bogota UTC-5) + NTP (Obligatorio DIAN)
#   2. Memoria Swap de respaldo en NVMe + límites altos de archivos para SQLite WAL
#   3. Dependencias nativas, Node.js 20 LTS y Chromium Headless (WhatsApp Bot)
#   4. Binario nativo de PocketBase (linux_arm64 / linux_amd64) y módulos NPM
#   5. Endurecimiento de permisos (chmod 700/600) sobre bases de datos y certificados .p12
#   6. PM2 + pm2-logrotate + servicio systemd de auto-arranque tras reinicios del VPS
#   7. Agente oficial Cloudflare Zero Trust Tunnel (cloudflared) como servicio del sistema
#
# Uso:
#   chmod +x scripts/setup-vps-oracle-ubuntu.sh
#   ./scripts/setup-vps-oracle-ubuntu.sh [--tunnel-token TU_TOKEN_CLOUDFLARE] [--swap-gb 2] [--skip-chromium]
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
ROOT_DIR="$( cd "$SCRIPT_DIR/.." >/dev/null 2>&1 && pwd )"
cd "$ROOT_DIR"

TUNNEL_TOKEN=""
SWAP_GB=2
SKIP_CHROMIUM=false
PB_VERSION="0.22.20"

while [[ $# -gt 0 ]]; do
    case "$1" in
        --tunnel-token)
            TUNNEL_TOKEN="${2:-}"
            shift 2
            ;;
        --swap-gb)
            SWAP_GB="${2:-2}"
            shift 2
            ;;
        --skip-chromium)
            SKIP_CHROMIUM=true
            shift
            ;;
        *)
            echo "⚠️  Parámetro desconocido ignorado: $1"
            shift
            ;;
    esac
done

SUDO=""
if [[ "$(id -u)" -ne 0 ]]; then
    if command -v sudo >/dev/null 2>&1; then
        SUDO="sudo"
    else
        echo "❌ [ERROR] Este script requiere permisos sudo o ejecutarse como root."
        exit 1
    fi
fi

APP_USER="${SUDO_USER:-$(whoami)}"
APP_HOME="$(eval echo "~$APP_USER")"

echo ""
echo "╔══════════════════════════════════════════════════════════════════════╗"
echo "║   GRAVY v2.0 — Instalador de Producción Oracle Cloud (Ubuntu LTS)   ║"
echo "╚══════════════════════════════════════════════════════════════════════╝"
echo "  📂 Ruta del proyecto : $ROOT_DIR"
echo "  👤 Usuario operativo : $APP_USER"
echo ""

# ------------------------------------------------------------------------------
# [1/9] Detectar arquitectura de CPU y sanear saltos de línea CRLF -> LF
# ------------------------------------------------------------------------------
UNAME_M="$(uname -m)"
case "$UNAME_M" in
    aarch64|arm64)
        PB_ARCH="linux_arm64"
        CF_ARCH="arm64"
        echo "🚀 [1/9] Arquitectura detectada: ARM64 ($UNAME_M — Ideal Oracle Ampere A1)"
        ;;
    x86_64|amd64)
        PB_ARCH="linux_amd64"
        CF_ARCH="amd64"
        echo "🚀 [1/9] Arquitectura detectada: x86_64 ($UNAME_M)"
        ;;
    *)
        echo "❌ [ERROR] Arquitectura no soportada: $UNAME_M"
        exit 1
        ;;
esac

# Sanear posibles retornos de carro de Windows (\r) en scripts shell del proyecto
find "$ROOT_DIR" -maxdepth 2 -name "*.sh" -type f -exec sed -i 's/\r$//' {} + 2>/dev/null || true
chmod +x "$ROOT_DIR"/*.sh "$ROOT_DIR"/scripts/*.sh 2>/dev/null || true

# ------------------------------------------------------------------------------
# [2/9] Zona Horaria Fiscal Colombia (America/Bogota) y Sincronización NTP
# ------------------------------------------------------------------------------
echo "🕒 [2/9] Configurando hora oficial Colombia (America/Bogota) para facturación DIAN..."
$SUDO timedatectl set-timezone America/Bogota
$SUDO timedatectl set-ntp true || true
echo "   ✅ Fecha/Hora actual del servidor: $(date '+%Y-%m-%d %H:%M:%S %Z (%z)')"

# ------------------------------------------------------------------------------
# [3/9] Memoria Swap en NVMe y Tuning de Descriptores para 20+ Empresas SQLite WAL
# ------------------------------------------------------------------------------
echo "⚙️  [3/9] Optimizando memoria Swap y límites de archivos para multi-empresa SQLite WAL..."
CURRENT_SWAP_MB=$(free -m | awk '/^Swap:/ {print $2}')
if [[ "${CURRENT_SWAP_MB:-0}" -lt 1024 ]] && [[ "$SWAP_GB" -gt 0 ]]; then
    if [[ ! -f /swapfile ]]; then
        echo "   ➕ Creando archivo Swap de ${SWAP_GB}G en NVMe (/swapfile)..."
        $SUDO fallocate -l "${SWAP_GB}G" /swapfile || $SUDO dd if=/dev/zero of=/swapfile bs=1M count=$((SWAP_GB * 1024)) status=none
        $SUDO chmod 600 /swapfile
        $SUDO mkswap /swapfile >/dev/null
        $SUDO swapon /swapfile
        if ! grep -q '/swapfile' /etc/fstab; then
            echo '/swapfile none swap sw 0 0' | $SUDO tee -a /etc/fstab >/dev/null
        fi
    fi
else
    echo "   ✅ Swap existente detectada (${CURRENT_SWAP_MB} MB)."
fi

# Ajustar swappiness bajo (usar RAM física primero) y máximo de archivos abiertos
$SUDO tee /etc/sysctl.d/99-gravy.conf >/dev/null <<'EOF'
vm.swappiness=10
fs.file-max=2097152
EOF
$SUDO sysctl --system >/dev/null 2>&1 || true

$SUDO tee /etc/security/limits.d/99-gravy.conf >/dev/null <<'EOF'
* soft nofile 65535
* hard nofile 65535
root soft nofile 65535
root hard nofile 65535
EOF

# ------------------------------------------------------------------------------
# [4/9] Paquetes del Sistema y Navegador Chromium Headless (WhatsApp Bot)
# ------------------------------------------------------------------------------
echo "📦 [4/9] Instalando paquetes base de compilación y utilidades de red..."
export DEBIAN_FRONTEND=noninteractive
$SUDO apt-get update -qq
$SUDO apt-get install -y -qq \
    build-essential python3 curl wget unzip zip ca-certificates gnupg \
    psmisc lsof sqlite3 jq fonts-liberation libnss3 libatk-bridge2.0-0 \
    libdrm2 libxkbcommon0 libgbm1 libxdamage1 libxrandr2 libxshmfence1

# En Ubuntu 24.04 libasound2 pasó a llamarse libasound2t64
$SUDO apt-get install -y -qq libasound2t64 2>/dev/null || $SUDO apt-get install -y -qq libasound2 2>/dev/null || true

if [[ "$SKIP_CHROMIUM" = false ]]; then
    echo "🌐 Verificando Chromium para el microservicio de WhatsApp..."
    if ! command -v chromium-browser >/dev/null 2>&1 && ! command -v chromium >/dev/null 2>&1 && ! command -v google-chrome >/dev/null 2>&1; then
        $SUDO apt-get install -y -qq chromium-browser 2>/dev/null || $SUDO apt-get install -y -qq chromium 2>/dev/null || true
    fi
    if command -v chromium-browser >/dev/null 2>&1 || command -v chromium >/dev/null 2>&1 || [[ -x /snap/bin/chromium ]]; then
        echo "   ✅ Navegador Chromium disponible para whatsapp-service.js."
    else
        echo "   ⚠️  No se pudo instalar Chromium por APT/Snap automáticamente. WhatsApp Web requerirá instalar Chromium manualmente."
    fi
fi

# ------------------------------------------------------------------------------
# [5/9] Instalar o Verificar Node.js 20 LTS
# ------------------------------------------------------------------------------
echo "🟢 [5/9] Verificando runtime Node.js LTS..."
NEED_NODE=true
if command -v node >/dev/null 2>&1; then
    NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo "0")
    if [[ "$NODE_MAJOR" -ge 18 ]]; then
        NEED_NODE=false
        echo "   ✅ Node.js detectado: $(node -v)"
    fi
fi

if [[ "$NEED_NODE" = true ]]; then
    echo "   ⬇️  Instalando Node.js 20 LTS oficial (NodeSource)..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | $SUDO -E bash -
    $SUDO apt-get install -y -qq nodejs
    echo "   ✅ Node.js instalado: $(node -v)"
fi

# ------------------------------------------------------------------------------
# [6/9] Binario PocketBase Nativo (ARM64/x64) y Dependencias NPM
# ------------------------------------------------------------------------------
echo "🗄️  [6/9] Preparando binario PocketBase v${PB_VERSION} (${PB_ARCH}) y paquetes NPM..."
if [[ ! -f "$ROOT_DIR/pocketbase" ]]; then
    PB_URL="https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_${PB_ARCH}.zip"
    curl -fsSL -o "$ROOT_DIR/temp_pb.zip" "$PB_URL"
    unzip -o -q "$ROOT_DIR/temp_pb.zip" "pocketbase" -d "$ROOT_DIR"
    rm -f "$ROOT_DIR/temp_pb.zip"
fi
chmod +x "$ROOT_DIR/pocketbase"
echo "   ✅ PocketBase listo: $("$ROOT_DIR/pocketbase" --version)"

# En ARM64, sqlite3 requiere compilar o descargar binding para linux-arm64.
# Si node_modules venía copiado de Windows, reconstruimos/instalamos limpio para Linux.
echo "   📚 Instalando/verificando módulos NPM en raíz y hub (sin descargar Chrome duplicado)..."
if [[ -f "$ROOT_DIR/package.json" ]]; then
    npm install --omit=dev --no-audit --no-fund
    npm rebuild sqlite3 >/dev/null 2>&1 || true
fi

if [[ -d "$ROOT_DIR/hub" ]]; then
    (
        cd "$ROOT_DIR/hub"
        PUPPETEER_SKIP_DOWNLOAD=true npm install --omit=dev --no-audit --no-fund
    )
fi

# ------------------------------------------------------------------------------
# [7/9] Endurecimiento de Permisos (Datos Contables, Certificados DIAN y Backups)
# ------------------------------------------------------------------------------
echo "🔒 [7/9] Aplicando blindaje de permisos sobre bases de datos, respaldos y secretos..."
mkdir -p "$ROOT_DIR/pb_data" "$ROOT_DIR/hub/pb_data" "$ROOT_DIR/empresas" "$ROOT_DIR/respaldos" "$ROOT_DIR/logs/pm2" "$ROOT_DIR/logs/dian" "$ROOT_DIR/config"

chown -R "$APP_USER:$APP_USER" "$ROOT_DIR" 2>/dev/null || $SUDO chown -R "$APP_USER:$APP_USER" "$ROOT_DIR"
chmod 700 "$ROOT_DIR/pb_data" "$ROOT_DIR/hub/pb_data" "$ROOT_DIR/respaldos" "$ROOT_DIR/config" 2>/dev/null || true

if [[ -d "$ROOT_DIR/empresas" ]]; then
    find "$ROOT_DIR/empresas" -maxdepth 2 -name "pb_data" -type d -exec chmod 700 {} + 2>/dev/null || true
fi
if [[ -f "$ROOT_DIR/hub/drive-backup-config.json" ]]; then
    chmod 600 "$ROOT_DIR/hub/drive-backup-config.json" 2>/dev/null || true
fi
if [[ -f "$ROOT_DIR/config/cloudflare.env" ]]; then
    chmod 600 "$ROOT_DIR/config/cloudflare.env" 2>/dev/null || true
fi

# ------------------------------------------------------------------------------
# [8/9] PM2 + Rotación Automática de Logs + Servicio systemd de Auto-Arranque
# ------------------------------------------------------------------------------
echo "🛡️  [8/9] Configurando supervisor PM2, rotación de logs y arranque automático systemd..."
if ! command -v pm2 >/dev/null 2>&1; then
    $SUDO npm install -g pm2 --no-audit --no-fund
fi

run_as_app_user() {
    if [[ "$(whoami)" = "$APP_USER" ]]; then
        bash -c "$1"
    else
        $SUDO -u "$APP_USER" -H bash -c "$1"
    fi
}

run_as_app_user "pm2 install pm2-logrotate >/dev/null 2>&1 || true"
run_as_app_user "pm2 set pm2-logrotate:max_size 20M >/dev/null 2>&1 || true"
run_as_app_user "pm2 set pm2-logrotate:retain 7 >/dev/null 2>&1 || true"
run_as_app_user "pm2 set pm2-logrotate:compress true >/dev/null 2>&1 || true"

run_as_app_user "cd '$ROOT_DIR' && pm2 startOrReload ecosystem.config.js --update-env && pm2 save"

# Registrar PM2 en systemd para sobrevivir reinicios de la máquina virtual en Oracle Cloud
$SUDO env PATH="$PATH:/usr/bin:/usr/local/bin" pm2 startup systemd -u "$APP_USER" --hp "$APP_HOME" >/dev/null 2>&1 || true
run_as_app_user "pm2 save"

# ------------------------------------------------------------------------------
# [9/9] Cloudflare Zero Trust Tunnel (cloudflared) + Prueba de Salud Local
# ------------------------------------------------------------------------------
echo "☁️  [9/9] Verificando conector Cloudflare Tunnel (cloudflared)..."
if ! command -v cloudflared >/dev/null 2>&1; then
    CF_DEB_URL="https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-${CF_ARCH}.deb"
    curl -fsSL -o /tmp/cloudflared.deb "$CF_DEB_URL"
    $SUDO dpkg -i /tmp/cloudflared.deb || $SUDO apt-get install -f -y -qq
    rm -f /tmp/cloudflared.deb
fi
echo "   ✅ $(cloudflared --version)"

# Leer token desde --tunnel-token o desde config/cloudflare.env si existe
if [[ -z "$TUNNEL_TOKEN" ]] && [[ -f "$ROOT_DIR/config/cloudflare.env" ]]; then
    TUNNEL_TOKEN=$(grep -E '^CLOUDFLARE_TUNNEL_TOKEN=' "$ROOT_DIR/config/cloudflare.env" | cut -d'=' -f2- | tr -d '[:space:]' || true)
fi

if [[ -n "$TUNNEL_TOKEN" ]]; then
    echo "CLOUDFLARE_TUNNEL_TOKEN=${TUNNEL_TOKEN}" > "$ROOT_DIR/config/cloudflare.env"
    chown "$APP_USER:$APP_USER" "$ROOT_DIR/config/cloudflare.env" 2>/dev/null || true
    chmod 600 "$ROOT_DIR/config/cloudflare.env"

    if systemctl is-active --quiet cloudflared 2>/dev/null; then
        echo "   ℹ️  Servicio cloudflared ya activo en systemd."
    else
        echo "   🔗 Instalando y arrancando túnel Cloudflare Zero Trust como servicio Linux..."
        $SUDO cloudflared service install "$TUNNEL_TOKEN" || true
        $SUDO systemctl enable --now cloudflared || true
    fi
else
    echo "   ℹ️  Aún no se proporcionó Tunnel Token. Podrás conectarlo luego ejecutando:"
    echo "      ./scripts/vps-ctl.sh tunnel <TU_TOKEN_CLOUDFLARE>"
fi

echo ""
echo "⏳ Esperando 4 segundos para validar salud de los servicios en loopback (127.0.0.1)..."
sleep 4

check_url() {
    local label="$1"
    local url="$2"
    if curl -fsS --max-time 5 "$url" >/dev/null 2>&1; then
        echo "   🟢 $label responde OK ($url)"
    else
        echo "   🟡 $label aún iniciando o pendiente de revisión ($url)"
    fi
}

check_url "GRAVY HUB         (:8089)" "http://127.0.0.1:8089/api/health"
check_url "Empresa Principal (:8090)" "http://127.0.0.1:8090/api/health"

if lsof -iTCP:8088 -sTCP:LISTEN >/dev/null 2>&1; then
    echo "   🟢 Orquestador Node  (:8088) escuchando en loopback"
else
    echo "   🟡 Orquestador Node  (:8088) iniciando (revisa 'pm2 logs gravy-orchestrator')"
fi

echo ""
echo "╔══════════════════════════════════════════════════════════════════════╗"
echo "║   🎉 ¡SERVIDOR ORACLE CLOUD LISTO Y ASEGURADO PARA GRAVY v2.0!       ║"
echo "╚══════════════════════════════════════════════════════════════════════╝"
echo "  Panel rápido de administración:"
echo "    ./scripts/vps-ctl.sh status      # Ver estado RAM, disco, PM2 y empresas"
echo "    ./scripts/vps-ctl.sh logs        # Ver logs en vivo"
echo "    ./scripts/vps-ctl.sh tunnel TOK  # Conectar o cambiar token de Cloudflare"
echo "    ./scripts/vps-ctl.sh backup      # Disparar respaldo caliente inmediato"
echo ""
