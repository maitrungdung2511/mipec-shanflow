@echo off
setlocal
set "ROOT=%~dp0.."
cd /d "%ROOT%"

echo [1/4] Dang dong goi app.asar.new tu app-src...
node "%ROOT%\scripts\pack-from-src.js" --base "%ROOT%\runtime\resources\app.asar" --out "%ROOT%\runtime\resources\app.asar.new"
if errorlevel 1 (
  echo [ERROR] Dong goi that bai!
  pause
  exit /b 1
)

echo [2/4] Dang dong ShanFlow.exe neu dang chay...
taskkill /F /IM ShanFlow.exe >nul 2>&1
timeout /t 2 /nobreak >nul

echo [3/4] Cap nhat runtime\resources\app.asar...
copy /Y "%ROOT%\runtime\resources\app.asar" "%ROOT%\backups\app.asar.last-deploy.bak" >nul
move /Y "%ROOT%\runtime\resources\app.asar.new" "%ROOT%\runtime\resources\app.asar" >nul
if errorlevel 1 (
  echo [ERROR] Khong the ghi de runtime\resources\app.asar!
  pause
  exit /b 1
)

set "APPDATA_APP=%LOCALAPPDATA%\Programs\claude-code-ui\resources\app.asar"
if exist "%APPDATA_APP%" (
  echo [4/4] Dong bo sang ban cai AppData (%APPDATA_APP%)...
  copy /Y "%ROOT%\runtime\resources\app.asar" "%APPDATA_APP%" >nul
)

echo Hoan tat! Dang khoi dong Mipec ShanFlow tu E:\...
start "" "%ROOT%\runtime\ShanFlow.exe"
exit /b 0
