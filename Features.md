# Website Feature Documentation & Roadmap

**Website:** Edu LMS Deepak Das (`EduPulse LMS`)  
**Last Updated:** 2026-12-16  
**Version:** 2.1 (`package.json` `v0.1.0`)

---

## 1. Current Features

This audit reflects the actual implemented state of the repository based on direct inspection of routes, components, APIs, and configuration files. Status labels use **`Live`** (fully implemented in code), **`Partial`** (code/scaffolding implemented; requires external service keys, browser verification, or optional deeper expansion), and **`Not Implemented`** (not built).

### 1.1 Core Functionality & User Experience

| Feature | Description | Status |
| :--- | :--- | :--- |
| Navigation (header, footer, breadcrumbs) | `PublicNavbar` with tenant org switcher, bilingual UI toggle (`EN / हिं`), `/blog` link, `PublicFooter` (Platform, Portals, Legal & Trust, Newsletter signup), visible accessible `PublicBreadcrumbs` (`Home > Courses`, `Home > Organizations > [Org Name]`, `Home > Blog > [Title]`), and `DashboardShell` with mobile drawer & `⌘K` Quick Jump | **Live** |
| Search functionality | Enhanced global `⌘K` search (`GET /api/search`) across classes, subjects, chapters, notes, videos, books, tests, questions, and students with type chips (`All`, `Chapters`, `Notes`, `Videos`, `Books`, `Tests`), Board ranking (`NCERT`, `CBSE`, `JCERT`, `ICSE`), and Difficulty filters; plus search & grade-band chips (`Class 1–5`, `6–8`, `9–10`, `11–12`) on `/courses` | **Live** |
| Responsive design (mobile/tablet/desktop) | Mobile-first compact layout (`360px–768px` horizontal media cards, `44px+` touch targets, horizontally scrollable tabs) preserving 3–4 card multi-column laptop/desktop grids (`>= 1024px`) | **Live** |
| Forms (contact, signup, etc.) | Tenant-aware `/contact` form (`POST /api/contact`) with direct Click-to-Call (`tel:`), WhatsApp & SMS actions; `/login` with Forgot Password link & demo role quick-fill; `/forgot-password` & `/reset-password`; `/register` (student + org workspace creation); newsletter lead signup (`POST /api/newsletter`) | **Live** |
| User accounts / authentication | Auth.js v5 (`next-auth`) Credentials + `bcryptjs` with org-scoped uniqueness (`{ organizationId, email }`), `SUPER_ADMIN` / `ADMIN` / `TEACHER` / `STUDENT` RBAC, active-status checks, email verification & password reset token flows (`/api/auth/verify-email`, `/api/auth/forgot-password`, `/api/auth/reset-password`), and profile/password settings | **Live** |
| Dashboard / admin panel | Student Dashboard (progress bar, dynamic Recharts analytics, milestones, bookmarks, PDF certificates, Guardian read-only links), Teacher Control Center (`/teacher/dashboard`, Analytics 2.0, CSV exports, Org Branding/Staff/Toppers/Trust settings, Blog Studio, API Keys & Signed Webhooks, AI Content Studio), and Super Admin multi-org switcher | **Live** |

### 1.2 Content & Media

| Feature | Description | Status |
| :--- | :--- | :--- |
| Blog / articles / news | Tenant-scoped Blog & Exam News publishing module (`BlogPost` model, `/api/blog`, Teacher `/teacher/blog` studio, public `/blog` & `/blog/[slug]` with `Article` JSON-LD & category filters), alongside cohort Announcements, Syllabus Updates (`/updates`, `/api/updates/rss`), and `<link rel="alternate" type="application/rss+xml">` RSS auto-discovery metadata across root, courses, updates, and `/org/[orgSlug]` | **Live** |
| Image galleries / video embeds | Cloudinary-backed thumbnails/avatars/diagrams; chapter-wise YouTube lecture embed player with playlist progression tracking; searchable public course catalog with interactive Demo Preview drawer (`Sample HTML Note + YouTube Video`) | **Live** |
| Downloadable resources | Filebase S3-compatible PDF streaming (`/api/notes/[id]/file`, `/api/books/[id]/file`) with `Read Only` vs downloadable toggles, print-ready HTML Study Notes & Chapter Revision Sheets (`@media print` hiding chrome/widgets with multi-tenant headers), UTF-8 CSV exports, and framed landscape PDF achievement/completion certificates (`/api/certificates`) | **Live** |
| Multilingual support | Bilingual (`EN` / `हिं`) UI switching via SSR-safe `useSyncExternalStore` `LocaleProvider` (`edupulse-ui-locale` localStorage + cross-tab sync, `src/lib/i18n/translations.ts`, `<LocalizedText />`, `<LocalizedStatus />`) covering `PublicNavbar` (desktop + mobile drawer), `PublicFooter`, `(auth)` header `LocaleToggle` + `/login` & `/register` forms, public pages (`/`, `/courses`, `/about`, `/contact`, `FaqSection`, `CoursePreviewDrawer`), `DashboardShell` (18 Teacher & 17 Student sidebar items, breadcrumbs, `⌘K` global search, topbar `LocaleToggle`), `/teacher/dashboard`, `/student/dashboard`, `/student/classes`, `/student/subjects`, `/student/chapters/[chapterId]`, `/student/notes`, `/student/notes/[noteId]` (`ProfessionalNoteViewer`), `/student/tests`, `/student/results`, `ChapterConfidenceControl`, `PrintButton`, `PaginationControls`, and `ProfileSettingsPanel` + `/api/ai/notes/[id]/transform` regional translation (teacher CRUD management forms, AI studios, `/blog`, `/updates`, legal pages, and secondary student tools remain English-first) | **Partial** |

### 1.3 SEO & Discoverability

| Feature | Description | Status |
| :--- | :--- | :--- |
| XML sitemap | Auto-generated `src/app/sitemap.ts` (`force-dynamic`) listing `/`, `/courses`, `/blog`, `/updates`, `/about`, `/contact`, `/privacy`, `/terms`, `/accessibility`, active `/org/[orgSlug]`, and published `/blog/[slug]` articles | **Live** |
| `robots.txt` | Crawler directive file `src/app/robots.ts` allowing public & organization routes while disallowing `/teacher/`, `/student/`, `/guardian/`, `/api/`, `/login`, `/register`, and auth recovery paths | **Live** |
| Structured data (JSON-LD) | Schema.org `EducationalOrganization` (`/`, `/courses`, `/org/[orgSlug]`), `Course` `ItemList` (`/`, `/courses`, `/org/[orgSlug]`), `FAQPage` (`/`, `/courses`), `BreadcrumbList` (`/courses`, `/org/[orgSlug]`, `/blog`), and `Article` (`/blog/[slug]`) using real data without fabricated ratings or prices | **Live** |
| Open Graph / Twitter Cards | Default `openGraph` & `twitter` metadata in `src/app/layout.tsx`, per-route OG tags across public/legal routes, dynamic org OG metadata in `/org/[orgSlug]`, and generated PNG `opengraph-image.tsx` routes (`/`, `/courses`, `/org/[orgSlug]`) | **Live** |
| Canonical URLs | Dynamic `metadataBase` resolved via `getSiteBaseUrl()` (`NEXT_PUBLIC_APP_URL`, `RENDER_EXTERNAL_URL`, `VERCEL_URL`, `AUTH_URL`) and `alternates.canonical` across public, legal, and `/org/[orgSlug]` routes | **Live** |
| Meta titles & descriptions | Global title template (`%s \| EduPulse LMS`) paired with tailored page titles/descriptions across public, blog, legal, and organization routes | **Live** |

### 1.4 Performance & Technical

| Feature | Description | Status |
| :--- | :--- | :--- |
| Page speed optimization | Next.js 16.5 App Router + Turbopack, `next/font/google`, `next/dynamic` code splitting (`AiContentStudio`, `TeacherAnalyticsV2`, Recharts charts), starter SVG cleanup, WebP/AVIF format config in `next.config.ts`, and `unstable_cache` (60s TTL, keyed per `organizationId`) on public catalog & changelog reads (`images: unoptimized: true` kept for raw `<img>` flexibility) | **Partial** |
| HTTPS / SSL | Handled externally when hosted behind TLS platforms (e.g., Render); security headers configured in `next.config.ts` (`Content-Security-Policy` preserving YouTube/Filebase/Cloudinary, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) | **Partial** |
| CDN / caching | Cloudinary CDN, Filebase S3 object delivery, MongoDB `AICache`, and tenant-keyed 60s `unstable_cache` for public catalogs/updates + service worker static asset cache (`public/sw.js`) excluding auth/API routes | **Live** |
| PWA & Offline Shell | `/manifest.webmanifest` (`src/app/manifest.ts`), PNG icons (`192x192`, `512x512`), `public/sw.js`, `/offline` fallback page, and dismissible `PwaManager` install prompt | **Live** |
| Analytics & Error Telemetry | Internal Recharts dashboards, Analytics 2.0, AI gateway health telemetry, plus env-gated Google Analytics 4 (`NEXT_PUBLIC_GA_ID`), PostHog (`NEXT_PUBLIC_POSTHOG_KEY`), and Sentry HTTP error telemetry (`SENTRY_DSN` / `NEXT_PUBLIC_SENTRY_DSN`) inside `global-error.tsx` & `error.tsx` (active once keys are configured and user consents) | **Partial** |
| Uptime monitoring | Lightweight `GET /api/health` endpoint (`src/app/api/health/route.ts`) aligned with `render.yaml` (`healthCheckPath: /api/health`), executing a timed MongoDB ping (`200` healthy / `503` degraded), plus `/api/ai/providers/health` and copyable `/api/health` & tenant `/api/updates/rss` monitor URL helper with live ping tester inside `/teacher/settings` | **Live** |

### 1.5 Conversion & Trust

| Feature | Description | Status |
| :--- | :--- | :--- |
| Calls-to-action (CTAs) & Demo Preview | Registration, login, enrollment CTAs, **Course Demo Preview Drawer** (`Preview Sample` on `/courses` & `/org/[orgSlug]`), Click-to-Call (`tel:`), WhatsApp & SMS inquiry buttons (`/contact`, `/courses`), and public **Admissions Help Assistant** widget | **Live** |
| Testimonials & institute reviews | Responsive **Student Toppers & Testimonials** showcase on `/` and `/org/[orgSlug]` plus optional verified institute rating/review embeds configured from `/teacher/settings` (`Organization.testimonials`, `Organization.trustMetrics`) | **Live** |
| FAQ section & social share | Interactive **Frequently Asked Questions** accordion (`/` & `/courses`) with `FAQPage` JSON-LD, plus WhatsApp, LinkedIn, X, and Copy Link share buttons (`SocialShareBar`, `44px+` mobile targets) | **Live** |
| Trust badges / certifications | Workspace security & curriculum trust badges (`TrustBadgesStrip`) across `/`, `/org/[orgSlug]`, and `/register`, configurable verified accreditation labels in `/teacher/settings`, plus verifiable student PDF completion/exam certificates (`/api/certificates`) | **Live** |
| Contact information (phone, email, address) | Organization-scoped support email, phone, and address/hours shown on `/contact` cleanly alongside live support submission, Click-to-Call, WhatsApp, and SMS triggers | **Live** |
| Live help & newsletter signup | Public Admissions Help widget (`PublicHelpWidget` using non-private FAQ presets & instant contact routing) + tenant-scoped Newsletter lead signup (`NewsletterSubscriber`, `POST /api/newsletter`, mounted in `PublicFooter`) | **Live** |

### 1.6 Legal & Compliance

| Feature | Description | Status |
| :--- | :--- | :--- |
| Privacy Policy | Tenant-aware `/privacy` page (`src/app/privacy/page.tsx`) covering multi-tenant data isolation, cloud storage, scrubbed AI prompts, and cookies, linked in `PublicFooter` and `/register` | **Live** |
| Terms of Service | Tenant-aware `/terms` page (`src/app/terms/page.tsx`) covering acceptable use, academic integrity, AI review policies, and org terms, linked in `PublicFooter` and `/register` | **Live** |
| Cookie consent banner | DPDP Act / GDPR compliant `CookieConsentBanner` keeping essential Auth.js & tenant workspace (`lms_org_slug`) cookies active while gating optional analytics scripts (`GA4` / `PostHog`) until consent; preferences re-openable from footer | **Live** |
| Accessibility statement | Dedicated WCAG 2.2 AA commitment & support page at `/accessibility` (`src/app/accessibility/page.tsx`) linked in `PublicFooter` | **Live** |

### 1.7 Core LMS, Multi-Tenancy, Guardian Portal, Webhooks & Hardened AI Capabilities

| Area | Implemented Capabilities | Status |
| :--- | :--- | :--- |
| **Multi-Tenant Architecture & Curriculum Seeds** | `Organization` workspace isolation (`organizationId` scoped across all models & storage keys), `/org/[orgSlug]` branding, SaaS plan capability definitions (`FREE \| PRO \| ENTERPRISE` quotas), demo workspaces (`apex-academy`, `summit-institute`), comprehensive NCERT/CBSE Class 1–12 seed suite (`src/scripts/seed.ts` + `seed_class1.ts`–`seed_class12.ts` via `npm run seed:all`), and 1-click workspace bootstrapping (`/api/ai/bootstrap-curriculum`) | **Live** |
| **Guardian / Parent Portal & Email Scaffolding** | Scoped read-only parent progress portal (`/guardian/[token]`, `GuardianLink` expiry + revocation in `/api/guardian-links` and student profile) + Resend-compatible/env-gated transactional email scaffolding (`src/lib/email/mailer.ts` for email verification, forgot/reset password, and test reminders) | **Partial** |
| **Webhooks, REST API & Test Suites** | Org Admin REST API keys (`GET /api/v1/catalog` Bearer auth) and HMAC-SHA256 signed outgoing webhooks (`test.submitted`, `note.published` with SSRF target filtering), plus automated AI Gateway (`npm run test:ai`, `7/7`), Unit (`npm run test:unit`, `7/7`), and Chromium Playwright E2E (`npm run test:e2e`, `20/20` across `auth-and-rbac`, `catalog-and-i18n`, and `public-discovery`) suites | **Live** |
| **Assessments & Active Learning** | Timed tests (autosave, refresh recovery, question palette, flag-for-review, negative marking, instant grading, PDF certificates), Practice Lab (+ Adaptive Coach), Spaced Repetition Flashcards (`SM-2`), Collaborative Note Annotations, Chapter Revision Confidence tagging & filtering (`Needs Revision` / `Practiced` / `Mastered` via `Enrollment.chapterConfidence` & `POST /api/chapters/[id]/confidence`), Real-Time SSE Live Quiz, Study Focus Clock & Bookmarks | **Live** |
| **Hardened AI Gateway & Studio** | Single centralized `src/lib/ai/gateway.ts` covering all 8 providers (`gemini`, `groq`, `openrouter`, `pollinations`, `edge_tts`, `youtube`, `huggingface`, `heygen`), multi-key LRU pools, shared quota buckets, FIFO concurrency queue, token-bucket RPM/TPM/RPD throttling, atomic MongoDB org budgets, secret redaction, and 1-Go Chapter Studio | **Live** |

---

## 2. Configuration & Production Readiness Checklist

### 2.1 External Env Keys Required for Live Optional Integrations
- **Origin & SEO**: Set `NEXT_PUBLIC_APP_URL` to your canonical production domain (or rely on Render's `RENDER_EXTERNAL_URL`) so sitemaps, canonicals, OG URLs, and email/guardian links resolve to HTTPS rather than `http://localhost:3000`.
- **Transactional Emails**: Configure `RESEND_API_KEY` and `EMAIL_FROM` (or wire `nodemailer` if using raw `SMTP_HOST`) to deliver live verification, password reset, and reminder emails.
- **Analytics & Error Telemetry**: Optionally set `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_POSTHOG_KEY`, and `NEXT_PUBLIC_SENTRY_DSN` / `SENTRY_DSN`.

### 2.2 Remaining Future Expansion Opportunities
1. **Live SaaS Checkout Integration**: Connect Stripe or Razorpay webhooks to upgrade organization `plan` (`FREE | PRO | ENTERPRISE`) automatically.
2. **Remaining Secondary Screen i18n Coverage**: Extend bilingual `EN / हिं` dictionary coverage from core public/auth routes, navigation, dashboards, notes, tests, results, and chapter hubs into remaining secondary student screens (`Videos`, `Books`, `Bookmarks`, `Practice Lab`, `AI Tutor`, `Flashcards`, `Study Planner`, `Live Quiz Arena`), secondary public routes (`/blog`, `/updates`, `/org/[orgSlug]`, legal pages, `NewsletterSignupForm`, `PublicHelpWidget`), and teacher management CRUD & AI studio views (`Students`, `Classes`, `Subjects`, `Chapters`, `Notes`, `Videos`, `Books`, `Questions`, `Tests`, `Analytics 2.0`, `Live Quiz`, `AI Content Studio`).
3. **Authenticated Teacher CRUD & Exam Runner E2E Depth**: Extend Playwright E2E specs (`npm run test:e2e`) from smoke/public/auth/portal-i18n coverage into full test-taking flows and teacher content CRUD workflows.
4. **External Redis Distributed Rate-Limiter**: Optional Upstash Redis adapter alongside MongoDB AI budgets if scaling horizontally across multiple Node instances.

---

## 3. Verification Governance

1. Keep Section 1 synchronized with code audits and tests (`npx tsc --noEmit`, `npm run lint`, `npm run test:unit`, `npm run test:ai`, `npm run build`, `npm run test:e2e`).
2. Mark external-key-dependent modules **Partial** until live credentials and manual device QA confirm end-to-end delivery.
3. Latest verified check snapshot (`2026-12-16`): `tsc` `0` errors · `eslint` `0` errors · `test:unit` `7/7` · `test:ai` `7/7` · `next build` (`65/65` static pages) · `test:e2e` `20/20` passed.
