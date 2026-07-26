# Mohd. Mehedi Hasan Sagar — Portfolio Website (MERN Stack)

A full-stack portfolio site with a public website (Home, Case Studies, Blog, Contact) and a
secure Admin Dashboard (JWT login + CRUD for Case Studies, Blogs, and Contact Messages).

**Stack:** React (Vite) + Tailwind CSS · Node.js + Express · MongoDB (Mongoose) · JWT Auth

```
portfolio-website/
├── backend/     ← Node/Express API + MongoDB models
└── frontend/    ← React (Vite) + Tailwind UI
```

---

## 1. Prerequisites

Install these once on your computer:
- **Node.js** (v18 or newer) — https://nodejs.org
- **MongoDB** — either:
  - a free cloud database at https://www.mongodb.com/cloud/atlas (recommended, no local install), or
  - MongoDB installed locally on your machine

---

## 2. Backend Setup

```bash
cd backend
npm install
```

Create your real `.env` file from the example:

```bash
cp .env.example .env
```

Open `backend/.env` and fill in:
- `MONGO_URI` — your MongoDB connection string (from Atlas or local)
- `JWT_SECRET` — any long random string (this signs your login tokens)
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — the login you'll use for the admin dashboard

Create your admin account (run this once):

```bash
npm run seed:admin
```

Start the backend server:

```bash
npm run dev
```

The API will run at **http://localhost:5000**. Visit http://localhost:5000 in a browser —
you should see `{"message":"Portfolio API is running"}`.

---

## 3. Frontend Setup

Open a **second terminal** (keep the backend running in the first one):

```bash
cd frontend
npm install
```

The `.env` file is already set up to point at `http://localhost:5000/api`. If you deploy
your backend elsewhere later, update `VITE_API_URL` in `frontend/.env`.

Start the frontend:

```bash
npm run dev
```

Visit **http://localhost:5173** to see your live site.

---

## 4. Using the Admin Dashboard

1. Go to **http://localhost:5173/admin/login**
2. Log in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in `backend/.env`
3. From the dashboard you can:
   - Create, edit, and delete **Case Studies**
   - Create, edit, and delete **Blog Posts**
   - View and manage **Contact Messages** submitted by visitors

Everything you publish there appears instantly on the public site — no code changes needed.

---

## 5. Editing Your Profile Content

Your name, bio, stats, skills, and career timeline live in one file so they're easy to update:

```
frontend/src/data/profile.js
```

Change any text there and the Home page updates automatically.

---

## 6. Deploying (when you're ready to go live)

- **Backend:** Render, Railway, or Fly.io all work well for a free/cheap Node+MongoDB deploy.
- **Frontend:** Vercel or Netlify — just point the build command to `npm run build` and the
  output directory to `dist`.
- **Database:** MongoDB Atlas (free tier is enough for a portfolio site).
- After deploying the backend, update `VITE_API_URL` in the frontend's environment settings
  on Vercel/Netlify to your live backend URL (e.g. `https://your-api.onrender.com/api`).

---

## 7. Project Structure Reference

**Backend**
```
backend/
├── config/db.js              MongoDB connection
├── models/                   Admin, CaseStudy, Blog, Message (Mongoose schemas)
├── controllers/               Route logic (CRUD operations)
├── routes/                    API endpoints
├── middleware/                JWT auth guard + error handler
├── seed/seedAdmin.js          Creates your first admin login
└── server.js                  App entry point
```

**Frontend**
```
frontend/src/
├── api/axios.js               Central API client (auto-attaches JWT)
├── context/AuthContext.jsx    Admin login state
├── data/profile.js            ← Your editable profile content
├── components/                Navbar, Footer, shared UI pieces
├── pages/                      Home, Case Studies, Blog, Contact
└── pages/admin/                Login, Dashboard, CRUD forms, Messages
```

---

## Troubleshooting

- **"Could not load..." errors on the site** → your backend isn't running, or `MONGO_URI` is wrong.
- **Can't log into admin** → re-run `npm run seed:admin` in `backend/` after fixing your `.env`.
- **CORS errors in the browser console** → make sure `CLIENT_URL` in `backend/.env` matches
  the URL your frontend is actually running on.
