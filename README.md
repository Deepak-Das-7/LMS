# EduPulse LMS — Learning Management System (MVP)

A full-stack, responsive Learning Management System built with **Next.js 16 (App Router)**, **TypeScript**, **MongoDB + Mongoose**, **Tailwind CSS + shadcn/ui**, and **Auth.js v5 (`next-auth`)**.

## Key Features

### Public Website
- **Home (`/`)**, **About (`/about`)**, **Courses (`/courses`)**, **Contact (`/contact`)**
- **Student Registration (`/register`)** with optional class enrollment
- **Unified Login (`/login`)** for Teachers, Admins, and Students with role-based redirection
- Light and dark theme support

### Teacher / Admin Portal (`/teacher/*`)
- **Dashboard (`/teacher/dashboard`)**: Platform KPIs, student performance chart (Recharts), recent registrations, and test submissions
- **Class Management (`/teacher/classes`)**: Create, edit, activate/deactivate, search, paginate, and delete classes
- **Subject Management (`/teacher/subjects`)**: Assign subjects to classes and manage active status
- **Chapter Management (`/teacher/chapters`)**: Create chapters, reorder sequence, and toggle publish status
- **Student Management (`/teacher/students`)**: Search/filter students, activate/deactivate accounts, assign/remove class enrollments, and view detailed student profiles & test history
- **Notes Management (`/teacher/notes`)**: Upload PDF notes (stored securely in Filebase S3) or author sanitized HTML notes, preview PDFs, and toggle download permissions
- **Video Lecture Management (`/teacher/videos`)**: Add YouTube links with automatic video ID validation, thumbnails, sequence ordering, and embed preview
- **Books Management (`/teacher/books`)**: Upload textbook PDFs and covers with copyright restriction (`Read Only` vs `Downloadable`)
- **Question Bank (`/teacher/questions`)**: Create MCQs, True/False, and Multiple Select questions with optional images, marks, negative marks, and explanations
- **Test Series (`/teacher/tests`)**: Assemble timed tests with scheduling windows, attempt limits, question shuffling, negative marking, and test preview
- **Results & Analytics (`/teacher/results`)**: Review student attempts, scores, and detailed answer breakdowns
- **Settings (`/teacher/settings`)**: Profile updates, password changes, and storage configuration overview

### Student Portal (`/student/*`)
- **Dashboard (`/student/dashboard`)**: Enrolled classes, completion progress bar, test score trend chart, recent materials, upcoming tests, and interactive in-app notifications
- **Academic Browsing (`/student/classes`)**: Class → Subject → Chapter navigation strictly scoped to enrolled classes and published content
- **Study Notes (`/student/notes`)**: Search/filter notes, view PDFs inline or read HTML notes, download permitted PDFs, and track completion
- **Video Lectures (`/student/videos`)**: Chapter-wise YouTube embed player with playlist navigation and completion tracking
- **Books Library (`/student/books`)**: Read reference books inline and download when permitted
- **Online Test Series (`/student/tests`)**: View test rules/windows, attempt timed tests with autosave, question palette, review flagging, page-refresh recovery, and automatic submission on timeout
- **Test Results (`/student/results`)**: Server-calculated score summary and question-by-question answer review
- **Profile & Settings (`/student/profile`)**: Update profile info and change password

---

## Tech Stack

- **Framework**: Next.js 16.5 (App Router, Server Components, Route Handlers, `proxy.ts`)
- **Language**: TypeScript (strict mode)
- **Database**: MongoDB + Mongoose ODM (12 normalized models)
- **Authentication**: Auth.js v5 (`next-auth@beta`) with Credentials + `bcryptjs`
- **Validation**: Zod + React Hook Form
- **UI**: Tailwind CSS v4 + shadcn/ui (Radix UI) + Lucide Icons + Recharts + Sonner

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/lms_mvp
AUTH_SECRET=replace-with-a-secure-random-32-char-secret
AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

FILEBASE_BUCKET=your_filebase_bucket
FILEBASE_ACCESS_KEY=your_filebase_access_key
FILEBASE_SECRET_KEY=your_filebase_secret_key
FILEBASE_ENDPOINT=https://s3.filebase.io

MAX_PDF_SIZE_MB=25
MAX_IMAGE_SIZE_MB=5
```

> **Note**: Missing `MONGODB_URI` or `AUTH_SECRET` fails safely at runtime with a clear configuration error.

### AI Gateway, Multi-Key Pools & Quota-Bucket Configuration

All AI calls across **Gemini, Groq, OpenRouter, Pollinations, Edge TTS, YouTube Data API, Hugging Face, and HeyGen** route through a single centralized gateway (`src/lib/ai/gateway.ts`).

- **Multiple keys per provider** (backward-compatible with singular env vars):
  ```env
  GEMINI_API_KEYS=key1,key2,key3       # falls back to GEMINI_API_KEY
  GROQ_API_KEYS=key1,key2              # falls back to GROQ_API_KEY
  OPENROUTER_API_KEYS=key1,key2        # falls back to OPENROUTER_API_KEY
  YOUTUBE_API_KEYS=key1,key2           # falls back to YOUTUBE_API_KEY
  HF_TOKENS=tok1,tok2                  # falls back to HF_TOKEN
  HEYGEN_API_KEYS=key1,key2            # falls back to HEYGEN_API_KEY
  ```
- **Quota-bucket grouping** (keys on the same billing project/account share RPM/TPM/RPD rather than bypassing shared limits):
  ```env
  GEMINI_KEY_GROUPS=projA,projA,projB  # positional list, or '{"0":"projA","1":"projA","2":"projB"}'
  ```
- **Concurrency, retries, timeouts & daily org budgets**:
  - Global queue & concurrency cap: `AI_CONCURRENCY_CAP=2`, `AI_MAX_QUEUE_WAIT_MS=45000`, `AI_REQUEST_TIMEOUT_MS=35000`, `AI_MAX_RETRIES=3`, `AI_RETRY_BASE_MS=500`, `AI_RETRY_MAX_MS=8000`
  - Per-provider bucket limits can be tuned with `AI_<PROVIDER>_RPM`, `AI_<PROVIDER>_TPM`, `AI_<PROVIDER>_RPD`, `AI_<PROVIDER>_CONCURRENCY` (e.g. `AI_GEMINI_RPM=15`, `AI_GROQ_TPM=6000`), or `AI_PROVIDER_LIMITS_JSON`.
  - Atomic MongoDB per-org daily caps checked before dispatch: `AI_DAILY_ORG_REQUEST_LIMIT=120`, `AI_DAILY_ORG_TOKEN_LIMIT=250000`.
  - Staff observability endpoint: `GET /api/ai/providers/health` (and `POST /api/ai/providers/reset`).
  - Run AI gateway unit tests: `npm run test:ai`.

---

## Database Setup & Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Ensure MongoDB is running locally** (or point `MONGODB_URI` to MongoDB Atlas).

3. **Seed demo data** (optional but recommended for quick testing):
   ```bash
   npm run seed
   ```
   Demo accounts created by the seed script:
   - **Teacher**: `teacher@edupulse.local` / `Teacher@123`
   - **Admin**: `admin@edupulse.local` / `Admin@123`
   - **Student**: `student@edupulse.local` / `Student@123`

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

5. **Typecheck, Lint, and Production Build**:
   ```bash
   npx next typegen
   npx tsc --noEmit
   npm run lint
   npm run build
   npm start
   ```

---

## Deployment Notes

- Set `MONGODB_URI`, `AUTH_SECRET` (generated via `npx auth secret` or `openssl rand -base64 32`), `AUTH_URL`, and `NEXT_PUBLIC_APP_URL` in your hosting environment.
- Set `MONGODB_URI`, `AUTH_SECRET` (generated via `npx auth secret` or `openssl rand -base64 32`), `AUTH_URL`, `NEXT_PUBLIC_APP_URL`, Cloudinary (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`), and Filebase (`FILEBASE_BUCKET`, `FILEBASE_ACCESS_KEY`, `FILEBASE_SECRET_KEY`, `FILEBASE_ENDPOINT`) in your hosting environment.
- Ensure Node.js 20.9+ runtime (Next.js 16 `proxy.ts` runs on the Node.js runtime).
