#!/usr/bin/env bash
# ==============================================================================
# GRAVY v2.0 — Panel Operativo Rápido para VPS Linux (vps-ctl.sh)
# Uso:
#   ./scripts/vps-ctl.sh                 (Abre menú interactivo estilo Windows)
#   ./scripts/vps-ctl.sh status          (Resumen de salud, RAM, CPU, Túnel y Tenants)
#   ./scripts/vps-ctl.sh restart         (Reinicia HUB, Principal y Orquestador sin perder datos)
#   ./scripts/vps-ctl.sh stop            (Detiene todos los servicios GRAVY)
#   ./scripts/vps-ctl.sh logs            (Muestra logs de PM2 en tiempo real)
#   ./scripts/vps-ctl.sh tunnel <TOKEN>  (Registra o actualiza el Cloudflare Tunnel Token)
#   ./scripts/vps-ctl.sh backup          (Ejecuta respaldo caliente inmediato SQLite VACUUM INTO)
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
ROOT_DIR="$( cd "$SCRIPT_DIR/.." >/dev/null 2>&1 && pwd )"
cd "$ROOT_DIR"

SUDO=""
if [[ "$(id -u)" -ne 0 ]] && command -v sudo >/dev/null 2>&1; then
    SUDO="sudo"
fi

cmd_status() {
    echo ""
    echo "══════════════════════════════════════════════════════════════════════"
    echo "  📊 ESTADO DE PRODUCCIÓN — GRAVY v2.0 (Oracle Cloud Ubuntu)"
    echo "══════════════════════════════════════════════════════════════════════"
    echo "  🕒 Hora Servidor (DIAN) : $(date '+%Y-%m-%d %H:%M:%S %Z (%z)')"
    echo "  ⏱️  Tiempo Encendido     : $(uptime -p 2>/dev/null || uptime)"
    echo "  💾 Memoria RAM / Swap   :"
    free -h | sed 's/^/     /'
    echo "  💿 Disco NVMe           :"
    df -h "$ROOT_DIR" | sed 's/^/     /'
    echo ""
    echo "  ☁️  Cloudflare Tunnel    : $(systemctl is-active cloudflared 2>/dev/null || echo 'no instalado/inactivo')"
    echo ""
    echo "  ⚙️  Procesos Núcleo PM2  :"
    pm2 status || true
    echo ""
    echo "  🏢 Instancias PocketBase Activas (Puertos 8089-8150):"
    if command -v lsof >/dev/null 2>&1; then
        lsof -nP -iTCP:8088-8150 -sTCP:LISTEN 2>/dev/null | awk 'NR==1 || /pocketbase|node/' | sed 's/^/     /' || echo "     Ninguna detectada"
    fi
    echo "══════════════════════════════════════════════════════════════════════"
    echo ""
}

cmd_restart() {
    echo "🔄 Reiniciando servicios núcleo de GRAVY bajo PM2..."
    pm2 startOrReload "$ROOT_DIR/ecosystem.config.js" --update-env
    pm2 save
    echo "✅ Servicios reiniciados correctamente (el Orquestador levantará 'empresas/*' en segundos)."
}

cmd_stop() {
    "$ROOT_DIR/stop.sh"
}

cmd_logs() {
    echo "📜 Mostrando logs en vivo (Presiona Ctrl+C para salir sin apagar el servidor)..."
    pm2 logs --lines 60
}

cmd_tunnel() {
    local token="${1:-}"
    if [[ -z "$token" ]]; then
        read -r -p "🔑 Pega aquí el Cloudflare Tunnel Token: " token
    fi
    if [[ -z "$token" ]]; then
        echo "❌ Token vacío. Operación cancelada."
        exit 1
    fi
    mkdir -p "$ROOT_DIR/config"
    echo "CLOUDFLARE_TUNNEL_TOKEN=${token}" > "$ROOT_DIR/config/cloudflare.env"
    chmod 600 "$ROOT_DIR/config/cloudflare.env"

    if systemctl list-unit-files | grep -q '^cloudflared\.service'; then
        $SUDO cloudflared service uninstall >/dev/null 2>&1 || true
    fi
    $SUDO cloudflared service install "$token"
    $SUDO systemctl enable --now cloudflared
    echo "✅ Túnel Cloudflare Zero Trust instalado y activo."
}

cmd_backup() {
    echo "💾 Solicitando respaldo caliente inmediato (VACUUM INTO) al Orquestador (:8088)..."
    if curl -fsS -X POST "http://127.0.0.1:8088/api/orchestrate/backup" -H "Content-Type: application/json" -d '{"skipCooldown":true}'; then
        echo ""
        echo "✅ Proceso de respaldo completado (revisa carpeta 'respaldos/' o sincronización Drive)."
    else
        echo "⚠️  No se pudo contactar a /api/orchestrate/backup en :8088. Verifica './scripts/vps-ctl.sh status'."
    fi
}

ACTION="${1:-menu}"

case "$ACTION" in
    status)  cmd_status ;;
    restart) cmd_restart ;;
    stop)    cmd_stop ;;
    logs)    cmd_logs ;;
    tunnel)  cmd_tunnel "${2:-}" ;;
    backup)  cmd_backup ;;
    menu|*)
        echo ""
        echo "╔══════════════════════════════════════════════════════╗"
        echo "║     GRAVY v2.0 — Panel de Control VPS Linux          ║"
        echo "╠══════════════════════════════════════════════════════╣"
        echo "║  [1] Ver estado general (RAM, Disco, Túnel y PM2)    ║"
        echo "║  [2] Reiniciar/Recargar servicios GRAVY              ║"
        echo "║  [3] Ver logs en tiempo real (Ctrl+C para salir)     ║"
        echo "║  [4] Configurar / Cambiar Token Cloudflare Tunnel    ║"
        echo "║  [5] Ejecutar respaldo caliente inmediato            ║"
        echo "║  [6] Detener todos los servicios GRAVY               ║"
        echo "║  [0] Salir                                           ║"
        echo "╚══════════════════════════════════════════════════════╝"
        read -r -p "Seleccione una opción [0-6]: " opt
        case "$opt" in
            1) cmd_status ;;
            2) cmd_restart ;;
            3) cmd_logs ;;
            4) cmd_tunnel "" ;;
            5) cmd_backup ;;
            6) cmd_stop ;;
            *) exit 0 ;;
        esac
        ;;
esac
