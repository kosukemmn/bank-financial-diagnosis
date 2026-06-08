@echo off
setlocal
cd /d "%~dp0"

set "APP_DIR=%~dp0"
set "TARGET=%APP_DIR%start-diagnosis-app.bat"
set "SHORTCUT_NAME=銀行面談用 財務診断システム.lnk"

echo Creating desktop shortcut...

powershell -NoProfile -ExecutionPolicy Bypass -Command "$desktop = [Environment]::GetFolderPath('DesktopDirectory'); if (-not $desktop) { $desktop = [Environment]::GetFolderPath('Desktop') }; if (-not $desktop) { throw 'Desktop folder was not found.' }; $shortcut = Join-Path $desktop '%SHORTCUT_NAME%'; $ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut($shortcut); $s.TargetPath = '%TARGET%'; $s.WorkingDirectory = '%APP_DIR%'; $s.WindowStyle = 1; $s.Description = '銀行面談用 財務診断システムを起動します'; $s.Save(); Write-Host ('Created: ' + $shortcut)"

echo.
echo Done.
echo Double-click the desktop shortcut to start the app.
echo.
pause
