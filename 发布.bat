@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

set "PROXY=http://127.0.0.1:7897"

echo ========================================
echo  monoheart - publish to GitHub
echo ========================================
echo.

echo [1/3] Commit local changes...
git -c core.autocrlf=false add -A
if errorlevel 1 goto :fail

git diff --cached --quiet
if errorlevel 1 (
    git commit -m "update blog %date% %time%"
    if errorlevel 1 goto :fail
) else (
    echo No new changes to commit.
)

echo.
echo [2/3] Sync with remote master...
git -c http.proxy=%PROXY% -c https.proxy=%PROXY% pull --rebase origin master
if errorlevel 1 goto :fail

echo.
echo [3/3] Push to GitHub...
git -c http.proxy=%PROXY% -c https.proxy=%PROXY% push origin master
if errorlevel 1 goto :fail

echo.
echo Done! GitHub Actions is building your site now.
echo Wait ~1 minute and refresh: https://monoheart.shop/
pause
exit /b 0

:fail
echo.
echo Publish failed. Please check:
echo   1. Is your proxy running at 127.0.0.1:7897?
echo   2. The error message above.
echo.
pause
exit /b 1
