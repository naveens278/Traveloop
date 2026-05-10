@echo off
echo ==============================================
echo       Starting Traveloop Application
echo ==============================================
echo.

echo 1. Starting Backend...
start "Traveloop Backend" cmd /k "cd backend && npm install && npm run dev"

echo 2. Starting Frontend...
start "Traveloop Frontend" cmd /k "cd frontend && npm install && npm run dev"

echo.
echo Application is starting in separate windows.
echo - Backend will be available at http://localhost:5000
echo - Frontend will be available at http://localhost:5173
echo.
pause
