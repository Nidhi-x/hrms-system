@echo off
echo ========================================
echo GitHub Push Script for HRMS System
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed!
    echo.
    echo Please install Git first:
    echo 1. Download from: https://git-scm.com/download/win
    echo 2. Install Git
    echo 3. Restart this terminal
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)

echo Git is installed. Proceeding with push...
echo.

REM Configure Git (if not already configured)
git config user.name >nul 2>&1
if %errorlevel% neq 0 (
    echo Configuring Git user...
    git config --global user.name "Nidhi-x"
    git config --global user.email "nk5372260@gmail.com"
)

REM Check if remote exists
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo Adding remote repository...
    git remote add origin https://github.com/Nidhi-x/hrms-system.git
)

echo Staging all files...
git add .

echo Committing changes...
git commit -m "Add complete HRMS application with Vercel deployment"

echo Pushing to GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo SUCCESS! Code pushed to GitHub
    echo Repository: https://github.com/Nidhi-x/hrms-system
    echo Live Demo: https://krmu-dusky.vercel.app
    echo ========================================
) else (
    echo.
    echo ERROR: Push failed. Please check your GitHub credentials.
    echo You may need to authenticate with GitHub.
)

echo.
pause
