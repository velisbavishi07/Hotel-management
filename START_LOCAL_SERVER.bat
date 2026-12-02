@echo off
title The Grand Azure - Localhost Server (Port 8080)
echo =====================================================================
echo    THE GRAND AZURE - HOTEL GUEST MANAGEMENT SYSTEM (LOCALHOST SERVER)
echo =====================================================================
echo.
echo Starting local web server on http://localhost:8080 ...
echo.
powershell -ExecutionPolicy Bypass -NoProfile -File "%~dp0server.ps1" -Port 8080
pause
