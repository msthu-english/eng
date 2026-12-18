@echo off
title Push Ms Thu - English to GitHub Pages (msthu-english/eng)
pushd "%~dp0"
echo ============================================================
echo   DAY CODE LEN GITHUB PAGES: https://msthu-english.github.io/eng/
echo   Repo dich: https://github.com/msthu-english/eng
echo ============================================================
git add -A
git commit -m "Update Ms Thu - English Exam App"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/msthu-english/eng.git
git push -u origin main
echo.
echo Neu day thanh cong, vao Settings -> Pages cua repo 'eng',
echo chon Source = "GitHub Actions" de web tu dong len song tai:
echo https://msthu-english.github.io/eng/
pause
