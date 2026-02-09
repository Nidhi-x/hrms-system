# HRMS Lite - Vercel Deployment Guide

## Prerequisites
- Vercel account (free): https://vercel.com/signup
- Git repository (GitHub, GitLab, or Bitbucket)

## Deployment Steps

### Step 1: Deploy Backend (Django)
Since Vercel is primarily for frontend, deploy your Django backend on one of these platforms:

**Option A: Railway (Recommended)**
1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add these environment variables:
   - `ALLOWED_HOSTS`: your-app.railway.app
   - `DEBUG`: False
6. Railway will auto-detect Django and deploy

**Option B: Render**
1. Go to https://render.com
2. Create new "Web Service"
3. Connect your GitHub repo
4. Set build command: `pip install -r requirements.txt`
5. Set start command: `gunicorn backend.wsgi:application`

**Option C: PythonAnywhere**
1. Go to https://www.pythonanywhere.com
2. Create free account
3. Upload your backend code
4. Configure WSGI file

### Step 2: Update Frontend API URL
After backend is deployed, update the API URL in your frontend:

1. Open `frontend/frontend/src/App.js`
2. Change this line:
   ```javascript
   const API = "http://127.0.0.1:8000/api";
   ```
   To:
   ```javascript
   const API = "https://your-backend-url.com/api";
   ```

### Step 3: Deploy Frontend to Vercel

**Method 1: Using Vercel CLI (Recommended)**
```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend directory
cd frontend/frontend

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

**Method 2: Using Vercel Dashboard**
1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Import your Git repository
4. Configure:
   - Framework Preset: Create React App
   - Root Directory: `frontend/frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`
5. Click "Deploy"

### Step 4: Configure CORS in Django Backend
Add your Vercel URL to Django CORS settings:

```python
# backend/backend/settings.py
CORS_ALLOWED_ORIGINS = [
    "https://your-app.vercel.app",
    "http://localhost:3000",
]
```

## Important Notes

1. **Environment Variables**: Store sensitive data in Vercel environment variables
2. **API URL**: Make sure to update API endpoint after backend deployment
3. **CORS**: Configure Django CORS to allow requests from Vercel domain
4. **Database**: Use production database (PostgreSQL recommended) instead of SQLite

## Quick Deploy Commands

```bash
# Build frontend locally to test
cd frontend/frontend
npm run build

# Deploy to Vercel
vercel --prod
```

## Troubleshooting

- **API not connecting**: Check CORS settings and API URL
- **Build fails**: Ensure all dependencies are in package.json
- **404 errors**: Check vercel.json routing configuration

## Support
For issues, check:
- Vercel Docs: https://vercel.com/docs
- Django Deployment: https://docs.djangoproject.com/en/stable/howto/deployment/
