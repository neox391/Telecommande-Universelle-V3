@echo off
REM ============================================================================
REM 📱 LANCER L'APP POUR IPHONE
REM Démarre un serveur local et affiche les instructions d'accès iPhone
REM ============================================================================

cd /d "%~dp0"
setlocal enabledelayedexpansion

echo.
echo ===================================================================
echo   📱 TELECOMMANDE UNIVERSELLE - MODE IPHONE
echo ===================================================================
echo.

REM Trouver l'adresse IP locale
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /R "IPv4"') do (
    set "ip=%%a"
    set "ip=!ip: =!"
    if not "!ip!"=="" (
        echo ✓ IP locale trouvée: !ip!
        goto :ip_found
    )
)

:ip_found
if "!ip!"=="" (
    echo ⚠️  Impossible de trouver votre IP locale
    echo Lancez ipconfig dans PowerShell pour la trouver
    pause
    exit /b 1
)

echo.
echo ===================================================================
echo   🌐 DÉMARRAGE DU SERVEUR LOCAL
echo ===================================================================
echo.

REM Vérifier si Python est disponible
python --version >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ Python trouvé
    echo.
    echo 🚀 Lancement du serveur...
    echo.
    python -m http.server 8080
) else (
    REM Sinon essayer Node.js
    node --version >nul 2>&1
    if !errorlevel! equ 0 (
        echo ✓ Node.js trouvé
        echo.
        echo 🚀 Lancement du serveur...
        echo.
        node server.js
    ) else (
        echo ❌ Erreur: Python ou Node.js non trouvé
        echo.
        echo Solutions:
        echo 1. Installer Python depuis python.org
        echo 2. OU installer Node.js depuis nodejs.org
        echo.
        pause
        exit /b 1
    )
)

pause
