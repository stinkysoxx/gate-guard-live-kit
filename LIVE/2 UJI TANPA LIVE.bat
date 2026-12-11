@echo off
chcp 65001 >nul
title Gate Guard LIVE - Uji (event palsu)
cd /d "%~dp0..\bridge"
set "PATH=%PATH%;C:\Program Files\nodejs;C:\Program Files (x86)\cloudflared;C:\Program Files\cloudflared"

echo.
echo  ===== UJI TANPA LIVE =====
echo  Bridge hantar like, follow, gift dan penonton PALSU ke game.
echo  Guna untuk semak game sebelum live sebenar. Jangan guna semasa live.
echo.

where node >nul 2>nul
if errorlevel 1 goto nonode
where cloudflared >nul 2>nul
if errorlevel 1 goto nocf
if not exist node_modules (
  call npm install
  if errorlevel 1 goto end
)
node index.js --sim --tunnel
goto end

:nonode
echo  [X] Node.js belum dipasang. Muat turun dari https://nodejs.org - versi LTS.
goto end
:nocf
echo  [X] cloudflared belum dipasang. Buka PowerShell dan jalankan:
echo      winget install --id Cloudflare.cloudflared
:end
echo.
pause
