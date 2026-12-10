@echo off
setlocal EnableExtensions
chcp 65001 >nul
title GRAVY v2.0 - Activar Modo Servidor Desatendido (Windows Server)

set "ROOT=%~dp0"

if not exist "%ROOT%scripts\install-server-service.ps1" (
    echo  [ERROR] No se encontro scripts\install-server-service.ps1
    pause
    exit /b 1
)

PowerShell -NoProfile -ExecutionPolicy Bypass -File "%ROOT%scripts\install-server-service.ps1" %*
exit /b %ERRORLEVEL%
