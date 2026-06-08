@echo off
setlocal
title Stop Bank Financial Diagnosis

echo Stopping node process using port 3000...
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command "$connections = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue; if (-not $connections) { Write-Host 'No process is listening on port 3000.'; exit 0 }; $pids = $connections | Select-Object -ExpandProperty OwningProcess -Unique; foreach ($pid in $pids) { $proc = Get-Process -Id $pid -ErrorAction SilentlyContinue; if ($proc -and $proc.ProcessName -eq 'node') { Write-Host ('Stopping node process PID ' + $pid); Stop-Process -Id $pid -Force } else { Write-Host ('Port 3000 is used by a non-node process PID ' + $pid + '. Not stopped.') } }"

echo.
echo If the app is still running, press Ctrl + C in the startup window.
pause
