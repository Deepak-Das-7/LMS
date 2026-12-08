# LMS MVP – Architecture & Development Progress

## 1. Proposed Architecture

- **Framework**: Next.js (App Router) + TypeScript + React Server Components (RSC) + Client Components only where interactive state is needed.
- **Database**: MongoDB with Mongoose ODM (`src/lib/db/connect.ts` cached connection singleton) and 12 normalized models with ObjectId references and compound indexes.
- **Authentication & RBAC**: Auth.js v5 (`next-auth`) with Credentials provider, `bcryptjs` password hashing, JWT session carrying `id`, `role` (`ADMIN | TEACHER | STUDENT`), and `status`. Server-side route/API guards (`requireAuth`, `requireRole`, `requireEnrollment`) validate permissions on every request.
- **Validation & API Layer**: Shared Zod schemas (`src/lib/validations/`) used on both client forms (`react-hook-form`) and REST API route handlers (`src/app/api/**`). Standardized JSON responses (`{ success, message, data, errors? }`) and in-memory rate limiting on auth/submission endpoints.
- **Service Layer**: Domain logic extracted into `src/services/` (academic structure, content management, file storage, test evaluation, analytics, notifications).
- **File Storage Adapters**: Cloud storage adapters in `src/lib/storage/`: Cloudinary (`cloudinary.ts`) for images (thumbnails, book covers, question images) and Filebase S3 (`filebase.ts`) for PDFs (notes and books), served through authenticated, enrollment-checked API routes (`/api/notes/[id]/file`, `/api/books/[id]/file`).
- **UI & Design**: Tailwind CSS + shadcn/ui + Lucide React + Recharts + TanStack Table + `next-themes` (Light/Dark theme). Responsive desktop sidebar + mobile drawer layouts.

---

## 2. Database Schema & Relationships (12 Models)

```text
User (ADMIN | TEACHER | STUDENT)
 ├──< Enrollment >── Class
 │                     ├──< Subject
 │                     │      └──< Chapter
 │                     │             ├──< Note (PDF | HTML)
 │                     │             └──< Video (YouTube embed)
 │                     ├──< Book (PDF, restricted/downloadable)
 │                     └──< Test >──< Question (MCQ | TRUE_FALSE | MULTI_SELECT)
 │                            └──< TestAttempt (server-scored, autosaved)
 └──< Notification (targeted by recipientId or classId)
```

1. **User**: `name`, `email` (unique), `passwordHash`, `role`, `phone`, `avatar`, `enrollmentNumber`, `status` (`ACTIVE|INACTIVE`), timestamps.
2. **Class**: `name`, `slug` (unique), `description`, `thumbnail`, `status`, `order`, `createdBy`, timestamps.
3. **Subject**: `name`, `slug`, `description`, `thumbnail`, `classId`, `status`, `order`, `createdBy`, timestamps.
4. **Chapter**: `title`, `description`, `order`, `classId`, `subjectId`, `isPublished`, `createdBy`, timestamps.
5. **Enrollment**: `studentId`, `classId`, `status`, `enrolledBy`, `completedVideos[]`, `completedNotes[]`, `enrolledAt`, timestamps.
6. **Note**: `title`, `description`, `type` (`PDF|HTML`), `htmlContent`, `fileKey`, `fileName`, `fileSize`, `mimeType`, `thumbnail`, `classId`, `subjectId`, `chapterId`, `isPublished`, `allowDownload`, `createdBy`, timestamps.
7. **Video**: `title`, `description`, `youtubeUrl`, `youtubeVideoId`, `thumbnail`, `sequence`, `duration`, `classId`, `subjectId`, `chapterId`, `isPublished`, `createdBy`, timestamps.
8. **Book**: `title`, `author`, `publisher`, `language`, `description`, `coverImage`, `fileKey`, `fileName`, `fileSize`, `mimeType`, `classId`, `subjectId`, `allowDownload`, `isRestricted`, `isPublished`, `createdBy`, timestamps.
9. **Question**: `questionText`, `questionImage`, `type` (`MCQ|TRUE_FALSE|MULTI_SELECT`), `options[]`, `correctAnswers[]` (server-only), `marks`, `negativeMarks`, `explanation`, `difficulty`, `classId`, `subjectId`, `chapterId`, `createdBy`, timestamps.
10. **Test**: `title`, `description`, `instructions`, `classId`, `subjectId`, `chapterIds[]`, `questionIds[]`, `totalMarks`, `passingMarks`, `durationMinutes`, `startDate`, `endDate`, `maxAttempts`, `enableNegativeMarking`, `shuffleQuestions`, `showResultsImmediately`, `allowAnswerReview`, `status`, `createdBy`, timestamps.
11. **TestAttempt**: `testId`, `studentId`, `attemptNumber`, `questionOrder[]`, `answers[]`, `status` (`IN_PROGRESS|SUBMITTED|AUTO_SUBMITTED`), `startedAt`, `expiresAt`, `submittedAt`, `timeTakenSeconds`, score breakdown fields, timestamps.
12. **Notification**: `recipientId`, `classId`, `type`, `title`, `message`, `link`, `readBy[]`, `createdBy`, timestamps.

---

## 3. Project Folder Structure

```text
src/
  app/
    (public)/           # /, /about, /courses, /contact
    (auth)/             # /login, /register
    (student)/student/  # dashboard, classes, subjects, chapters, notes, videos, books, tests, results, profile, settings
    (teacher)/teacher/  # dashboard, students, classes, subjects, chapters, notes, videos, books, tests, questions, results, settings
    api/                # REST endpoints + NextAuth handler
  components/
    ui/                 # shadcn/ui primitives
    common/             # theme toggle, pagination, empty/error states, confirm dialog, file uploader
    layout/             # public navbar/footer, dashboard sidebar, topbar, mobile drawer
    dashboard/          # charts, stat cards, recent activity
    forms/              # reusable validated forms
    tables/             # TanStack tables
    learning/           # PDF reader, YouTube embed player, HTML note viewer
    test/               # timer, question palette, attempt workspace, result review
  lib/
    db/                 # connect.ts, env validation
    auth/               # auth.config.ts, auth.ts, rbac.ts
    validations/        # Zod schemas per domain
    storage/            # Cloudinary (images) & Filebase S3 (PDFs) storage adapters
    utils/              # api-response, rate-limit, youtube, cn, pagination
  models/               # 12 Mongoose schemas
  services/             # business logic per module
  types/                # TypeScript & NextAuth module augmentations
  constants/            # roles, enums, navigation items
  config/               # site & upload configuration
```

---

## 4. Phase-Wise Implementation Plan

- [x] **Phase 1 – Foundation**: Project setup, Tailwind/shadcn/ui, env config, MongoDB connection, 12 Mongoose models, Auth.js v5 + RBAC, rate limiting, public pages (`/`, `/about`, `/courses`, `/contact`, `/login`, `/register`), student & teacher dashboard shells, theme toggle, seed script.
- [x] **Phase 2 – Academic Structure**: Class, Subject, Chapter CRUD + reordering + publish toggles, Student Management + Enrollment assignment/removal, Student browsing (`/student/classes`, `/student/subjects/[id]`, `/student/chapters/[id]`).
- [x] **Phase 3 – Learning Content**: Cloud file storage (Cloudinary for images, Filebase S3 for PDFs), access-controlled PDF streaming, Notes (PDF & HTML), YouTube Video Lectures (URL validation, embed player, completion tracking), Books management (restricted/download controls), Student learning views + search/filtering.
- [x] **Phase 4 – Online Test Series**: Question Bank (MCQ, True/False, Multiple Select), Test builder & configuration, Student Test Engine (server-validated availability & attempt limits, question shuffling, autosave, countdown timer, page-refresh recovery, auto-submit, server-side scoring & negative marking), Result analytics & answer review.
- [x] **Phase 5 – Dashboard, Notifications & Finalization**: Teacher & Student analytics charts (Recharts), In-app Notifications, Profile & Password management, Server-side pagination & filtering audit, Security & RBAC verification, End-to-end tests, README & deployment docs.

---

## Phase Log

- **Phase 1 Completed (2026-12-03)**: Scaffolded Next.js 16 + TypeScript + Tailwind v4, installed dependencies, configured `.env.example`/`.env.local`, implemented `connectDB` and all 12 Mongoose models, implemented Auth.js v5 (`next-auth@beta`) with `bcryptjs` + RBAC + Next.js 16 `proxy.ts`, built shadcn/ui primitives, public website (`/`, `/about`, `/courses`, `/contact`), `/login` & `/register`, teacher/student dashboard layouts & overview pages, and verified `npm run seed` and `npm run build` cleanly.
- **Phase 2 Started (2026-12-03)**: Implementing Classes, Subjects, Chapters, Student Management, Enrollments, and Student academic browsing.
- **Phase 2 Completed (2026-12-03)**: Built all academic & enrollment APIs (`/api/classes`, `/api/subjects`, `/api/chapters`, `/api/chapters/reorder`, `/api/students`, `/api/enrollments`), Teacher management portals, and Student class/subject/chapter browsing pages. Verified `tsc --noEmit` and `next build` cleanly.
- **Phase 3 Started (2026-12-03)**: Implementing `StorageProvider`, secure file streaming, Notes, Video Lectures, and Books.
- **Phase 3 Completed (2026-12-03)**: Implemented `LocalStorageProvider` outside `public/`, `/api/uploads`, access-controlled PDF/image streaming, Notes (PDF & HTML), YouTube Video Lectures with completion tracking, and Books management with restricted/download controls across Teacher & Student portals. Verified `tsc --noEmit` and `next build` cleanly.
- **Phase 4 Started (2026-12-03)**: Implementing Question Bank, Test Series, server-side evaluation engine, and Student Test Interface.
- **Phase 4 Completed (2026-12-04)**: Completed Question Bank (MCQ, True/False, Multiple Select), Test Series builder & preview, server-side evaluation engine with negative marking, autosave, refresh recovery, countdown auto-submit, Teacher Results viewer, and Student Test/Result Review portals. Fixed Zod v4 `.partial()` refinement schema and TypeScript checks; verified `next build` cleanly.
- **Phase 5 Started (2026-12-04)**: Implementing Recharts analytics, interactive notifications, profile/password management, end-to-end verification, and documentation.
- **Phase 5 Completed (2026-12-04)**: Added Recharts analytics charts on Teacher & Student dashboards, interactive `/api/notifications` + `NotificationsPanel`, `/api/profile` + `/student/profile` + `/teacher/settings`, and complete `README.md`. Resolved all ESLint, TypeScript, and Next.js 16 production build checks (`npm run lint`, `tsc --noEmit`, `npm run build` all exited 0) and passed live end-to-end workflow + RBAC security tests against `next start` and MongoDB.
- **Post-Audit Polish & Design Upgrade (2026-12-04)**: Added `/student/subjects`, `/student/progress`, `/student/settings`, `/teacher/profile`, `loading.tsx`/`error.tsx` boundaries, login rate limiting, thumbnail uploads across Classes/Subjects/Notes, chapter tagging & filtering in Test Builder, TanStack Table v8 `DataTable` in Teacher Results, and redesigned the Public landing/contact/login pages and grouped Dashboard Shell + welcome banners.
- **Cloud Storage Migration (2026-12-04)**: Removed local filesystem upload storage completely and migrated images to Cloudinary (`CLOUDINARY_*`) and PDFs to Filebase S3 (`FILEBASE_*`), including automatic cleanup of replaced/deleted assets.
- **Mobile Responsiveness Pass (2026-12-06)**: Made all public, auth, student, and teacher screens responsive across 360px–768px screens (slide-over navigation drawer, 16px/44px+ mobile touch inputs, stacked/scrollable tables, responsive grids/charts) while preserving desktop layouts.
- **Multi-Organization (Multi-Tenant) Architecture (2026-12-07)**: Added `Organization` model (`slug`, `customDomain`, branding, `plan`, `status`, `settings`), `SUPER_ADMIN` + `ADMIN` org hierarchy, compound `organizationId` tenant indexes across all 12 domain models, strict RBAC & session/header/cookie/slug tenant resolution (`resolvePublicOrganization`, `requireOrgContext`, `src/proxy.ts`), tenant-namespaced Cloudinary/Filebase storage paths, `/api/organizations` + `/api/organizations/switch`, `/org/[orgSlug]` public landing pages, self-serve registration ("Join Organization" / "Create Organization"), Organization Settings UI + Super Admin tenant switcher, and multi-tenant seeding (`Apex Academy` + `Summit Institute`).
