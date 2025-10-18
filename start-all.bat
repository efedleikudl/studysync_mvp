@echo off
setlocal enabledelayedexpansion
REM Frontend bauen
cd /d %~dp0frontend\vite-project
call npm install
call npm run build
cd /d %~dp0

REM Eigene IPv4-Adresse ermitteln (robust, nimmt die erste nicht-127er)
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /R /C:"IPv4.*[0-9]" ^| findstr /V "127.0.0.1"') do (
  set IP=%%a
  goto :foundip
)
:foundip
set IP=!IP:~1!

REM Backend starten (liefert jetzt auch das Frontend aus)
start cmd /k "cd /d %~dp0backend && node server.js"

REM Link mit IP-Adresse anzeigen
@echo.
@echo Deine Website ist erreichbar unter:
@echo http://!IP!:3000
pause
exit
