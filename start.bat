@echo off
echo ====================================
echo   NoBroker Clone - Starting Up
echo ====================================
echo.

REM Start Backend
echo [1/2] Starting Backend (port 5000)...
start cmd /k "cd backend && npm install && npm run dev"
timeout /t 3 >nul

REM Start Frontend
echo [2/2] Starting Frontend (port 3000)...
start cmd /k "cd frontend && npm install && npm start"

echo.
echo ✅ Both servers are starting!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Admin:  admin@nobroker.com / Admin@123
echo Owner:  owner1@test.com / Owner@123
echo Tenant: tenant1@test.com / Tenant@123
echo.
pause
