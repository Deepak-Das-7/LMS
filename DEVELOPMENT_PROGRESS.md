# EduPulse LMS – Multi-Tenant Architecture & Development Progress

## 1. Platform Architecture

- **Framework**: Next.js 16 (App Router + Turbopack + `src/proxy.ts`) + TypeScript + React Server Components (RSC) + Client Components for interactive workflows.
- **Database**: MongoDB with Mongoose ODM (`src/lib/db/connect.ts` cached connection singleton) and 22 tenant-scoped Mongoose models with `organizationId` compound indexes (`src/models/*`).
- **Multi-Tenancy & Tenant Resolution**: `Organization` workspace isolation (`src/lib/tenant/resolve-org.ts`, `src/services/organization.ts`) via active session `organizationId`, `x-org-slug` header, `lms_org_slug` cookie, URL `?org=` query parameters, and `/org/[orgSlug]` dedicated portals.
- **Authentication & RBAC**: Auth.js v5 (`next-auth`) with Credentials provider, `bcryptjs` password hashing, and JWT/Session payload storing `id`, `role` (`SUPER_ADMIN | ADMIN | TEACHER | STUDENT`), `status`, `image`, and active organization metadata (`organizationId`, `organizationSlug`, `organizationName`, `organizationLogo`, `organizationPrimaryColor`, `organizationPlan`). Server guards (`requireAuth`, `requireRole`, `requireOrgAdmin`, `requirePageRole`, `requireClassAccess`, `requireEnrollment`) verify ownership on every page and API route.
- **Validation & API Layer**: Shared Zod schemas (`src/lib/validations/`) across client forms and REST API route handlers (`src/app/api/**`), returning standardized JSON envelopes (`{ success, message, data, errors?, meta? }`) with in-memory rate limiting on auth, contact inquiries, and test submissions.
- **Cloud Storage Adapters**: Storage adapters in `src/lib/storage/`: Cloudinary (`cloudinary.ts`, `cloudinary-images.ts`) for images (class/subject/note thumbnails, book covers, question diagrams, org logos/favicons, user avatars) and Filebase S3 (`filebase.ts`) for PDFs (notes and books), namespaced per organization and served via authenticated, enrollment-checked routes (`/api/notes/[id]/file`, `/api/books/[id]/file`).
- **UI & Design**: Tailwind CSS v4 + shadcn/ui + Lucide React + Recharts + TanStack Table + `next-themes` (Light/Dark theme). Dual responsive layouts: high-density horizontal clickable media cards + slide-over navigation drawer on mobile (`< 768px`), and `3–4` card grids (`lg:grid-cols-3 xl:grid-cols-4`) + switchable `Cards / Table` desktop views inside a `max-w-[1480px]` laptop shell (`src/components/layout/dashboard-shell.tsx`).

---

## 2. Database Schema & Relationships (22 Models)

```text
Organization (multi-tenant workspace, slug, customDomain, branding, plan, status, settings)
 ├──< User (SUPER_ADMIN | ADMIN | TEACHER | STUDENT; unique per org email & enrollmentNumber)
 ├──< Enrollment >── Class (unique per org slug)
 │                     ├──< Subject
 │                     │      └──< Chapter
 │                     │             ├──< Note (PDF | HTML) ──< NoteAnnotation (CLASS | PRIVATE, pinned, helpfulBy)
 │                     │             └──< Video (YouTube embed)
 │                     ├──< Book (PDF, restricted/downloadable)
 │                     ├──< Test >──< Question (MCQ | TRUE_FALSE | MULTI_SELECT)
 │                     │                └──< TestAttempt (server-scored, autosaved)
 │                     └──< LiveQuizSession (SSE room, join code, speed+streak leaderboard)
 ├──< Bookmark (studentId × NOTE | VIDEO | BOOK)
 ├──< Flashcard (studentId, SM-2 ease/interval/repetitions/lapses/nextReviewAt)
 ├──< TutorSession (studentId, scoped subject/chapter, RAG messages + citations)
 └──< Notification (scoped by recipientId, classId, or org-wide broadcast)
```

1. **Organization**: `name`, `slug` (unique), `customDomain` (unique sparse), `logo`, `favicon`, `primaryColor`, `secondaryColor`, `contactEmail`, `phone`, `address`, `plan` (`FREE|PRO|ENTERPRISE`), `status` (`ACTIVE|SUSPENDED|PENDING`), `settings` (`allowSelfRegistration`, `defaultEnrollmentStatus`, `maxStudents`, `maxTeachers`), `ownerId`, `createdBy`, timestamps.
2. **User**: `organizationId`, `name`, `{ organizationId, email }` unique, `passwordHash`, `role`, `phone`, `avatar`, `{ organizationId, enrollmentNumber }` unique sparse, `status` (`ACTIVE|INACTIVE`), timestamps.
3. **Class**: `organizationId`, `name`, `{ organizationId, slug }` unique, `description`, `thumbnail`, `status`, `order`, `createdBy`, timestamps.
4. **Subject**: `organizationId`, `name`, `{ organizationId, slug }` unique, `description`, `thumbnail`, `classId`, `status`, `order`, `createdBy`, timestamps.
5. **Chapter**: `organizationId`, `title`, `description`, `order`, `classId`, `subjectId`, `isPublished`, `createdBy`, timestamps.
6. **Enrollment**: `organizationId`, `{ organizationId, studentId, classId }` unique, `status` (`ACTIVE|SUSPENDED|COMPLETED`), `enrolledBy`, `completedVideos[]`, `completedNotes[]`, `enrolledAt`, timestamps.
7. **Note**: `organizationId`, `title`, `description`, `type` (`PDF|HTML`), `htmlContent`, `fileKey`, `fileName`, `fileSize`, `mimeType`, `thumbnail`, `classId`, `subjectId`, `chapterId`, `isPublished`, `allowDownload`, `createdBy`, timestamps.
8. **Video**: `organizationId`, `title`, `description`, `youtubeUrl`, `youtubeVideoId`, `thumbnail`, `sequence`, `duration`, `classId`, `subjectId`, `chapterId`, `isPublished`, `createdBy`, timestamps.
9. **Book**: `organizationId`, `title`, `author`, `publisher`, `language`, `description`, `coverImage`, `fileKey`, `fileName`, `fileSize`, `mimeType`, `classId`, `subjectId`, `allowDownload`, `isRestricted`, `isPublished`, `createdBy`, timestamps.
10. **Bookmark**: `organizationId`, `{ organizationId, studentId, itemType, itemId }` unique (`NOTE|VIDEO|BOOK`), timestamps.
11. **Question**: `organizationId`, `questionText`, `questionImage`, `type` (`MCQ|TRUE_FALSE|MULTI_SELECT`), `options[]`, `correctAnswers[]` (server-only), `marks`, `negativeMarks`, `explanation`, `difficulty`, `classId`, `subjectId`, `chapterId`, `createdBy`, timestamps.
12. **Test**: `organizationId`, `title`, `description`, `instructions`, `classId`, `subjectId`, `chapterIds[]`, `questionIds[]`, `totalMarks`, `passingMarks`, `durationMinutes`, `startDate`, `endDate`, `maxAttempts`, `enableNegativeMarking`, `shuffleQuestions`, `showResultsImmediately`, `allowAnswerReview`, `status` (`DRAFT|PUBLISHED|ARCHIVED`), `createdBy`, timestamps.
13. **TestAttempt**: `organizationId`, `testId`, `studentId`, `attemptNumber`, `questionOrder[]`, `answers[]`, `status` (`IN_PROGRESS|SUBMITTED|AUTO_SUBMITTED`), `startedAt`, `expiresAt`, `submittedAt`, `timeTakenSeconds`, score & accuracy breakdown fields, timestamps.
14. **Notification**: `organizationId`, `recipientId`, `classId`, `type` (`NOTE|VIDEO|BOOK|TEST|RESULT|SYSTEM`), `title`, `message`, `link`, `readBy[]`, `createdBy`, timestamps.
15. **TutorSession**: `organizationId`, `studentId`, `title`, `subjectId?`, `chapterId?`, `messages[]` (`role`, `content`, `citations[]` pointing to `NOTE|QUESTION`), timestamps.
16. **Flashcard**: `organizationId`, `studentId`, `front`, `back`, `sourceType` (`MANUAL|NOTE|WRONG_ANSWER`), `sourceId?`, `subjectId?`, `chapterId?`, `easeFactor`, `intervalDays`, `repetitions`, `lapses`, `nextReviewAt`, `lastReviewedAt?`, timestamps.
17. **LiveQuizSession**: `organizationId`, `code` (unique uppercase), `title`, `classId`, `subjectId?`, `testId?`, `hostId`, `questionIds[]`, `questionDurationSeconds`, `status` (`LOBBY|ACTIVE|QUESTION_ENDED|FINISHED`), `currentQuestionIndex`, `questionStartedAt?`, `participants[]`, timestamps.
18. **NoteAnnotation**: `organizationId`, `noteId`, `classId`, `authorId`, `authorName`, `authorRole`, `quote?`, `noteText`, `color` (`amber|sky|emerald|rose`), `visibility` (`CLASS|PRIVATE`), `isPinned`, `helpfulBy[]`, timestamps.
19. **AIContentJob**: `organizationId`, `status` (`QUEUED|RUNNING|DONE|FAILED|CANCELLED`), `input`, `step`, `progress`, `generatedPayload`, `provider`, `model`, `tokenUsage`, `error`, `idempotencyKey`, `reviewedBy?`, `publishedArtifacts?`, `createdBy`, timestamps.
20. **AIQuotaUsage**: `organizationId`, `dateKey` (`YYYY-MM-DD`), `totalRequests`, `totalTokens`, `byProvider`, timestamps (enforces daily per-org AI budget fail-closed).
21. **AICache**: `cacheKey` (SHA-256 unique), `task`, `provider`, `model`, `payload`, TTL `expiresAt` index.
22. **AIAuditLog**: `organizationId`, `actorId?`, `actorRole`, `action`, `provider`, `model`, `targetType?`, `targetId?`, `tokensUsed`, `latencyMs`, `success`, `cached`, `detail?`, `createdAt`.

---

## 3. Project Folder Structure

```text
src/
  app/
    (public)/           # /, /about, /courses, /contact
    org/[orgSlug]/      # Tenant-specific public course & onboarding portals
    (auth)/             # /login, /register (org join & org creation onboarding)
    (student)/student/  # dashboard, classes, subjects, chapters, notes, videos, books, bookmarks,
                        # ai-tutor, flashcards, study-planner, practice, live-quiz, tests, results, progress, notifications, profile, settings
    (teacher)/teacher/  # dashboard, notifications, students, students/[studentId], classes, subjects,
                        # chapters, notes, videos, books, questions, tests, live-quiz, ai-studio, ai-tutor, results, analytics, profile, settings
    api/                # REST & SSE endpoints (ai/content-jobs (+ /batch, /batch-publish), ai/syllabus-discover, ai/quiz-generator,
                        # ai/notes/[id]/transform, ai/study-planner, ai/lesson-planner, ai/test-insights, ai/tts, ai/stt,
                        # ai-tutor, analytics/teacher, attempts, auth, bookmarks, books, chapters, classes,
                        # contact, enrollments (+ /self), flashcards (+ /generate, /[id]/review),
                        # live-quiz (+ /[code]/stream), notes (+ /[id]/annotations), notifications,
                        # organizations (+ /switch), practice (+ /adaptive), profile, questions, search,
                        # staff, students, subjects, tests, uploads, videos)
  components/
    ui/                 # shadcn/ui primitives
    common/             # theme toggle, pagination, empty/error states, confirm dialog, file uploader, stat cards
    layout/             # public navbar/footer, dashboard shell (⌘K jump), laptop study tools (Focus clock + Quick Create)
    dashboard/          # Recharts analytics & progress charts
    public/             # searchable/expandable public syllabus catalog
    forms/              # contact, login (demo org fill), and onboarding register forms
    tables/             # TanStack DataTable wrapper
    live-quiz/          # Shared host + student real-time SSE Live Quiz Arena (`live-quiz-arena.tsx`)
    learning/           # Note viewer (TOC, font sizing, focus/zen mode, bookmark, flashcard extract, AI Simplify/Translate, AI tutor link, collaborative annotations)
    student/            # ai-tutor-chat (+ TTS & Hint Mode), flashcards-deck, study-planner-view, bookmark button, bookmarks view, practice playground (+ adaptive coach + AI Quiz gen),
                        # self-enroll button, progress dashboard + milestone badges, notifications inbox, browsers
    teacher/            # ai-content-studio (+ Lesson Planner), analytics-v2 dashboard (+ AI Test Insights), CRUD managers, CSV export, announcements, student actions, results, org settings
    test/               # timer, question palette, autosaved attempt runner, result review
  lib/
    ai/                 # router.ts (multi-provider fallback, circuit breaker, concurrency cap, quota, cache, audit), guardrails.ts, types.ts, providers/ (llm, image, tts, web-research, youtube)
    db/                 # connect.ts
    auth/               # auth.ts, rbac.ts
    tenant/             # resolve-org.ts
    validations/        # Zod schemas (academic, auth, content, organization, test)
    storage/            # Cloudinary (images) & Filebase S3 (PDFs) storage adapters
    utils/              # api-response, cn, csv, pagination, rate-limit, sanitize, slug, youtube
  models/               # 22 Mongoose schemas + model barrel index (`ensureModelsRegistered`)
  services/             # domain services (adaptive-practice, ai-content-publish, ai-content-studio, ai-syllabus-discover, analytics, live-quiz, organization, spaced-repetition, test-engine, tutor-rag)
  scripts/              # seed.ts, seed_class1..12.ts, data/class1..12/, lib/pdf-builder.ts, lib/seed-runner.ts
  types/                # TypeScript & NextAuth module augmentations
  constants/            # roles, enums, cookies/headers
  config/               # env validation, site nav, upload config
```

---

## 4. Feature & Milestone Checklist

- [x] **Phase 1 – Foundation**: Next.js 16 App Router setup, Tailwind v4/shadcn/ui, env config, MongoDB connection, base Mongoose models, Auth.js v5 + RBAC, rate limiting, public pages (`/`, `/about`, `/courses`, `/contact`, `/login`, `/register`), student & teacher shells, dark/light theme.
- [x] **Phase 2 – Academic Structure**: Class, Subject, Chapter CRUD + reordering + publish toggles, Student Management + Enrollment approvals/removal, Student class/subject/chapter browsing.
- [x] **Phase 3 – Learning Content**: Cloud file storage (Cloudinary for images, Filebase S3 for PDFs), access-controlled PDF streaming, Notes (PDF & rich HTML), YouTube Video Lectures with completion tracking, Books management, Student search/filtering.
- [x] **Phase 4 – Online Test Series**: Question Bank (MCQ, True/False, Multi-Select, image diagrams), Test builder & preview, Student Test Engine (window validation, attempt limits, shuffle, autosave, refresh recovery, countdown auto-submit, negative marking), Result analytics & solution review.
- [x] **Phase 5 – Dashboard, Notifications & Finalization**: Recharts analytics, interactive Notifications, Profile & Password settings, server-side pagination, RBAC security verification, `README.md`.
- [x] **Phase 6 – Cloud Storage & Mobile Experience**: Complete Cloudinary + Filebase S3 migration and high-density compact mobile UI (`max-md:` horizontal media-object cards, slide-over drawer, sticky headers, accessible touch targets).
- [x] **Phase 7 – Multi-Tenant Platform & NCERT Class 1–12 Content**: `Organization` model, strict `organizationId` tenant isolation across all schemas/APIs/services/storage, `/org/[orgSlug]` & switcher flows, Organization/Staff Admin settings, and modular NCERT CBSE Classes 1–12 seed content & question banks.
- [x] **Phase 8 – Full-Stack Parity, Laptop 3–4 Card UI & Interactive Learning Tools**: Staff announcement composer, student self-enrollment, contact inquiry delivery, avatar uploads, teacher Action Center + Top Performers + CSV exports + Cards/Table switcher, student Practice Quiz Playground, Bookmarks Hub, Focus Timer, and Achievement Milestones.
- [x] **Phase 9 – Next-Gen Learning & Analytics Suite (7 Features)**: Grounded AI Study Tutor (RAG + optional `GEMINI_API_KEY` + clickable citations), SM-2 Spaced Repetition Flashcards (auto-extracted from Notes & wrong test answers), SSE Real-Time Live Quiz Arena, Adaptive Weak-Topic Practice Coach, Global `⌘K` Multi-Entity Search (`/api/search`), Collaborative Note Annotations, and Teacher Analytics 2.0 (Retention Funnel, Chapter Accuracy Heatmap & Psychometric Discrimination Index `D`).
- [x] **Phase 10 – Multi-Provider Free-Tier AI Stack, AI Content Studio & AI Pedagogy Suite**: Zero-card free-tier AI Router (`gemini` → `groq` → `openrouter :free`, Pollinations/HuggingFace diagrams, Edge TTS/HeyGen Voice Turbo, YouTube Data API cache), per-org daily quotas & circuit breakers, `/teacher/ai-studio` async 6-step chapter generator with 5-tab review-before-publish workflow, upgraded cosine-embedding RAG AI Tutor (`/student/ai-tutor` + `/teacher/ai-tutor`, per-class toggle, `IN_PROGRESS` test hint lock, prompt-injection guards, experimental TTS), AI Quiz Generator, AI Flashcards distillation, AI Study Planner (`/student/study-planner`), AI Note Simplify/Translate, AI Lesson Planner, and AI Test Insights.

---

## Phase Log

- **Phase 1 Completed (2026-12-03)**: Scaffolded Next.js 16 + TypeScript + Tailwind v4, configured `.env.example`/`.env.local`, implemented `connectDB`, Mongoose models, Auth.js v5 (`next-auth`) + RBAC + Next.js 16 `src/proxy.ts`, shadcn/ui primitives, public website (`/`, `/about`, `/courses`, `/contact`), `/login` & `/register`, teacher/student shells, and verified seed + build cleanly.
- **Phase 2 Completed (2026-12-03)**: Built academic & enrollment APIs (`/api/classes`, `/api/subjects`, `/api/chapters`, `/api/chapters/reorder`, `/api/students`, `/api/enrollments`), Teacher management portals, and Student class/subject/chapter browsing pages.
- **Phase 3 Completed (2026-12-03)**: Built `/api/uploads`, access-controlled PDF/image streaming, Notes (PDF & HTML), YouTube Video Lectures with completion tracking, and Books management across Teacher & Student portals.
- **Phase 4 Completed (2026-12-04)**: Built Question Bank (MCQ, True/False, Multi-Select), Test Series builder & preview, server-side scoring engine with negative marking, autosave, refresh recovery, countdown auto-submit, Teacher Results viewer, and Student Test/Result Review portals.
- **Phase 5 Completed (2026-12-04)**: Added Recharts analytics charts on Teacher & Student dashboards, `/api/notifications` + `NotificationsPanel`, `/api/profile` + settings pages, and verified lint/typecheck/production build and RBAC tests.
- **Post-Audit Polish & Design Upgrade (2026-12-04)**: Added `/student/subjects`, `/student/progress`, `/student/settings`, `/teacher/profile`, `loading.tsx`/`error.tsx` boundaries, login rate limiting, thumbnail uploads across Classes/Subjects/Notes, chapter tagging in Test Builder, TanStack Table v8 `DataTable` in Teacher Results, and grouped Dashboard Shell banners.
- **Cloud Storage Migration (2026-12-04)**: Migrated image assets to Cloudinary (`CLOUDINARY_*`) and PDFs to Filebase S3 (`FILEBASE_*`) with cleanup of replaced/deleted objects.
- **Multi-Organization (Multi-Tenant) Refactor (2026-12-07)**: Added `Organization` model (`slug`, `customDomain`, branding, `plan`, `status`, `settings`), `SUPER_ADMIN` + `ADMIN` role hierarchy, compound `organizationId` indexes across all models, session/header/cookie/slug tenant resolution (`resolvePublicOrganization`, `requireOrgContext`, `src/proxy.ts`), tenant-namespaced Cloudinary/Filebase storage keys, `/api/organizations`, `/api/organizations/switch`, `/org/[orgSlug]`, dual-mode onboarding on `/register`, Organization Settings UI, and multi-tenant demo seeding.
- **NCERT CBSE Classes 1–12 Seed Expansion (2026-12-12)**: Populated comprehensive, idempotent Class 1–12 NCERT CBSE curriculum modules (`src/scripts/seed_class1.ts`–`seed_class12.ts` & `src/scripts/data/class1`–`class12/`), chapters, study notes, video references, handbooks/books, practice questions, and sample tests.
- **Compact High-Density Mobile Redesign (2026-12-15)**: Redesigned `< 768px` mobile views into compact horizontal photo-left/content-right clickable cards (`line-clamp` truncation, zero conflicting nested targets, dense KPI grids, mobile drawer, scrollable tabs, Lucide visual scanning icons) while leaving desktop layouts intact.
- **End-to-End Parity & UX Upgrades (2026-12-15)**:
  - **APIs**: Added `POST/DELETE /api/notifications` (targeted broadcasts & cleanup), `/api/enrollments/self`, `/api/contact`, `/api/staff` & `/api/staff/[id]` (Org Admin roster + teacher quota checks), `?enrollmentStatus` filtering in `/api/students`, `?search`/`?passed`/`?withSummary=1` aggregation in `/api/attempts`, and `"avatars"` upload support in `/api/uploads`.
  - **Portals**: Added public org switcher, searchable course catalog cards, avatar upload synced to session `image`, student self-enrollment & full notifications inbox (`/student/notifications`), dashboard `⌘K` Quick Jump + dynamic breadcrumbs, `showResultsImmediately` & published-ID completion accuracy fixes, Teacher Control Center Action Center cards, interactive student profile management (`/teacher/students/[studentId]`), expanded curriculum filters/drilldowns across all teacher managers, and Org Admin Staff Roster + custom domain/favicon/quota settings.
- **Laptop 3–4 Card Layouts & Interactive Features (2026-12-16)**:
  - **Laptop Grid & Shell**: Widened dashboard container (`max-w-[1480px]`), upgraded Public/Student/Teacher card grids to `3–4` cards per row (`md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`), turned Student Subject chapters into 3–4 column laptop cards, added desktop video lecture cards below the theater player, and added a desktop `Cards / Table` switcher (`DesktopViewToggle`) across Classes, Subjects, Notes, Videos, Books, and Tests managers (leaving mobile compact views untouched).
  - **Interactive Learning & Teacher Tools**: Added `Bookmark` model + `/api/bookmarks` + `/student/bookmarks` Hub (with Bookmark toggles on Note/Video/Book cards and Note Reader), randomized topic-drill **Practice Quiz Playground** (`/student/practice` + `/api/practice`) with explanations, streak & XP tracking, topbar **Study Focus Clock** (Pomodoro timer) & staff **Quick Create** dropdown (`LaptopStudyTools`), Student **Achievement Milestones** + Quick Study Hub cards, Teacher Dashboard **Top Student Performers** 3-card row, and UTF-8 CSV exports (`src/lib/utils/csv.ts`) on Student Roster & Test Results.
  - **Verification**: Verified clean `npx tsc --noEmit` (exit `0`), `npm run lint` (exit `0`, zero warnings/errors), and `npm run build` (`Next.js 16.5.0 Turbopack`, `27/27` static steps, zero errors).
- **Next-Gen Suite (2026-12-16)**:
  - **Models & Services**: Added 4 additive tenant-scoped Mongoose models (`TutorSession`, `Flashcard`, `LiveQuizSession`, `NoteAnnotation`), Zod validators (`src/lib/validations/nextgen.ts`), optional `env.GEMINI_API_KEY`, and domain services (`tutor-rag.ts`, `spaced-repetition.ts`, `adaptive-practice.ts`, `live-quiz.ts`, `analytics.ts`).
  - **APIs & Real-Time**: Added 12 tenant-scoped endpoints (`/api/ai-tutor`, `/api/flashcards`, `/api/flashcards/generate`, `/api/flashcards/[id]`, `/api/flashcards/[id]/review`, `/api/live-quiz`, `/api/live-quiz/[code]`, `/api/live-quiz/[code]/stream` SSE, `/api/practice/adaptive`, `/api/search`, `/api/notes/[id]/annotations`, `/api/notes/[id]/annotations/[annotationId]`, and `/api/analytics/teacher`).
  - **UI & Navigation**: Added `/student/ai-tutor`, `/student/flashcards`, `/student/live-quiz`, `/teacher/live-quiz`, `/teacher/analytics`, upgraded `Cmd+K` Global Search with live `/api/search` results and arrow-key navigation in `dashboard-shell.tsx`, added Adaptive Coach & Weak-Topic targeting inside `student-practice-playground.tsx`, and embedded Collaborative Annotations + `"Flashcards"` extraction + `"Ask AI Tutor"` inside `professional-note-viewer.tsx`.
  - **Verification**: Verified clean `npx tsc --noEmit` (exit `0`), `npm run lint` (exit `0`, zero warnings/errors), and `npm run build` (`Next.js 16.5.0 Turbopack`, `34/34` static pages, zero errors).
- **Free-Tier AI Content Studio & Pedagogy Suite (2026-12-16)**:
  - **Provider Router (`src/lib/ai/`)**: Multi-provider zero-card router (`AI_PROVIDERS=gemini,groq,openrouter`) exposing `generateText`, `generateJSON` (with Zod validation + 1 repair retry), `embed` (Gemini `text-embedding-004`), `image` (Pollinations primary + optional Hugging Face ZeroGPU fallback), `tts` (`msedge-tts` primary + optional HeyGen Voice fallback), `stt` (Groq Whisper / Gemini multimodal), per-provider concurrency cap (`AI_CONCURRENCY_CAP=2`), exponential backoff, circuit breakers, persistent `AICache`, fail-closed daily `AIQuotaUsage`, PII scrubbing, delimiter anti-injection guardrails, and `AIAuditLog`.
  - **AI Content Studio**: Background `AIContentJob` (`next/server` `after()`) executing 6 isolated steps (Outline JSON -> Sanitized Notes HTML -> Questions Array -> Draft Test -> Cached YouTube Data API Videos / fallback queries -> Opt-in Pollinations Diagrams), `/api/ai/content-jobs/**` (create/list/detail/cancel/publish), and `/teacher/ai-studio` 5-tab inline preview & draft review workflow (`aiGenerated=true`, `reviewedBy`).
  - **AI Teacher/Tutor & 5+ AI Pedagogy Features**: Per-class `Class.aiTutorEnabled` toggle, cosine-similarity RAG over `Note.embedding` & `Question` (`IN_PROGRESS` test lock forcing step-by-step Socratic hints), experimental Edge TTS read-aloud, `/teacher/ai-tutor`, `/student/study-planner`, AI Quiz Generator (`/api/ai/quiz-generator`), AI Flashcard distillation (`/api/flashcards/generate`), AI Simplify/Translate (`/api/ai/notes/[id]/transform`), AI Lesson Planner (`/api/ai/lesson-planner`), and AI Test Insights (`/api/ai/test-insights`).
  - **Internet Curriculum Research, Keyless YouTube & Batch Syllabus Auto-Pilot (2026-12-16)**:
    - Added free internet curriculum research (`src/lib/ai/providers/web-research.ts` combining Wikipedia API, DuckDuckGo Instant Answer, and optional Gemini Google Search Grounding cached for 7 days in `AICache`), storing clickable `webSources` links inside generated jobs and notes.
    - Upgraded YouTube discovery (`src/lib/ai/providers/youtube.ts`) with a keyless YouTube search + official YouTube `oEmbed` verifier fallback so real, embeddable educational lectures attach automatically alongside live embedded previews even without `YOUTUBE_API_KEY`.
    - Built official syllabus auto-discovery (`POST /api/ai/syllabus-discover`, `src/services/ai-syllabus-discover.ts`) supporting CBSE, NCERT, JCERT, ICSE, BSEB, UPMSP, RBSE & State Boards, plus sequential batch background generation (`POST /api/ai/content-jobs/batch`), shared atomic-order 1-click batch approval (`POST /api/ai/content-jobs/batch-publish`, `src/services/ai-content-publish.ts`), `/api/ai/content-jobs/[id]/retry`, contextual 1-click AI shortcuts across Chapters, Notes, Videos, Questions, Tests managers, and student Chapter Hub quick AI Tutor/Practice buttons.
    - **Zero-Key Internet Mode & DB Compatibility**: Added OpenLibrary + Wikipedia + DuckDuckGo + YouTube oEmbed zero-key fallbacks across Syllabus Discovery, Content Studio, AI Tutor (`WEB`/`VIDEO` citations), Quiz Generator, Note Simplify/Digest, Lesson Planner, and Test Insights so all features operate cleanly prior to adding API keys; fixed `AIContentJob` MongoDB partial index expression (`$type: "string"`), enforced Mongoose field bounds on publish, and added `ensureModelsRegistered()` across all AI endpoints.
    - **Zero-Friction Org Onboarding in AI Studio**: Added `POST /api/ai/bootstrap-curriculum` (1-click NCERT/CBSE/JCERT Class & Core Subject bundles), inline `+ New Class` / `+ New Subject` creators across all AI Studio wizards, org badge & catalog live refresh, and relaxed staff page filters so newly registered or unseeded organizations can select/generate curriculum immediately.
    - **Adaptive Multi-Model Fallback & Circuit Reset**: Updated Gemini (`gemini-3.5-flash-lite` + thinking-safe output budgets/part filtering), Groq (`openai/gpt-oss-120b`, `qwen/qwen3.8-27b`, `openai/gpt-oss-20b`), and OpenRouter (`:free` catalog starting with `nvidia/nemotron-3.5-lightning:free`) with automatic per-provider model fallback, live `/models` discovery on deprecation (`404`/`429`), detailed circuit error surfacing, manual retry cooldown clearing, and `POST /api/ai/providers/reset`.
    - **1-Go Quota-Saver Upgrade & Rulebook (`AI_Content_Rule.ts`)**: Consolidated AI Content Studio from 5–9 LLM calls/chapter down to **1 unified JSON bundle call/chapter** (`AI_1GO`) with programmatic schema normalization, `0`-quota free web research default (`allowAiGrounding: false`), `0`-quota `WEB_FREE` generation mode, curated STEM syllabus fast-path, embedding 404 caching, automatic Web+YouTube safety fallback on transient upstream 429/503s, and root instruction file [AI_Content_Rule.ts](file:///d:/MyProjects/VIBER/Antigravity/LMS/AI_Content_Rule.ts).
    - **Centralized Multi-Key AI Gateway Hardening**: Consolidated all 8 AI providers (`gemini`, `groq`, `openrouter`, `pollinations`, `edge_tts`, `youtube`, `huggingface`, `heygen`) inside `src/lib/ai/gateway.ts` with plural multi-key pools (`*_API_KEYS`, `HF_TOKENS`), quota-bucket grouping (`*_KEY_GROUPS`), FIFO concurrency queuing (`AI_CONCURRENCY_CAP`), per-bucket token buckets (`RPM/TPM/RPD`), `Retry-After` jittered backoff, per-key/per-bucket circuit breakers, `AbortController` timeouts/cancellation cleanup, atomic MongoDB org budget reservation (`src/lib/ai/budget.ts`), secret redaction, `GET /api/ai/providers/health`, and deterministic mocked tests (`npm run test:ai`).
