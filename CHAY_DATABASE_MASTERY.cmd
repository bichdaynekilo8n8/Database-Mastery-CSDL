@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Can cai Node.js 22.13 tro len truoc. Xem README.md.
  pause
  exit /b 1
)
node -e "const [a,b]=process.versions.node.split('.').map(Number); if(a<22||(a===22&&b<13))process.exit(1)"
if errorlevel 1 (
  echo Phien ban Node.js chua du. Can Node.js 22.13 tro len.
  pause
  exit /b 1
)
if not exist "node_modules\express\package.json" (
  echo Lan dau tien: cai cac thu vien cho ban chay tren may.
  call npm ci --omit=dev --ignore-scripts --no-audit
  if errorlevel 1 (
    echo Cai thu vien khong thanh cong. Kiem tra ket noi va xem README.md.
    pause
    exit /b 1
  )
)
echo Server se in dia chi de mo trong Chrome hoac Edge. Giu cua so nay khi hoc.
echo SQL that chi co neu cau hinh sandbox theo README.md. Khong dung CSDL that.
call npm start
if errorlevel 1 pause
