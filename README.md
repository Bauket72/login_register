# Login and registration app

## Deployment

This project uses a React/Vite frontend on Vercel, an Express API on Render,
and PostgreSQL on Supabase. Vercel proxies `/api/*` to Render so the browser
uses the Vercel origin for API requests and authentication cookies.

### 1. Supabase

Create a Supabase project and copy its PostgreSQL connection string from
**Project Settings → Database → Connection string**. Use the session pooler
connection string if the direct connection is not reachable from Render.
Keep the password URL-encoded if it contains special characters.

The backend creates the `users` table on startup, so no manual SQL migration
is needed.

### 2. Render

Create a **Web Service** from this repository:

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`

Set these environment variables in Render:

| Variable | Value |
| --- | --- |
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Supabase PostgreSQL connection string |
| `JWT_SECRET` | A long, random secret value |
| `CLIENT_URL` | `https://login-register-lrx5.vercel.app` |

Render provides `PORT` automatically. Do not include `/register` in
`CLIENT_URL`. After deployment, `https://login-register-1-mol2.onrender.com/health`
should return `{"status":"ok"}`.

### 3. Vercel

Import the same repository into Vercel and set **Root Directory** to
`frontend`. The included `frontend/vercel.json` sends `/api/*` requests to
the Render service and rewrites frontend routes such as `/register` to the
Vite app.

Do not set `VITE_API_URL` for the supplied Render deployment; the app uses the
same-origin Vercel proxy by default. If you change the Render service URL,
update the API destination in `frontend/vercel.json` and redeploy Vercel.

### Local development

Start the backend from `backend` with `npm install` and `npm run dev`. Set
`DATABASE_URL` (or the `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and
`DB_NAME` variables) and `JWT_SECRET` in `backend/.env`. Start the frontend
from `frontend` with `npm install` and `npm run dev`; Vite proxies `/api` to
`http://localhost:5000`.
