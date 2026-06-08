@echo off
setlocal
cd /d "%~dp0"
title Bank Financial Diagnosis - Development

echo Starting Bank Financial Diagnosis app in development mode...
echo.
echo URL:
echo http://localhost:3000/
echo.
echo Keep this window open while using the app.
echo Press Ctrl + C in this window to stop.
echo.

set "NODE_OPTIONS=--use-system-ca"
set "NODE_BIN=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin"
if exist "%NODE_BIN%\node.exe" set "PATH=%NODE_BIN%;%PATH%"

start "" cmd /c "timeout /t 5 /nobreak >nul && start http://localhost:3000/"

where npm.cmd >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  npm run dev
) else (
  if exist "%NODE_BIN%\node.exe" if exist "work\npm-download\package\bin\npm-cli.js" (
    "%NODE_BIN%\node.exe" "work\npm-download\package\bin\npm-cli.js" run dev
  ) else (
    echo npm was not found.
    echo Please run npm install first, or ask Codex to check the local runtime.
    pause
    exit /b 1
  )
)

pause
