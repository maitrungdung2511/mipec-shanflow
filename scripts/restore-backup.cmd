@echo off
setlocal
set "ROOT=%~dp0.."
set "BACKUP=%ROOT%\backups\app.asar.pre-multi-account.bak"
if /i "%~1"=="orig" set "BACKUP=%ROOT%\backups\app.asar.bak"

if not exist "%BACKUP%" (
  echo [ERROR] Khong tim thay ban sao luu: %BACKUP%
  pause
  exit /b 1
)

echo Dang dong ShanFlow.exe de khoi phuc tu %BACKUP%...
taskkill /F /IM ShanFlow.exe >nul 2>&1
timeout /t 2 /nobreak >nul

copy /Y "%BACKUP%" "%ROOT%\runtime\resources\app.asar" >nul
if errorlevel 1 (
  echo [ERROR] Khong the khoi phuc runtime\resources\app.asar
  pause
  exit /b 1
)

set "APPDATA_APP=%LOCALAPPDATA%\Programs\claude-code-ui\resources\app.asar"
if exist "%LOCALAPPDATA%\Programs\claude-code-ui\resources" (
  copy /Y "%BACKUP%" "%APPDATA_APP%" >nul
)

echo Da khoi phuc thanh cong! Dang khoi dong lai ShanFlow...
start "" "%ROOT%\runtime\ShanFlow.exe"
exit /b 0
