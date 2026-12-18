@echo off
title Render Tranh Hoat Hinh SGK 2D bang ComfyUI (RTX 4070) + Day len GitHub Pages
pushd "%~dp0"
echo ======================================================================
echo   VE TRANH HOAT HINH SGK 2D HANG LOAT BANG COMFYUI (QWEN-IMAGE 8 BUOC)
echo   - Tu dong bo qua cac tranh da ve xong (co the tat/mo chay tiep bat cu luc nao)
echo   - Ve xong tu dong dong goi va day thang len https://msthu-english.github.io/eng/
echo ======================================================================
node scripts/render-comfy-pack.mjs --limit 250 --stop
set GITHUB_PAGES=true
call npm run build
git add -A
git commit -m "Add batch of 2D textbook cartoon illustrations rendered via ComfyUI"
git push origin main
echo.
echo Hoan tat lo 250 tranh! Ban co the chay lai file nay de ve tiep lo tiep theo.
pause
