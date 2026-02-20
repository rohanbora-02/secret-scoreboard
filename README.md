# The Secret Scoreboard
**Cottage Weekend Satsang 2026**

A live group activity tool where participants anonymously submit their 100-point scoreboard, and the facilitator can display the collective average on screen.

---

## Deploy in 5 Minutes (Railway)

Railway is free for small projects and takes about 5 minutes to set up.

### Step 1 — Push to GitHub
```bash
# From this folder:
git init
git add .
git commit -m "Initial commit"
# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/secret-scoreboard.git
git push -u origin main
```

### Step 2 — Deploy on Railway
1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click **New Project → Deploy from GitHub repo**
3. Select your `secret-scoreboard` repository
4. Railway auto-detects Node.js and deploys — done!
5. Click **Settings → Generate Domain** to get your public URL

Your app will be live at something like: `https://secret-scoreboard-production.up.railway.app`

---

## Alternative: Deploy to Render (also free)

1. Go to [render.com](https://render.com) and sign in with GitHub
2. Click **New → Web Service**
3. Connect your GitHub repo
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Click **Create Web Service**

---

## How to Use at the Event

1. **Share the URL** with all participants (show it on the big screen or send via group chat)
2. Everyone opens it on their phone and submits their 100 points
3. Switch to **Group Results** tab on the main screen to show the live average
4. The bars animate in — watch the room react

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/submit` | Submit a scoreboard |
| `GET`  | `/api/results` | Get averages + distributions |
| `DELETE` | `/api/reset` | Clear all data (add `x-admin-secret` header if env var set) |

---

## Reset Between Sessions
To clear all submissions (e.g. between test run and real event):
```bash
curl -X DELETE https://YOUR-URL/api/reset
```

Or set the `ADMIN_SECRET` environment variable in Railway for a protected reset.

---

## Local Development
```bash
npm install
npm start
# Open http://localhost:3000
```
# secret-scoreboard
# secret-scoreboard
