@echo off
REM Gail Shop - Quick Vercel Deployment Script (Windows)
REM This script helps you deploy to Vercel quickly

echo.
echo 🚀 Gail Shop - Vercel Deployment Helper
echo ========================================
echo.

REM Check if Vercel CLI is installed
where vercel >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo 📦 Installing Vercel CLI...
    call npm install -g vercel
)

REM Check if git is initialized
if not exist ".git" (
    echo 🔧 Initializing Git repository...
    call git init
    call git add .
    call git commit -m "Initial commit: Gail Shop PWA"
)

echo.
echo ✅ Prerequisites check complete!
echo.
echo 📋 Choose deployment method:
echo.
echo 1) Deploy using Vercel CLI (Recommended)
echo 2) Instructions for GitHub + Vercel
echo.
set /p choice="Select option (1 or 2): "

if "%choice%"=="1" (
    echo.
    echo 🚀 Starting Vercel deployment...
    echo.
    call vercel --prod
    echo.
    echo ✅ Deployment complete! Your site is live!
) else if "%choice%"=="2" (
    echo.
    echo 📖 GitHub + Vercel Deployment Instructions:
    echo.
    echo 1. Create a GitHub repository (https://github.com/new)
    echo.
    echo 2. Add GitHub remote:
    echo    git remote add origin https://github.com/YOUR_USERNAME/activity-reymart.git
    echo.
    echo 3. Push your code:
    echo    git branch -M main
    echo    git push -u origin main
    echo.
    echo 4. Go to Vercel Dashboard (https://vercel.com)
    echo.
    echo 5. Click 'New Project' and import your GitHub repo
    echo.
    echo 6. Click 'Deploy' and wait for completion ✅
    echo.
) else (
    echo Invalid option!
)

echo.
echo 📚 For more details, see VERCEL_DEPLOYMENT.md
echo.
pause
