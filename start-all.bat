@echo off
echo Starting Procurement Management System...
echo.

REM Start backend server
echo [1/2] Starting Backend Server (Port 5000)...
start cmd /k "cd server && npm start"

REM Wait a moment for backend to start
timeout /t 3 /nobreak

REM Start frontend server
echo [2/2] Starting Frontend Server (Port 3000)...
start cmd /k "npm start"

echo.
echo ===================================================
echo Procurement Management System is starting...
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo.
echo Press CTRL+C in each window to stop the servers
echo ===================================================
echo.
pause
