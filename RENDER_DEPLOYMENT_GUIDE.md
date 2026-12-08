# Zero-Cost Render Deployment Guide (EduPulse LMS)

This step-by-step guide walks through every detail needed to deploy **EduPulse LMS** (`Next.js 16.5.0` + `MongoDB` + `Auth.js v5` + `Cloudinary` + `Filebase`) on **Render** at **$0 cost** using free tiers only.

---

## 1. Zero-Cost Architecture Summary ($0 / month)

Every external service used by this app has a free tier and requires **$0** monthly spend:

| Service | Plan | Free Tier Allowance | Role in LMS |
| :--- | :--- | :--- | :--- |
| **Render** | Free Web Service | 750 free instance hrs/month, 512 MB RAM, 0.1 CPU (sleeps after 15 min idle) | Hosts Next.js App Router + API routes |
| **MongoDB Atlas** | M0 Free | 512 MB database storage, shared cluster | Stores users, classes, chapters, tests, results |
| **Cloudinary** | Free | 25 monthly credits | Stores uploaded images (thumbnails, covers, question images) |
| **Filebase** | Free | 5 GB object storage (`S3 Private` bucket) | Stores uploaded PDFs (notes and books) |
| **YouTube** | Standard Embed | Free | Video lectures embedded by URL |

> **Important ($0 rule):** Do **not** add Render Persistent Disks, Render Postgres/Key-Value, Render Cron Jobs, or paid instance upgrades. All persistent data lives in MongoDB Atlas, Cloudinary, and Filebase.

---

## 2. Pre-Deployment Verification (Local Machine)

Run these checks locally before pushing code to GitHub.

### 2.1 Verify secrets will NOT be pushed to GitHub
1. Open `.gitignore` and confirm these lines are present (already configured in this repo):
   - `.env*`
   - `!.env.example`
   - `/node_modules`
   - `/.next/`
2. Run in PowerShell from the project root (`d:\MyProjects\VIBER\Antigravity\LMS`):
   ```powershell
   git status
   ```
   Confirm `.env.local` does **not** appear in untracked or modified files to be committed.

### 2.2 Run local lint, typecheck, and build verification
```powershell
npm run lint
npx tsc --noEmit
npm run build
```
All three must finish with exit code `0`.

### 2.3 Commit and push your branch to GitHub
Your repository is currently on branch `dev` (ahead of `origin/dev`). Push your latest commits to GitHub (either to `dev` directly or merged into `main`):

```powershell
# Option A: Push directly to dev (if you want Render to deploy from dev)
git status
git add .
git commit -m "Prepare LMS for Render deployment"
git push origin dev

# Option B (Recommended for production): Merge dev into main and push main
git checkout main
git pull origin main
git merge dev
git push origin main
```

---

## 3. Configure External Services for Render

### 3.1 MongoDB Atlas Network Access (Critical for Render Free Tier)
Render's Free Web Services do **not** have static outbound IP addresses (static outbound IPs are paid). You must allow Atlas connections from Render's dynamic IPs:

1. Log in to **MongoDB Atlas** (`https://cloud.mongodb.com`).
2. Select your free `M0` cluster project.
3. In the left sidebar under **Security**, click **Network Access**.
4. Click **+ ADD IP ADDRESS**.
5. Click **ALLOW ACCESS FROM ANYWHERE** (fills `0.0.0.0/0`).
6. Click **Confirm** and wait until status turns **Active**.
7. In the left sidebar under **Security**, click **Database Access** and confirm your database user (`dasrnapps_db_user` or your production user) has **Read and write to any database** (or `readWrite` on `lms_mvp`).

### 3.2 Cloudinary Check
1. Log in to **Cloudinary** (`https://console.cloudinary.com`).
2. From the **Dashboard / Programmable Media** page, copy:
   - `Cloud Name` → `CLOUDINARY_CLOUD_NAME`
   - `API Key` → `CLOUDINARY_API_KEY`
   - `API Secret` → `CLOUDINARY_API_SECRET`
3. No IP whitelist or CORS setup is needed because uploads run from your Next.js API route (`/api/uploads`), and images load directly from `https://res.cloudinary.com/...` (already allowed in `next.config.ts`).

### 3.3 Filebase Check
1. Log in to **Filebase** (`https://console.filebase.com`).
2. Open **Buckets** and verify your bucket (e.g., `lms-mvp-files`) shows:
   - Storage network: **`S3`**
   - Access: **`S3 Private`**
   - CORS: **`No CORS`** is completely fine because Next.js API routes (`/api/uploads`, `/api/notes/[id]/file`, `/api/books/[id]/file`) stream PDFs server-side without exposing your Filebase keys to the browser.
3. Open **Access Keys** (`https://console.filebase.com/keys`) and confirm:
   - `FILEBASE_ACCESS_KEY`
   - `FILEBASE_SECRET_KEY`
   - `FILEBASE_BUCKET=lms-mvp-files`
   - `FILEBASE_ENDPOINT=https://s3.filebase.io` *(Must be `.io`, not `.com`, for Filebase S3 buckets.)*

### 3.4 Generate a Strong Production `AUTH_SECRET`
Do **not** reuse a weak development secret in production. Generate a fresh 32-byte base64 secret locally:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```
Copy the printed string — you will paste it as `AUTH_SECRET` on Render.

---

## 4. Create the Free Web Service on Render (Every Click)

1. Go to `https://dashboard.render.com` and sign in with **GitHub**.
2. In the top-right, click **New +** → **Web Service**.
3. Under **Git Provider**, find your GitHub LMS repository and click **Connect**.
   *(If you don't see it, click **Configure GitHub App** and grant read access to that repository.)*
4. Fill in the service settings carefully:

| Field | Exact Value to Enter | Notes |
| :--- | :--- | :--- |
| **Name** | `edupulse-lms` *(or your preferred slug)* | Determines your free URL: `https://edupulse-lms.onrender.com` |
| **Project** | Default / Leave blank | Optional |
| **Language** | `Node` | Required |
| **Branch** | `main` *(or `dev` if deploying `dev`)* | Match the branch you pushed in Step 2.3 |
| **Region** | Pick closest to your MongoDB Atlas cluster | e.g., **Singapore** if Atlas is in Mumbai (`ap-south-1`), or **Oregon / Ohio** if US |
| **Root Directory** | *(Leave completely blank)* | `package.json` is at the repo root |
| **Build Command** | `npm ci && npm run build` | Installs exact `package-lock.json` versions and builds Next.js 16 |
| **Start Command** | `npm start` | Runs `next start`; Next.js automatically binds to Render's injected `$PORT` |
| **Instance Type** | **Free** (`$0 / month`) | **512 MB RAM, 0.1 CPU** — make sure Paid is **not** selected |

5. **Do NOT manually set a `PORT` variable** — Render injects `PORT` automatically (usually `10000`) and `next start` reads `process.env.PORT` automatically.

---

## 5. Add All Environment Variables on Render

Scroll to the **Environment Variables** section (before clicking Deploy) and add **every single key below** one by one:

| Key | Value | Why It Is Needed |
| :--- | :--- | :--- |
| `NODE_ENV` | `production` | Ensures production mode optimizations |
| `NODE_VERSION` | `22.12.0` | Next.js `16.5.0` requires Node.js `>=20.9.0` (Render's default can be older) |
| `NODE_OPTIONS` | `--max-old-space-size=450` | Keeps Node heap within Render Free Tier's **512 MB RAM** during `next build` and runtime |
| `MONGODB_URI` | `mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/lms_mvp?retryWrites=true&w=majority` | MongoDB Atlas connection string |
| `AUTH_SECRET` | `<32+ char string from Step 3.4>` | Encrypts Auth.js v5 session JWTs & CSRF tokens |
| `AUTH_URL` | `https://edupulse-lms.onrender.com` | Your exact Render `https://` URL (**no trailing slash**) |
| `AUTH_TRUST_HOST` | `true` | **Critical:** Tells Auth.js v5 (`src/lib/auth/auth.ts`) to trust Render's HTTPS reverse-proxy `X-Forwarded-Host` header |
| `NEXT_PUBLIC_APP_URL` | `https://edupulse-lms.onrender.com` | Public base URL (**no trailing slash**) |
| `MAX_PDF_SIZE_MB` | `25` | PDF upload size cap enforced in `src/config/env.ts` |
| `MAX_IMAGE_SIZE_MB` | `5` | Image upload size cap enforced in `src/config/env.ts` |
| `CLOUDINARY_CLOUD_NAME` | `<your Cloudinary cloud name>` | Image uploads (thumbnails, covers, question visuals) |
| `CLOUDINARY_API_KEY` | `<your Cloudinary API key>` | Cloudinary authentication |
| `CLOUDINARY_API_SECRET` | `<your Cloudinary API secret>` | Cloudinary authentication |
| `FILEBASE_BUCKET` | `lms-mvp-files` | Target Filebase S3 bucket name |
| `FILEBASE_ACCESS_KEY` | `<your Filebase access key>` | Filebase S3 authentication |
| `FILEBASE_SECRET_KEY` | `<your Filebase secret key>` | Filebase S3 authentication |
| `FILEBASE_ENDPOINT` | `https://s3.filebase.io` | Filebase S3 endpoint for `S3` network buckets |

> **Check your URL name:** If Render changes your assigned subdomain (for example, `edupulse-lms-xxxx.onrender.com` if `edupulse-lms` is already taken globally), copy the exact `https://...onrender.com` URL shown at the top of the Render service dashboard after creation, update `AUTH_URL` and `NEXT_PUBLIC_APP_URL` under **Environment**, and click **Save Changes** (which triggers an automatic redeploy).

---

## 6. Configure Advanced Settings (Still Free)

Expand **Advanced** near the bottom of the Web Service creation screen:

1. **Health Check Path**: Set to `/` (returns HTTP `200`).
2. **Auto-Deploy**: Set to `Yes` (`On Commit`) so pushing to your chosen GitHub branch updates the live site automatically.
3. Click **Deploy Web Service**.

---

## 7. Watch the First Build & Verify Deployment

1. Render opens the **Logs** tab automatically. Expect the first build to take **3–6 minutes** on the free tier's 0.1 CPU.
2. Wait until logs show:
   - `Compiled successfully`
   - `Generating static pages ...`
   - `Ready in ...`
   - `==> Your service is live 🎉`
3. Open your live URL `https://<your-service>.onrender.com` in an **incognito browser window**.

---

## 8. Seed Production Database (Without Paying for Render Shell)

Render's interactive web **Shell** is a paid feature, and you **do not need it** because your local machine can connect directly to your production MongoDB Atlas database and Filebase bucket:

1. Make sure `.env.local` on your PC holds the exact production `MONGODB_URI`, `FILEBASE_BUCKET=lms-mvp-files`, `FILEBASE_ACCESS_KEY`, `FILEBASE_SECRET_KEY`, and `FILEBASE_ENDPOINT=https://s3.filebase.io`.
2. Run once from your local project terminal:
   ```powershell
   npm run seed
   ```
3. Verify it prints:
   - `Comprehensive demo seed completed successfully!` with **zero** Filebase warnings.
4. **Security step for a public site:** Log in on your live Render URL using the seeded demo accounts and immediately change their passwords (or delete demo accounts and create real teacher/admin users):
   - Teacher: `teacher@edupulse.local` / `Teacher@123` → change password at `/teacher/settings`
   - Admin: `admin@edupulse.local` / `Admin@123` → change password at `/teacher/settings`
   - Student: `student@edupulse.local` / `Student@123` → change password at `/student/profile`

---

## 9. Live Smoke-Test Checklist

Verify every subsystem works on `https://<your-service>.onrender.com`:

- [ ] **Public pages**: `/`, `/about`, `/courses`, `/contact`, `/register` all load cleanly.
- [ ] **Login**: `/login` displays `"Sign in to EduPulse"` immediately (not stuck on a loading box).
- [ ] **Auth cookies & RBAC**: Signing in as Teacher redirects to `/teacher/dashboard`; opening `/student/dashboard` while logged in as Teacher redirects back to `/teacher/dashboard`.
- [ ] **Cloudinary image upload**: In `/teacher/classes` or `/teacher/subjects`, upload a small PNG/JPEG thumbnail and confirm it renders from `res.cloudinary.com`.
- [ ] **Filebase PDF upload & streaming**: In `/teacher/notes`, upload a PDF note (or open a seeded PDF note at `/student/notes`) and confirm the PDF loads in the viewer and downloads cleanly.
- [ ] **YouTube embed & Test engine**: Log in as Student (`student@edupulse.local`), watch a video lecture on `/student/videos`, start/resume a test on `/student/tests`, and check score calculation on `/student/results`.

---

## 10. Free Tier Quirks & Troubleshooting

1. **Cold Starts (~30–60 seconds after 15 minutes of inactivity)**
   - Render's Free tier spins down the container after 15 minutes with no requests. The first visitor after idle sees Render's loading page for ~30–60s while Next.js boots. That is normal behavior on the `$0` tier.
   - A single web service running continuously stays around ~720–744 hrs/month, within Render's 750 free monthly instance hours (do not run multiple heavy free services in the same Render workspace if you want all 750 hours for this app).
2. **Build Fails with `JavaScript heap out of memory` (Exit Code 137 / 134)**
   - Ensure `NODE_OPTIONS=--max-old-space-size=450` is set in Render **Environment**.
   - Click **Manual Deploy → Clear build cache & deploy**.
3. **Login fails or redirects weirdly (`UntrustedHost` in Render Logs)**
   - Check Render **Environment** for:
     - `AUTH_TRUST_HOST=true`
     - `AUTH_URL=https://<exact-render-domain>.onrender.com` (no trailing `/`, must be `https://`)
     - `NEXT_PUBLIC_APP_URL=https://<exact-render-domain>.onrender.com`
4. **`MongooseServerSelectionError` / Database Connection Timeout**
   - Verify MongoDB Atlas **Network Access** includes `0.0.0.0/0`.
   - Verify no `<` `>` brackets were accidentally left around the password in `MONGODB_URI`, and URL-encode any special password characters (`@`, `:`, `/`, `#`, `%`).
5. **PDFs fail with `The specified bucket does not exist`**
   - Verify `FILEBASE_ENDPOINT=https://s3.filebase.io` (`.io`, not `.com`) and `FILEBASE_BUCKET=lms-mvp-files`.
6. **In-memory rate limiting resets on sleep**
   - Login/registration rate limiting (`src/lib/utils/rate-limit.ts`) is in-memory; whenever Render puts the free instance to sleep or restarts it, rate-limit counters reset (expected on single-instance free hosting).
