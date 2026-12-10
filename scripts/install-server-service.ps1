<#
.SYNOPSIS
    GRAVY v2.0 - Instalador Unificado de Modo Servidor Desatendido (Windows Server)
.DESCRIPTION
    Configura GRAVY y Cloudflare Tunnel como Servicios Nativos de Windows (Session 0)
    para que el servidor arranque automáticamente al encenderse sin iniciar sesión de usuario.
#>
[CmdletBinding()]
param(
    [string]$Token = "",
    [switch]$Silent,
    [switch]$Uninstall
)

$ErrorActionPreference = "Continue"

$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $isAdmin) {
    if ($Silent) {
        Write-Error "Se requieren privilegios de Administrador para registrar servicios de Windows."
        exit 1
    }
    Write-Host "[*] Solicitando elevacion de permisos de Administrador..." -ForegroundColor Cyan
    $argList = "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`""
    if ($Token) { $argList += " -Token `"$Token`"" }
    if ($Uninstall) { $argList += " -Uninstall" }
    Start-Process powershell -ArgumentList $argList -Verb RunAs
    exit 0
}

$RootPath = (Resolve-Path "$PSScriptRoot\..").Path
Set-Location $RootPath

$ConfigDir = Join-Path $RootPath "config"
$TokenFile = Join-Path $ConfigDir "cloudflare.env"
$ServerCfgFile = Join-Path $ConfigDir "server.json"
$EcosystemServer = Join-Path $RootPath "ecosystem.server.config.js"
$CloudflaredBin = Join-Path $RootPath "bin\cloudflared.exe"
$Pm2Home = Join-Path $env:ProgramData "pm2"

if (-not (Test-Path $ConfigDir)) { New-Item -ItemType Directory -Path $ConfigDir -Force | Out-Null }
$Pm2LogsDir = Join-Path $RootPath "logs\pm2"
if (-not (Test-Path $Pm2LogsDir)) { New-Item -ItemType Directory -Path $Pm2LogsDir -Force | Out-Null }

function Save-ServerState([bool]$autostart) {
    $state = @{
        mode = if ($autostart) { "windows-server" } else { "desktop" }
        autostart = $autostart
        ecosystem = "ecosystem.server.config.js"
        updatedAt = (Get-Date).ToString("o")
    } | ConvertTo-Json -Depth 3
    Set-Content -Path $ServerCfgFile -Value $state -Encoding UTF8
}

if ($Uninstall) {
    Write-Host "[*] Desactivando Modo Servidor Desatendido..." -ForegroundColor Yellow
    if (Test-Path $CloudflaredBin) {
        & $CloudflaredBin service uninstall 2>$null
    }
    if (Get-Command pm2 -ErrorAction SilentlyContinue) {
        $env:PM2_HOME = $Pm2Home
        pm2 delete all 2>$null | Out-Null
        pm2 save --force 2>$null | Out-Null
    }
    Stop-Service -Name "PM2" -Force -ErrorAction SilentlyContinue
    Save-ServerState -autostart $false
    Write-Host "[OK] Servicios detenidos y Modo Servidor desactivado." -ForegroundColor Green
    if (-not $Silent) { pause }
    exit 0
}

if (-not $Silent) {
    Clear-Host
    Write-Host "==================================================================" -ForegroundColor Cyan
    Write-Host "   GRAVY v2.0 - ACTIVACION DE MODO SERVIDOR (SIN INICIO DE SESION)" -ForegroundColor Yellow
    Write-Host "==================================================================" -ForegroundColor Cyan
    Write-Host ""
}

# 1. Guardar token si se pasó por parámetro
if (-not [string]::IsNullOrWhiteSpace($Token)) {
    $envContent = "# GRAVY Cloudflare Tunnel Configuration`nCLOUDFLARE_TUNNEL_TOKEN=$($Token.Trim())`n"
    Set-Content -Path $TokenFile -Value $envContent -Encoding UTF8
    Write-Host "[OK] Tunnel Token guardado en $TokenFile" -ForegroundColor Green
}

# 2. Verificar archivos críticos y permisos NTFS para cuenta SYSTEM (Session 0)
Write-Host "[1/6] Verificando archivos y permisos NTFS para Session 0 (SYSTEM)..." -ForegroundColor Cyan
if (-not (Test-Path (Join-Path $RootPath "pocketbase.exe"))) {
    Write-Host "[ERROR] No se encontro pocketbase.exe en $RootPath" -ForegroundColor Red
    if (-not $Silent) { pause }
    exit 1
}
if (-not (Test-Path $EcosystemServer)) {
    Write-Host "[ERROR] No se encontro ecosystem.server.config.js" -ForegroundColor Red
    if (-not $Silent) { pause }
    exit 1
}

attrib -r -s "$RootPath\*.*" /s /d >$null 2>&1
foreach ($dirName in @("pb_data", "hub\pb_data", "empresas", "logs", "config")) {
    $targetDir = Join-Path $RootPath $dirName
    if (Test-Path $targetDir) {
        icacls $targetDir /grant "*S-1-5-18:(OI)(CI)F" "*S-1-1-0:(OI)(CI)F" /T /C /Q >$null 2>&1
    }
}

# 3. Eliminar tareas programadas legadas que ejecutan kill.ps1 al arranque
Write-Host "[2/6] Limpiando tareas programadas legadas para evitar colisiones..." -ForegroundColor Cyan
foreach ($oldTask in @("GravyLocalServices", "GravyLocalPortable")) {
    Unregister-ScheduledTask -TaskName $oldTask -Confirm:$false -ErrorAction SilentlyContinue
}

# 4. Firewall Windows
Write-Host "[3/6] Configurando reglas de Firewall (8080-8150)..." -ForegroundColor Cyan
netsh advfirewall firewall delete rule name="Gravy Suite (8080-8150)" >$null 2>&1
netsh advfirewall firewall add rule name="Gravy Suite (8080-8150)" dir=in action=allow protocol=TCP localport="8080-8150" >$null 2>&1

# 5. Verificar Node / PM2 / pm2-windows-service
Write-Host "[4/6] Configurando servicio PM2 (HUB 8089 + Empresa 8090 + Orquestador/DIAN 8088)..." -ForegroundColor Cyan
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    $portableBin = Join-Path $RootPath "bin"
    if (Test-Path (Join-Path $portableBin "node.exe")) {
        $machinePath = [System.Environment]::GetEnvironmentVariable("Path", "Machine")
        if ($machinePath -notlike "*$portableBin*") {
            [System.Environment]::SetEnvironmentVariable("Path", "$machinePath;$portableBin", "Machine")
        }
        $env:Path = "$env:Path;$portableBin"
    }
}

if (-not (Get-Command pm2 -ErrorAction SilentlyContinue)) {
    npm install -g pm2 2>$null
}
$pm2SvcPkg = npm list -g pm2-windows-service --depth=0 2>$null | Select-String "pm2-windows-service"
if (-not $pm2SvcPkg) {
    npm install -g pm2-windows-service 2>$null
}

[System.Environment]::SetEnvironmentVariable("PM2_HOME", $Pm2Home, "Machine")
[System.Environment]::SetEnvironmentVariable("PM2_SERVICE_SCRIPTS", $EcosystemServer, "Machine")
$env:PM2_HOME = $Pm2Home
$env:PM2_SERVICE_SCRIPTS = $EcosystemServer

# Detener procesos previos en puertos 8088-8090 antes de entregar el control a PM2
if (Test-Path (Join-Path $RootPath "kill.ps1")) {
    & (Join-Path $RootPath "kill.ps1") 2>$null | Out-Null
    Start-Sleep -Seconds 2
}

$pm2Service = Get-Service -Name "PM2" -ErrorAction SilentlyContinue
if (-not $pm2Service) {
    # Instalación no interactiva usando echo Y si pm2-service-install pregunta
    "Y`nY`nY`nY`n" | & pm2-service-install -n PM2 2>$null | Out-Null
    Start-Sleep -Seconds 2
}

# Configurar recuperación automática del servicio PM2
sc.exe config PM2 start= auto >$null 2>&1
sc.exe failure PM2 reset= 86400 actions= restart/5000/restart/10000/restart/30000 >$null 2>&1

pm2 delete all 2>$null | Out-Null
pm2 start $EcosystemServer
pm2 save --force
Start-Service -Name "PM2" -ErrorAction SilentlyContinue

# 6. Configurar Servicio Cloudflare Tunnel (Session 0)
Write-Host "[5/6] Configurando Servicio Nativo Cloudflare Tunnel..." -ForegroundColor Cyan
if (-not (Test-Path $CloudflaredBin)) {
    $sysCf = Get-Command "cloudflared" -ErrorAction SilentlyContinue
    if ($sysCf) {
        $CloudflaredBin = $sysCf.Source
    } else {
        Write-Host "    Descargando cloudflared.exe..." -ForegroundColor Yellow
        $binDir = Join-Path $RootPath "bin"
        if (-not (Test-Path $binDir)) { New-Item -ItemType Directory -Path $binDir -Force | Out-Null }
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -Uri "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe" -OutFile $CloudflaredBin -UseBasicParsing
    }
}

$cfToken = ""
if (Test-Path $TokenFile) {
    $raw = Get-Content $TokenFile | Where-Object { $_ -match "^CLOUDFLARE_TUNNEL_TOKEN=" }
    if ($raw) { $cfToken = $raw.Split("=", 2)[1].Trim() }
}

if ([string]::IsNullOrWhiteSpace($cfToken) -and (-not $Silent)) {
    Write-Host "    [!] No se encontro Tunnel Token en config\cloudflare.env." -ForegroundColor Yellow
    $cfToken = Read-Host "    Pegue su Cloudflare Tunnel Token (o Enter para omitir por ahora)"
    if (-not [string]::IsNullOrWhiteSpace($cfToken)) {
        $envContent = "# GRAVY Cloudflare Tunnel Configuration`nCLOUDFLARE_TUNNEL_TOKEN=$($cfToken.Trim())`n"
        Set-Content -Path $TokenFile -Value $envContent -Encoding UTF8
    }
}

if (-not [string]::IsNullOrWhiteSpace($cfToken) -and (Test-Path $CloudflaredBin)) {
    $existingCf = Get-Service -Name "cloudflared" -ErrorAction SilentlyContinue
    if ($existingCf) {
        Stop-Service -Name "cloudflared" -Force -ErrorAction SilentlyContinue
        & $CloudflaredBin service uninstall 2>$null | Out-Null
        Start-Sleep -Seconds 2
    }
    & $CloudflaredBin service install $cfToken
    sc.exe config cloudflared start= delayed-auto >$null 2>&1
    sc.exe failure cloudflared reset= 86400 actions= restart/5000/restart/10000/restart/30000 >$null 2>&1
    Start-Service -Name "cloudflared" -ErrorAction SilentlyContinue
    Write-Host "    [OK] Servicio 'cloudflared' instalado con inicio automatico retrasado y recuperacion." -ForegroundColor Green
} else {
    Write-Host "    [WARN] Servicio 'cloudflared' omitido porque aun no hay Token configurado." -ForegroundColor Yellow
}

Save-ServerState -autostart $true

Write-Host "[6/6] Verificando estado final..." -ForegroundColor Cyan
Start-Sleep -Seconds 3
Get-Service -Name "PM2", "cloudflared" -ErrorAction SilentlyContinue | Format-Table Name, Status, StartType -AutoSize

Write-Host "==================================================================" -ForegroundColor Green
Write-Host "   MODO SERVIDOR DESATENDIDO ACTIVADO CORRECTAMENTE" -ForegroundColor Green
Write-Host "   GRAVY arrancara automaticamente al encender Windows Server." -ForegroundColor White
Write-Host "==================================================================" -ForegroundColor Green
if (-not $Silent) { pause }
exit 0
