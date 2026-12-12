@echo off
cd /d "%~dp0"
where node >nul 2>&1
if %errorlevel%==0 (
  node server.mjs
  exit /b
)
"C:\Users\admin\AppData\Local\Programs\cursor\resources\app\resources\helpers\node.exe" server.mjs
