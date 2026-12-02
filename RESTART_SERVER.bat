@echo off
title Restarting Localhost Server (Port 8080)
echo =====================================================================
echo    RESTARTING HOTEL GUEST MANAGEMENT SYSTEM LOCALHOST SERVER
echo =====================================================================
echo.
echo [1/2] Stopping any existing process on port 8080...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8080"') do (
    taskkill /f /pid %%a >nul 2>&1
)
timeout /t 1 /nobreak >nul

echo [2/2] Launching fresh web server on http://localhost:8080 ...
echo.
powershell -ExecutionPolicy Bypass -NoProfile -File "%~dp0server.ps1" -Port 8080
pause
