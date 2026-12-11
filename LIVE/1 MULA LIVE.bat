@echo off
chcp 65001 >nul
title Gate Guard LIVE - Bridge (JANGAN TUTUP SEMASA LIVE)
cd /d "%~dp0..\bridge"
rem Tempat biasa Node.js dan cloudflared, kalau PATH belum dikemas kini selepas pasang
set "PATH=%PATH%;C:\Program Files\nodejs;C:\Program Files (x86)\cloudflared;C:\Program Files\cloudflared"

echo.
echo  ===== GATE GUARD LIVE =====
echo.

where node >nul 2>nul
if errorlevel 1 goto nonode
where cloudflared >nul 2>nul
if errorlevel 1 goto nocf
if not exist node_modules (
  echo  Kali pertama: memasang bridge...
  call npm install
  if errorlevel 1 goto fail
)

echo  [OK] Node.js
echo  [OK] cloudflared
echo.
echo  Tunggu kotak SEDIA. Link akan disalin sendiri - dalam game tekan Ctrl+V.
echo  Tutup tetingkap ini selepas habis live.
echo.
call npm run live
goto end

:nonode
echo  [X] Node.js belum dipasang. Muat turun dari https://nodejs.org - versi LTS.
goto end
:nocf
echo  [X] cloudflared belum dipasang. Buka PowerShell dan jalankan:
echo      winget install --id Cloudflare.cloudflared
goto end
:fail
echo  [X] npm install gagal. Semak sambungan internet dan cuba lagi.
:end
echo.
pause
