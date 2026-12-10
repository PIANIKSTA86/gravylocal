# ☁️ Guía Oficial de Despliegue: GRAVY v2.0 en Oracle Cloud (PAYG Always-Free ARM64) + Cloudflare Edge

Esta guía detalla cómo publicar **GRAVY v2.0** en producción para **5 a 20+ empresas simultáneas** manteniendo **un único código fuente** compatible con instalaciones Locales (Windows/macOS) y Apps Móviles complementarias, con un costo de cómputo de **\$0.00 USD/mes** usando el tramo permanente *Always-Free* de Oracle Cloud Infrastructure (OCI).

---

## 📌 Arquitectura Unificada en Oracle Cloud

* **Cómputo:** Instancia `VM.Standard.A1.Flex` (Procesador **Ampere Altra ARM64**: **4 OCPUs** y **24 GB de RAM** con **Ubuntu 24.04 LTS**).
* **Almacenamiento:** Boot Volume NVMe de **100 GB a 200 GB** (dentro del cupo gratuito de 200 GB totales de OCI).
* **Exposición Segura (Zero Trust):** **Cero puertos HTTP abiertos en el firewall de Oracle**. Todo el tráfico entra cifrado por `cloudflared` hacia `127.0.0.1` (`:8089` HUB, `:8090` Principal, `:8091+` Empresas adicionales).
* **Aceleración Estática (Reemplazo de Cloudflare Pages):** Cloudflare Edge cachea `/assets/*` de `pb_public` en sus nodos de Colombia (~15 ms) sin separar el repositorio ni sufrir doble validación CORS.

---

## 🛠️ PASO 1: Registro en Oracle Cloud y Activación de Pay-As-You-Go (PAYG) con Alerta \$1 USD

1. Crea tu cuenta en `https://www.oracle.com/cloud/free/` eligiendo como **Home Region**:
   * **Colombia Central (Bogotá - `sa-bogota-1`)** para latencia ultrabaja (<10 ms), o
   * **US East (Ashburn - `us-ashburn-1`)** si deseas máxima disponibilidad de hardware.
   *(Nota: La Home Region no se puede cambiar después y es donde aplica el cupo Always-Free).*
2. Una vez dentro de la consola OCI, ve a **Billing & Cost Management $\rightarrow$ Upgrade and Manage Payment** y pasa la cuenta a **Pay As You Go (PAYG)**.
   * *¿Por qué hacer esto?* En cuentas gratuitas puras suele agotarse el cupo ARM o reclamarse instancias inactivas. En **PAYG**, sigues teniendo **4 OCPUs + 24 GB RAM + 200 GB disco a \$0.00 USD/mes**, pero con prioridad empresarial y sin apagados sorpresivos.
3. **Seguro Financiero Obligatorio (Budget Alert):**
   * Ve a **Billing & Cost Management $\rightarrow$ Budgets $\rightarrow$ Create Budget**.
   * Define un presupuesto mensual de **\$5 USD** con alerta por correo al llegar al **20% (\$1 USD)**. Así tienes certeza absoluta de no superar el cupo gratuito.

---

## 🖥️ PASO 2: Crear la Máquina Virtual Ubuntu ARM64

1. En OCI ve a **Compute $\rightarrow$ Instances $\rightarrow$ Create Instance**:
   * **Name:** `gravy-prod-vps`
   * **Image:** `Canonical Ubuntu 24.04` (asegúrate de elegir arquitectura **aarch64 / ARM** al cambiar el Shape).
   * **Shape:** Haz clic en *Change Shape* $\rightarrow$ *Ampere (ARM-based)* $\rightarrow$ marca **`VM.Standard.A1.Flex`**:
     * **OCPUs:** `4` *(o `2` si deseas reservar las otras `2` para un servidor de pruebas aparte).*
     * **Memory (GB):** `24` *(o `12` si dividiste en dos máquinas).*
   * **Networking:** Deja que cree una VCN nueva con IPv4 pública (solo la usarás para entrar por SSH puerto `22`; **no** abras puertos `80`, `443` ni `8090` en las *Security Lists*).
   * **SSH Keys:** Descarga y guarda en lugar seguro tu llave privada `.key` (`ssh-key-gravy.key`).
   * **Boot Volume:** Marca *Specify a custom boot volume size* y pon **`150` GB** (quedan 50 GB libres del límite gratuito de 200 GB).
2. Haz clic en **Create** y copia la **Public IP** asignada cuando pase a estado `RUNNING`.

---

## 📦 PASO 3: Empaquetar y Subir GRAVY limpio desde tu PC Windows

En tu PC de desarrollo Windows, **no subas** binarios `.exe`, `node_modules` de Windows ni respaldos pesados `.zip`. Abre **PowerShell** en la carpeta `GravyLocalTABS` y genera un paquete limpio de despliegue inicial:

```powershell
# Crear paquete liviano de código y estructura base para subir al VPS
tar -czf gravy_deploy_cloud.tar.gz `
  --exclude="node_modules" `
  --exclude="hub/node_modules" `
  --exclude="frontend/node_modules" `
  --exclude="scripts/node_modules" `
  --exclude="*.exe" `
  --exclude="*.zip" `
  --exclude="pb_data" `
  --exclude="hub/pb_data" `
  --exclude="empresas" `
  --exclude="respaldos" `
  --exclude="logs" `
  --exclude=".git" `
  .
```

*(Si deseas migrar tus datos actuales del HUB o de una empresa existente, podrás subir sus carpetas `pb_data` por separado en el Paso 6).*

Sube el paquete a tu VPS en Oracle Cloud y conéctate por SSH:

```powershell
scp -i ruta\a\ssh-key-gravy.key gravy_deploy_cloud.tar.gz ubuntu@TU_IP_PUBLICA_ORACLE:~/
ssh -i ruta\a\ssh-key-gravy.key ubuntu@TU_IP_PUBLICA_ORACLE
```

---

## 🚀 PASO 4: Crear el Túnel y Regla de Caché en Cloudflare

1. Entra a **Cloudflare Zero Trust** (`https://one.dash.cloudflare.com/`) $\rightarrow$ **Networks $\rightarrow$ Tunnels $\rightarrow$ Create a Tunnel**:
   * Elige **Cloudflareared**, nómbralo `gravy-oracle-vps` y **copia el Token** (`eyJhIjoi...`).
2. En la pestaña **Public Hostnames** del túnel, agrega tus rutas apuntando siempre a `localhost`:
   * `hub.tu-dominio.com` $\rightarrow$ `http://localhost:8089` *(HUB Central SSO)*
   * `app.tu-dominio.com` $\rightarrow$ `http://localhost:8090` *(Empresa Principal / Demo)*
   * Para cada nueva empresa creada en puertos `8091`, `8092`...:
     * `e8091.tu-dominio.com` $\rightarrow$ `http://localhost:8091`
     *(Tip Pro: [auth.ts](file:///c:/Users/JULIAN/Desktop/GravyLocalTABS/frontend/src/auth.ts) resuelve automáticamente `e8091.tu-dominio.com`, `e8092.tu-dominio.com`, etc. cuando el usuario cambia de empresa en el HUB).*
3. **Activar Caché Edge de Estáticos (Velocidad Cloudflare Pages sin partir el código):**
   * En el panel principal de tu dominio en Cloudflare ve a **Caching $\rightarrow$ Cache Rules $\rightarrow$ Create rule**:
     * **Nombre:** `GRAVY Static Assets`
     * **Si:** `(http.request.uri.path wildcard "/assets/*")`
     * **Entonces:** *Eligible for cache* $\rightarrow$ *Edge TTL: Override (1 month)*.
   * Crea una segunda regla de seguridad (o verifica el comportamiento estándar):
     * **Si:** `(http.request.uri.path wildcard "/api/*")` $\rightarrow$ *Bypass cache*.

---

## ⚡ PASO 5: Ejecutar el Instalador Automatizado en Ubuntu (1 Solo Comando)

Dentro de la consola SSH de tu VPS Ubuntu en Oracle Cloud, descomprime y lanza nuestro aprovisionador automático:

```bash
mkdir -p ~/gravy && tar -xzf ~/gravy_deploy_cloud.tar.gz -C ~/gravy
cd ~/gravy
chmod +x scripts/setup-vps-oracle-ubuntu.sh
./scripts/setup-vps-oracle-ubuntu.sh --tunnel-token PEGA_AQUI_TU_TOKEN_CLOUDFLARE
```

El script dejará configurados de forma desatendida:
1. Zona horaria **`America/Bogota` (UTC-5)** con NTP activo (obligatorio para evitar rechazo `FAD09e` en facturación electrónica DIAN).
2. Archivo Swap en NVMe y límite de `65.535` archivos abiertos para bases SQLite WAL concurrentes.
3. **Node.js 20 LTS**, **PocketBase `linux_arm64`**, **Chromium** (WhatsApp Bot) y librerías nativas compiladas para ARM64.
4. Permisos blindados (`chmod 700/600`) sobre `pb_data`, certificados `.p12` y tokens.
5. **PM2 + `pm2-logrotate` + `systemd`** supervisando `gravy-hub` (`:8089`), `gravy-main` (`:8090`), `gravy-orchestrator` (`:8088`) y reviviendo todas las sub-empresas en `empresas/`.
6. Servicio **`cloudflared`** activo en segundo plano.

---

## 🎛️ PASO 6: Operación Diaria y Actualizaciones Unificadas (`.zip`)

### Panel Rápido en el VPS
Ejecuta en cualquier momento:
```bash
cd ~/gravy
./scripts/vps-ctl.sh
```
O comandos directos:
* `./scripts/vps-ctl.sh status` — Ver RAM libre, disco, estado del túnel y puertos de empresas activas.
* `./scripts/vps-ctl.sh logs` — Ver logs de facturación DIAN, HUB y empresas en tiempo real.
* `./scripts/vps-ctl.sh backup` — Disparar respaldo caliente inmediato (`VACUUM INTO` + Google Drive).

### Cómo subir parches de actualización (El mismo `.zip` que usas en Windows Local)
Cada vez que generes un parche `patches/gravy_patch_YYYYMMDD.zip` desde tu entorno local:
```bash
# 1. Subir el zip al VPS (desde tu PC Windows):
scp -i ruta\a\ssh-key-gravy.key patches\gravy_patch_YYYYMMDD.zip ubuntu@TU_IP_PUBLICA_ORACLE:~/gravy/

# 2. Aplicar y recargar en caliente en el VPS (3 segundos):
ssh -i ruta\a\ssh-key-gravy.key ubuntu@TU_IP_PUBLICA_ORACLE "cd ~/gravy && unzip -o gravy_patch_YYYYMMDD.zip && ./scripts/vps-ctl.sh restart"
```

Con esto mantienes **100% paridad entre tu VPS en Oracle Cloud, las instalaciones Locales de tus clientes grandes y tus Apps Móviles**.
