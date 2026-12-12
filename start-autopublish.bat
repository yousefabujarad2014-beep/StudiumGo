@echo off
title StudiumGo auto-publish
set GH="C:\Program Files\GitHub CLI\gh.exe"
set TOKEN="C:\Users\Home\AppData\Local\Temp\opencode\gh-token.txt"

%GH% auth status >nul 2>nul
if errorlevel 1 (
  if not exist %TOKEN% (
    echo.
    echo Log eenmalig in bij GitHub.
    echo Kopieer de code die verschijnt en plak die op https://github.com/login/device
    echo.
    %GH% auth login --web --clipboard
  )
)

echo.
echo StudiumGo wordt nu gepubliceerd en blijft automatisch updaten...
echo.
node "%TEMP%\opencode\auto-publish-studium.js"
pause
