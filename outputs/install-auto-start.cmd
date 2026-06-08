@echo off
set "APP_DIR=%~dp0..\"
set "START_SCRIPT=%APP_DIR%outputs\start-localhost-3000.cmd"
set "STARTUP_DIR=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup"
set "SHORTCUT=%STARTUP_DIR%\Bank Financial Diagnosis.lnk"

echo Installing auto start shortcut...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut('%SHORTCUT%'); $s.TargetPath = '%START_SCRIPT%'; $s.WorkingDirectory = '%APP_DIR%'; $s.WindowStyle = 7; $s.Save()"

echo.
echo Done.
echo This app will start automatically when you sign in to Windows.
echo Open http://localhost:3000/ after Windows starts.
echo.
pause
