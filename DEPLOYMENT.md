# Deployment Guide — Netlify + Render + MongoDB Atlas

Netlify only hosts static frontends — it cannot run your Node/Express backend. So the
deployment has 3 parts:

1. **Database** → MongoDB Atlas (free)
2. **Backend API** → Render (free) — Netlify Functions could also work but Render is simplest
   for an existing Express app
3. **Frontend** → Netlify (free)

Total cost: **$0**.

---

## Part 1 — Push your code to GitHub

Netlify and Render both deploy from a Git repository, so this is the first step.

1. Create a new empty repository on GitHub (e.g. `portfolio-website`)
2. In your project folder, run:
   ```bash
   cd portfolio-website
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
   git push -u origin main
   ```

---

## Part 2 — Database: MongoDB Atlas

1. Sign up free at https://www.mongodb.com/cloud/atlas
2. Create a free (M0) cluster
3. **Database Access** → add a database user with a username/password
4. **Network Access** → add IP address `0.0.0.0/0` (allow access from anywhere, needed since
   Render's servers don't have a fixed IP)
5. **Connect** → **Drivers** → copy the connection string, it looks like:
   ```
   mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/portfolio_db
   ```
   Replace `USERNAME`/`PASSWORD` with your real values, and keep `/portfolio_db` at the end
   as the database name. Save this string — you'll need it in Part 3.

---

## Part 3 — Backend: Render

1. Go to https://render.com and sign up (you can sign in with GitHub)
2. **New +** → **Web Service** → connect your GitHub repo
3. Render will detect `backend/render.yaml`. If it asks for settings manually instead, set:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. Add these **Environment Variables** in Render's dashboard:
   | Key | Value |
   |---|---|
   | `MONGO_URI` | your Atlas connection string from Part 2 |
   | `JWT_SECRET` | any long random string |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CLIENT_URL` | `https://your-site-name.netlify.app` (you'll get this in Part 4 — you can add it after) |
   | `PORT` | `5000` |
5. Click **Create Web Service**. Wait for the build to finish.
6. Once live, copy your backend URL — it will look like:
   ```
   https://portfolio-backend-xxxx.onrender.com
   ```
7. Create your admin login. In Render's dashboard, open the **Shell** tab for your service
   and run:
   ```bash
   npm run seed:admin
   ```
   (This uses `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` — add these three as environment
   variables too, temporarily, before running the seed command.)

> **Note:** Render's free tier "sleeps" after inactivity and takes ~30–60 seconds to wake up
> on the next request. This is normal for the free plan.

---

## Part 4 — Frontend: Netlify

1. Go to https://app.netlify.com and sign up / log in with GitHub
2. **Add new site** → **Import an existing project** → choose your GitHub repo
3. Netlify will read `frontend/netlify.toml`. Set these if asked manually:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
4. Before deploying, add an **Environment Variable**:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://portfolio-backend-xxxx.onrender.com/api` (your Render URL from Part 3, with `/api` at the end)
5. Click **Deploy site**. Netlify will give you a live URL like:
   ```
   https://your-site-name.netlify.app
   ```

---

## Part 5 — Connect the two (CORS)

Go back to **Render → your backend service → Environment**, and set:
```
CLIENT_URL = https://your-site-name.netlify.app
```
Save — Render will redeploy automatically. This tells your backend to accept requests from
your live Netlify site.

---

## Part 6 — Test it

1. Visit your Netlify URL — the homepage should load with your data.
2. Go to `https://your-site-name.netlify.app/admin/login` and log in with the admin
   credentials you seeded in Part 3.
3. Create a test case study or blog post — it should appear on the public site immediately.

---

## Optional: custom domain

Both Netlify and Render support connecting your own domain (e.g. `mehedisagar.com`) for free —
look for **Domain settings** in each dashboard once everything above is working.

---

## Quick troubleshooting

| Problem | Likely cause |
|---|---|
| Site loads but data won't fetch | `VITE_API_URL` in Netlify is wrong, or missing `/api` at the end |
| "CORS error" in browser console | `CLIENT_URL` on Render doesn't exactly match your Netlify URL |
| Can't log into `/admin/login` | Admin wasn't seeded yet — run `npm run seed:admin` in Render's Shell |
| Backend takes 30+ seconds to respond first time | Normal on Render's free tier (cold start) |
| Refreshing a page like `/blog/my-post` gives 404 | `netlify.toml` redirect rule is missing — should already be included in this project |
