@echo off
setlocal
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\publish-to-github.ps1" -RepoName "mipec-shanflow" -Visibility public
pause
exit /b %errorlevel%
