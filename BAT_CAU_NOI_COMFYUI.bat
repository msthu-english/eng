@echo off
title Cau Noi ComfyUI RTX 4070 cho Web https://msthu-english.github.io/eng/
pushd "%~dp0"
echo ======================================================================
echo   CAU NOI COMFYUI LOCAL (127.0.0.1:8189) CHO WEB GITHUB PAGES
echo   Khi cua so nay mo, nut "Tranh AI (ComfyUI)" tren trang
echo   https://msthu-english.github.io/eng/ se goi truc tiep RTX 4070!
echo ======================================================================
node scripts/comfy-web-bridge.mjs
pause
