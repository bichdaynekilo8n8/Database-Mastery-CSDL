@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Can Node.js 22.13 tro len. Khong can npm ci de hoc ngoai tuyen.
  pause
  exit /b 1
)
node tools\static-study.mjs
if errorlevel 1 pause
