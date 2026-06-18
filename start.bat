@echo off
echo ====================================
echo   PG BRO - Starting Up
echo ====================================
echo.

REM Kill any existing node processes on ports 3000 and 5000
echo Stopping any existing servers...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 >nul

REM Start Backend
echo [1/2] Starting Backend (port 5000)...
start cmd /k "cd /d "%~dp0backend" && npm install --legacy-peer-deps && npm run dev"
timeout /t 5 >nul

REM Start Frontend
echo [2/2] Starting Frontend (port 3000)...
start cmd /k "cd /d "%~dp0frontend" && npm install --legacy-peer-deps && npm start"

echo.
echo Both servers are starting!
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Admin:  admin@pgbro.com / Admin@123
echo Owner:  owner1@test.com / Owner@123
echo Tenant: tenant1@test.com / Tenant@123
echo.
pause
