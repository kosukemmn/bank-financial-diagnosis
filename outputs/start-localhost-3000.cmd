@echo off
cd /d "%~dp0..\"
set "NODE_OPTIONS=--use-system-ca"
set "NODE_BIN=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin"
set "PATH=%NODE_BIN%;%PATH%"

if not exist "%NODE_BIN%\node.exe" (
  echo Node runtime was not found.
  echo Please tell Codex this file says: Node runtime was not found.
  pause
  exit /b 1
)

if not exist "work\npm-download\package\bin\npm-cli.js" (
  echo npm launcher was not found.
  echo Please tell Codex this file says: npm launcher was not found.
  pause
  exit /b 1
)

title Bank Financial Diagnosis - Local Server
echo Starting local site...
echo.
echo Keep this window open.
echo Open this URL in your browser:
echo http://localhost:3000/
echo.
echo From another device on the same network, open:
echo http://THIS_PC_IP_ADDRESS:3000/
echo.

"%NODE_BIN%\node.exe" "work\npm-download\package\bin\npm-cli.js" run dev
pause
