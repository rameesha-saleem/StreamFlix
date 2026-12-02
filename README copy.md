# StreamFlix — GitHub + Vercel full-stack project

This project contains a React/Vite frontend and a Node/Express API deployed as a Vercel serverless function. MongoDB Atlas stores registered accounts. Passwords are hashed with bcrypt before they are saved; raw passwords are never stored.

## Deploy without terminal commands

### 1) Create the database (one-time)
1. Open https://www.mongodb.com/atlas/database and create a free account / free cluster.
2. In **Database Access**, create a database user and password. Save these privately.
3. In **Network Access**, add `0.0.0.0/0` so Vercel can reach the database (use a strong database password; this allows network access from any IP).
4. Choose **Connect → Drivers**, copy the connection string, replace the username/password placeholders, and keep the database name as `streamflix`.

### 2) Put the project on GitHub
1. Download and extract this ZIP on your computer.
2. On GitHub, create a new empty repository named `streamflix`.
3. Choose **Add file → Upload files** and drag the *contents* of the `streamflix-fullstack` folder into GitHub (not the outer ZIP).
4. Commit the files. Confirm that `vercel.json`, `api/index.js`, `package.json`, `src/`, and `backend/` are at the repository root.

### 3) Deploy on Vercel
1. Open https://vercel.com/new and import the `streamflix` GitHub repository.
2. Keep the detected Vite settings. Framework preset: **Vite**; Build Command: `npm run build`; Output Directory: `dist`.
3. Before deploying, open **Environment Variables** and add these two variables for Production (and Preview if you want preview deployments):
   - `MONGO_URI` = your complete MongoDB Atlas connection string
   - `JWT_SECRET` = a long, random secret (at least 32 characters)
4. Click **Deploy**. Vercel will provide your website URL.
5. Open `https://YOUR-VERCEL-DOMAIN/api/health`. It should return `status: ok` and `database: connected`. Then test signup and login on the website.

## Important security notes
- Do not commit `.env`, database passwords, or JWT secrets to GitHub. The `.env` file is ignored by `.gitignore`.
- The database credentials are entered once in Vercel's Environment Variables; this is required for a real persistent backend. ChatGPT cannot create or access your private Atlas account or enter its credentials for you.
- If you change environment variables later, redeploy the Vercel project.
- This is a student demonstration catalogue. It does not include licensed movie streams or real video playback.

## Features
- Responsive React frontend with signup and login pages.
- Express API on the same Vercel domain (`/api/auth/signup`, `/api/auth/login`, `/api/auth/me`).
- MongoDB persistence, unique email addresses, bcrypt password hashing, and JWT authentication.
- Vercel serverless API; no separate Render backend required.
