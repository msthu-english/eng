@echo off
title Ms Thu - English Primary Exam Studio (Local)
pushd "%~dp0"
echo ============================================================
echo   MS THU - ENGLISH : PRIMARY EXAM WEB APP (GRADE 1 - 5)
echo   Dang mo http://localhost:3000 ...
echo ============================================================
start /b powershell -NoProfile -Command "for ($i=0; $i -lt 40; $i++) { Start-Sleep -Milliseconds 500; try { $r = Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 1; if ($r.StatusCode -eq 200) { Start-Process 'http://localhost:3000'; break } } catch {} }"
call npm run dev
pause
