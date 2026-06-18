@echo off
echo ====================================
echo   PG BRO - GitHub Deploy Setup
echo ====================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Git is NOT installed!
    echo Opening Git download page...
    start https://git-scm.com/download/win
    echo.
    echo Please install Git, then run this script again.
    pause
    exit /b
)

echo Git found!
echo.

REM Navigate to project folder
cd /d "%~dp0"

REM Initialize git if not already
if not exist ".git" (
    echo Initializing Git repository...
    git init
    git branch -M main
) else (
    echo Git already initialized.
)

REM Add all files
echo.
echo Adding files...
git add .

REM Commit
echo.
echo Creating commit...
git commit -m "PG BRO - Full Stack PG Finder App" --allow-empty

REM Open GitHub to create new repo
echo.
echo Opening GitHub to create new repository...
start https://github.com/new

echo.
echo ====================================
echo NEXT STEPS:
echo ====================================
echo 1. On GitHub page that just opened:
echo    - Repository name: pg-bro
echo    - Keep it Public
echo    - Do NOT add README
echo    - Click "Create repository"
echo.
echo 2. Then come back here and press any key
echo    to push your code to GitHub!
echo ====================================
echo.
pause

REM Add remote and push
git remote remove origin >nul 2>&1
git remote add origin https://github.com/sudeep000369-eng/pg-bro.git
echo.
echo Pushing code to GitHub...
git push -u origin main

echo.
echo ====================================
if %errorlevel% equ 0 (
    echo SUCCESS! Code is now on GitHub!
    echo.
    echo Now opening Railway for backend deploy...
    start https://railway.app/new
    echo.
    echo And Vercel for frontend deploy...
    start https://vercel.com/new
) else (
    echo Push failed. You may need to login to GitHub.
    echo Run: git push -u origin main
    echo And enter your GitHub username + password/token
)
echo ====================================
echo.
pause
