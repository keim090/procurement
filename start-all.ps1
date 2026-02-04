# Procurement Management System - Startup Script

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Starting Procurement Management System" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

# Start Backend Server
Write-Host "[1/2] Starting Backend Server (Port 5000)..." -ForegroundColor Green
Start-Process -NoNewWindow -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\server'; npm start"

# Wait for backend to initialize
Start-Sleep -Seconds 3

# Start Frontend Server
Write-Host "[2/2] Starting Frontend Server (Port 3000)..." -ForegroundColor Green
Start-Process -NoNewWindow -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm start"

Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "System Starting..." -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Note: Two PowerShell windows will open for each server" -ForegroundColor Gray
Write-Host "Close each window individually to stop the servers" -ForegroundColor Gray
Write-Host ""

Read-Host "Press ENTER to continue..."
