# Quick Railway Deployment (5 Minutes)

## Step 1: Go to Railway Dashboard
Open: https://railway.app/new

## Step 2: Deploy from GitHub
1. Click "Deploy from GitHub repo"
2. Select your repository (or connect GitHub first)
3. Click "Deploy Now"

## Step 3: Configure (Railway auto-detects Django)
Railway will automatically:
- Detect Django
- Install dependencies from requirements.txt
- Run migrations
- Start gunicorn server

## Step 4: Add Environment Variables (Optional)
In Railway dashboard:
- Click on your service
- Go to "Variables" tab
- Add: `ALLOWED_HOSTS` = `*`

## Step 5: Get Your Backend URL
After deployment (2-3 minutes):
- Railway will show your URL like: `https://krmu-b-production.up.railway.app`
- Copy this URL

## Step 6: Update Frontend
Replace in `frontend/frontend/src/App.js`:
```javascript
const API = "https://your-railway-url.up.railway.app/api";
```

## Step 7: Redeploy Frontend
```bash
cd frontend/frontend
npm run build
vercel --prod
```

## Done! 🎉

Your app will be live at:
- Frontend: https://krmu-dusky.vercel.app
- Backend: https://your-railway-url.up.railway.app

---

## Alternative: Manual Railway Deploy

If you prefer manual steps:

1. Create account: https://railway.app
2. New Project → Empty Project
3. Add Service → GitHub Repo
4. Select your repo
5. Set Root Directory: `backend`
6. Deploy!

Railway URL will be available in ~2 minutes.
