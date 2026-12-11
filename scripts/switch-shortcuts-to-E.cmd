@echo off
setlocal
for %%I in ("%~dp0..") do set "ROOT=%%~fI"
set "TARGET=%ROOT%\runtime\ShanFlow.exe"
set "WORKDIR=%ROOT%\runtime"

if not exist "%TARGET%" (
  echo [ERROR] Khong tim thay %TARGET%
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$wsh = New-Object -ComObject WScript.Shell; " ^
  "foreach ($lnk in @((Join-Path $env:USERPROFILE 'Desktop\Mipec ShanFlow.lnk'), (Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Mipec ShanFlow.lnk'))) { " ^
  "  if (Test-Path $lnk) { " ^
  "    $sc = $wsh.CreateShortcut($lnk); " ^
  "    $sc.TargetPath = '%TARGET%'; " ^
  "    $sc.WorkingDirectory = '%WORKDIR%'; " ^
  "    $sc.Save(); " ^
  "    Write-Output ('Da cap nhat -> ' + $lnk + ' => ' + $sc.TargetPath); " ^
  "  } " ^
  "}"

pause
exit /b 0
