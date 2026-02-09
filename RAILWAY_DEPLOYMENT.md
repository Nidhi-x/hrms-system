# Backend Deployment on Railway

## Quick Steps:

### 1. Install Railway CLI
```bash
npm install -g @railway/cli
```

### 2. Login to Railway
```bash
railway login
```

### 3. Deploy Backend
```bash
cd backend
railway init
railway up
```

### 4. Get Backend URL
After deployment, Railway will give you a URL like:
`https://your-app.railway.app`

### 5. Update Frontend
Update `frontend/frontend/src/App.js`:
```javascript
const API = "https://your-app.railway.app/api";
```

### 6. Redeploy Frontend
```bash
cd frontend/frontend
npm run build
vercel --prod
```

## Alternative: Deploy via Railway Dashboard

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Set root directory: `backend`
6. Railway will auto-detect Django
7. Add environment variables:
   - `ALLOWED_HOSTS`: *.railway.app
   - `DEBUG`: False
8. Deploy!

## Your Current Deployment Status:

✅ **Frontend**: https://krmu-dusky.vercel.app (Working)
❌ **Backend**: Needs Railway deployment

Once backend is deployed on Railway, update the API URL in frontend and redeploy.
