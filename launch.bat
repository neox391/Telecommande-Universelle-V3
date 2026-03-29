@echo off
setlocal

cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js n'est pas installe ou n'est pas dans le PATH.
  echo Installe Node.js puis relance ce fichier.
  pause
  exit /b 1
)

set "PORT=8080"
set "URL=http://localhost:%PORT%"

echo Arret du serveur local s'il est deja en cours d'execution...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":%PORT%" ^| find "LISTENING"') do (
  taskkill /F /PID %%a >nul 2>nul
)

echo Demarrage du serveur...
start "Telecommande Universelle Server" cmd /c "node server.js"

echo Attente du lancement...
ping 127.0.0.1 -n 3 >nul 2>nul

echo Ouverture de l'application...
start "" "%URL%"

endlocal
