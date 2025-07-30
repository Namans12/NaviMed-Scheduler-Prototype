@echo off
echo ========================================
echo      NaviMed Healthcare System
echo          Complete Startup
echo ========================================
echo.

cd /d "C:\Users\naman\Desktop\Capstone"

echo Starting Backend Server...
start "NaviMed Backend" cmd /k "start_backend.bat"

echo.
echo Waiting 10 seconds for backend to initialize...
timeout /t 10 /nobreak

echo.
echo Starting Frontend Server...
start "NaviMed Frontend" cmd /k "start_frontend.bat"

echo.
echo ========================================
echo     🎉 NaviMed System Starting!
echo ========================================
echo.
echo Backend API: http://localhost:8000
echo Frontend:    http://localhost:3000
echo Admin Login:  admin@navimed.com / admin123
echo.
echo Both servers are starting in separate windows.
echo Wait for "Application startup complete" messages.
echo.
pause
