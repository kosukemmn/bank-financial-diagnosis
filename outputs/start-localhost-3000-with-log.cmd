@echo off
cd /d "%~dp0..\"
set "NODE_OPTIONS=--use-system-ca"
set "NODE_BIN=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin"
set "PATH=%NODE_BIN%;%PATH%"
set "LOG_FILE=outputs\server-start-log.txt"

echo Starting local site... > "%LOG_FILE%"
echo Open this URL after Ready appears: http://localhost:3000/ >> "%LOG_FILE%"
echo. >> "%LOG_FILE%"

echo Starting local site...
echo Log file:
echo %CD%\%LOG_FILE%
echo.
echo Keep this window open.
echo Open this URL after Ready appears:
echo http://localhost:3000/
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command "& '%NODE_BIN%\node.exe' 'work\npm-download\package\bin\npm-cli.js' run dev 2>&1 | Tee-Object -FilePath '%LOG_FILE%' -Append"
pause
