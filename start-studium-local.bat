@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Node.js is niet gevonden. Installeer Node.js 18 of nieuwer.
  pause
  exit /b 1
)

echo.
echo   StudiumGo lokaal starten...

powershell -NoProfile -ExecutionPolicy Bypass -Command "try { $c = New-Object Net.Sockets.TcpClient; $c.Connect('127.0.0.1', 4175); $c.Close(); exit 0 } catch { exit 1 }"
if errorlevel 1 (
  start "" /min cmd /c "cd /d \"%~dp0\" && node server.js > \"%~dp0studium-server.log\" 2>&1"
  echo   Server gestart op http://localhost:4175
) else (
  echo   Server draait al op http://localhost:4175
)

powershell -NoProfile -ExecutionPolicy Bypass -Command "$p = Get-CimInstance Win32_Process -Filter \"Name = 'node.exe'\" | Where-Object { $_.CommandLine -like '*auto-publish-studium.js*' }; if ($p) { exit 0 } else { exit 1 }"
if errorlevel 1 (
  start "" /min cmd /c "node \"%TEMP%\opencode\auto-publish-studium.js\" > \"%~dp0studium-publish.log\" 2>&1"
  echo   Auto-publish gestart.
) else (
  echo   Auto-publish draait al.
)

timeout /t 2 >nul
start "" "http://localhost:4175"
echo.
echo   Klaar. Sluit dit venster gerust.
