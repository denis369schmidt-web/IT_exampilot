@echo off
rem Startet ExamPilot fuer eine Live-Demo (SQLite, kein Docker noetig).
rem Backend: http://127.0.0.1:5000   Frontend: http://127.0.0.1:5174
rem Login: demo@exampilot.dev / password123
cd /d "%~dp0"

echo [1/4] Datenbank vorbereiten ...
pushd backend
call npm run sqlite:init >nul 2>&1
popd

echo [2/4] Backend starten ...
start "ExamPilot Backend (offen lassen)" /d "%~dp0backend" cmd /k npm run dev:sqlite

echo [3/4] Frontend starten ...
start "ExamPilot Frontend (offen lassen)" /d "%~dp0frontend" cmd /k npx vite --host 127.0.0.1 --port 5174 --strictPort

echo Warte auf das Backend ...
:wait
powershell -NoProfile -Command "try { Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 http://127.0.0.1:5000/health ^| Out-Null; exit 0 } catch { exit 1 }"
if errorlevel 1 (
  timeout /t 2 /nobreak >nul
  goto wait
)

echo [4/4] Demo-Account pruefen und Browser oeffnen ...
pushd backend
node scripts\seed-demo.js
popd
start "" http://127.0.0.1:5174/login

echo.
echo Fertig. Login: demo@exampilot.dev / password123
echo Die beiden schwarzen Fenster (Backend/Frontend) offen lassen.
pause
