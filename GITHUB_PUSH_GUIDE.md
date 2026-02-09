# GitHub Push Guide

## Your Repository: Nidhi-x/hrms-system

Since Git CLI is not available, here are alternative methods:

## Method 1: Using GitHub Desktop (Easiest)
1. Download GitHub Desktop: https://desktop.github.com/
2. Open GitHub Desktop
3. File → Add Local Repository
4. Select: `C:\Users\Nidhi\Desktop\New_Project`
5. Click "Publish repository"
6. Repository name: `hrms-system`
7. Click "Publish"

## Method 2: Using VS Code
1. Open project in VS Code
2. Click Source Control icon (left sidebar)
3. Click "Initialize Repository" (if needed)
4. Stage all changes (+ icon)
5. Commit message: "Deploy HRMS application"
6. Click "Publish Branch"
7. Select repository name: `hrms-system`

## Method 3: Install Git and Push
1. Download Git: https://git-scm.com/download/win
2. Install Git
3. Open new terminal and run:

```bash
cd C:\Users\Nidhi\Desktop\New_Project

# Configure Git (first time only)
git config --global user.name "Nidhi-x"
git config --global user.email "your-email@example.com"

# Add remote (if not already added)
git remote add origin https://github.com/Nidhi-x/hrms-system.git

# Stage all files
git add .

# Commit
git commit -m "Deploy HRMS application with Vercel"

# Push to GitHub
git push -u origin main
```

## Method 4: Vercel Auto-Connect
Your project is already deployed on Vercel. To connect to GitHub:

1. Go to: https://vercel.com/nidhi-xs-projects/krmu
2. Click "Settings"
3. Click "Git"
4. Click "Connect Git Repository"
5. Select: Nidhi-x/hrms-system
6. Vercel will auto-deploy on every push!

## Current Deployment
✅ Live URL: https://krmu-dusky.vercel.app
✅ Working perfectly!

After pushing to GitHub, Vercel will automatically deploy on every commit.
