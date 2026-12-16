# Website Feature Documentation & Roadmap

**Website:** Edu LMS Deepak Das (`EduPulse LMS`)  
**Last Updated:** 2026-12-16  
**Version:** 1.1 (`package.json` `v0.1.0`)

---

## 1. Current Features

This audit reflects the actual implemented state of the repository based on direct inspection of routes, components, APIs, and configuration files. Status labels use **`Live`** (fully implemented), **`Partial`** (implemented in part or portal-only), and **`Not Implemented`** (missing).

### 1.1 Core Functionality & User Experience

| Feature | Description | Status |
| :--- | :--- | :--- |
| Navigation (header, footer, breadcrumbs) | Public navbar (`PublicNavbar`) with tenant org switcher, `PublicFooter` (with Platform, Portals, and Legal sections), visible accessible `PublicBreadcrumbs` (`Home > Courses`, `Home > Organizations > [Org Name]`) on public pages, and authenticated `DashboardShell` with mobile slide-over drawer, topbar breadcrumbs, and `⌘K` Quick Jump | **Live** |
| Search functionality | Global `⌘K` search (`GET /api/search`) across classes, subjects, chapters, notes, videos, books, tests, and questions; search/filter controls on `/courses` and across Teacher/Student tables & catalogs | **Live** |
| Responsive design (mobile/tablet/desktop) | Mobile-first compact layout (`360px–768px` horizontal media cards, `44px+` touch targets, horizontally scrollable tabs) preserving 3–4 card multi-column laptop/desktop grids (`>= 1024px`) | **Live** |
| Forms (contact, signup, etc.) | Tenant-aware `/contact` form (`POST /api/contact`), `/login` with demo role quick-fill & org slug selection, `/register` supporting student signup or new organization workspace onboarding with `/terms` & `/privacy` links, plus Zod-validated academic/test/AI Studio forms | **Live** |
| User accounts / authentication | Auth.js v5 (`next-auth`) Credentials + `bcryptjs` with org-scoped uniqueness (`{ organizationId, email }`), `SUPER_ADMIN` / `ADMIN` / `TEACHER` / `STUDENT` RBAC, active-status checks, and profile/password settings | **Live** |
| Dashboard / admin panel | Student Dashboard (progress bar, score charts, milestones, bookmarks), Teacher Control Center (`/teacher/dashboard`, Analytics 2.0, CSV exports, Org Branding/Staff/Toppers settings, AI Content Studio), and Super Admin multi-org switcher | **Live** |

### 1.2 Content & Media

| Feature | Description | Status |
| :--- | :--- | :--- |
| Blog / articles / news | Public CMS blog or news publishing module (note: authenticated in-app Announcements & Notifications exist for enrolled cohorts) | **Not Implemented** |
| Image galleries / video embeds | Cloudinary-backed thumbnails/avatars/diagrams; chapter-wise YouTube lecture embed player with playlist progression tracking; searchable public course catalog with interactive Sample Chapter & Video Preview drawer | **Live** |
| Downloadable resources | Filebase S3-compatible PDF streaming (`/api/notes/[id]/file`, `/api/books/[id]/file`) with `Read Only` vs downloadable toggles, interactive HTML study notes, and UTF-8 CSV exports for rosters/results | **Live** |
| Multilingual support | AI Content Studio & `/api/ai/notes/[id]/transform` support generating, simplifying, and translating study content into multiple languages (e.g., Hindi/English) and regional board scripts; site UI chrome has no `i18n` locale switcher | **Partial** |

### 1.3 SEO & Discoverability

| Feature | Description | Status |
| :--- | :--- | :--- |
| XML sitemap | Auto-generated `src/app/sitemap.ts` (`force-dynamic`) listing `/`, `/courses`, `/about`, `/contact`, `/privacy`, `/terms`, plus active public `/org/[orgSlug]` routes with graceful DB-offline fallback | **Live** |
| `robots.txt` | Crawler directive file `src/app/robots.ts` allowing public marketing & organization routes while disallowing `/teacher/`, `/student/`, `/api/`, `/login`, and `/register` | **Live** |
| Structured data (JSON-LD) | Valid `FAQPage` JSON-LD (`/` & `/courses`) and `BreadcrumbList` JSON-LD (`/courses` & `/org/[orgSlug]`) matching visible UI content (`Course` and `EducationalOrganization` JSON-LD schemas are still pending) | **Partial** |
| Open Graph / Twitter Cards | Default `openGraph` & `twitter` card metadata in `src/app/layout.tsx`, per-route OG tags on `/about`, `/contact`, `/courses`, `/privacy`, `/terms`, and dynamic org branding OG/Twitter metadata in `/org/[orgSlug]` | **Live** |
| Canonical URLs | Dynamic `metadataBase` resolved via `getSiteBaseUrl()` (`NEXT_PUBLIC_APP_URL`, `RENDER_EXTERNAL_URL`, `VERCEL_URL`, `AUTH_URL`) and `alternates.canonical` across public and org routes | **Live** |
| Meta titles & descriptions | Global title template (`%s \| EduPulse LMS`) paired with unique page descriptions across public, legal, and dynamic `/org/[orgSlug]` routes | **Live** |

### 1.4 Performance & Technical

| Feature | Description | Status |
| :--- | :--- | :--- |
| Page speed optimization | Next.js 16.5 App Router + Turbopack, `next/font/google` (`Geist`), static prerendering on marketing routes (`/about`), and 7-day MongoDB `AICache`; however `next.config.ts` currently sets `images: { unoptimized: true }` | **Partial** |
| HTTPS / SSL | Handled externally when hosted behind TLS platforms (e.g., Render); local environment uses HTTP without an app-level HTTPS enforcement header/redirect | **Partial** |
| CDN / caching | Cloudinary CDN for uploaded media, Filebase S3 object delivery for PDFs, and MongoDB `AICache` TTL caching for web research/YouTube/LLM outputs; no custom HTTP `Cache-Control` edge strategy across public catalog routes | **Partial** |
| Analytics (GA4, PostHog, etc.) | Internal `Recharts` progress analytics, `/teacher/analytics` cohort retention & item discrimination index, and `/api/ai/providers/health` gateway telemetry exist; external marketing/traffic analytics (GA4 / PostHog) are absent | **Partial** |
| Uptime monitoring | Lightweight `GET /api/health` endpoint (`src/app/api/health/route.ts`) aligned with `render.yaml` (`healthCheckPath: /api/health`), executing a timed MongoDB ping (`200` healthy / `503` degraded) without exposing secrets, plus `/api/ai/providers/health` | **Live** |

### 1.5 Conversion & Trust

| Feature | Description | Status |
| :--- | :--- | :--- |
| Calls-to-action (CTAs) & Demo Preview | Clear registration, login, syllabus exploration, self-enrollment CTAs, and **Course Demo Preview Drawer** (`Preview Sample` on `/courses` & `/org/[orgSlug]` cards showing 1 safe sample HTML excerpt / YouTube lecture without leaking full PDFs or private data) | **Live** |
| Testimonials / student toppers | Responsive **Student Toppers & Testimonials** cards on `/` and `/org/[orgSlug]`, configurable per organization in `/teacher/settings` (`Organization.testimonials`) with safe showcase defaults when unconfigured | **Live** |
| FAQ section | Interactive **Frequently Asked Questions** accordion on `/` and `/courses` tailored to students, parents, and coaching institutes/schools with matching `FAQPage` JSON-LD | **Live** |
| Social share buttons | Accessible WhatsApp, LinkedIn, X, and Copy Link buttons (`SocialShareBar`) across `/courses`, `/org/[orgSlug]`, course cards, and preview drawers with `44px+` mobile touch targets | **Live** |
| Trust badges / certifications | Curriculum board coverage badges (`CBSE`, `NCERT`, `JCERT`, `ICSE`, etc.), platform feature callouts, and achievement highlights exist; external security/institutional accreditation seals are absent | **Partial** |
| Contact information (phone, email, address) | Organization-scoped support email, phone, and address/hours shown on `/contact` cleanly alongside live support submission | **Live** |
| Live chat / WhatsApp inquiry FAB | Authenticated AI Study Tutor (`/student/ai-tutor`) exists inside student portals and social sharing uses WhatsApp/LinkedIn/X links; a floating public visitor WhatsApp inquiry button or live admissions chat widget is absent | **Not Implemented** |
| Newsletter signup | Email newsletter capture form / mailing list integration | **Not Implemented** |

### 1.6 Legal & Compliance

| Feature | Description | Status |
| :--- | :--- | :--- |
| Privacy Policy | Tenant-aware `/privacy` page (`src/app/privacy/page.tsx`) covering multi-tenant data isolation, cloud storage, scrubbed AI prompts, and cookies, linked in `PublicFooter` and `/register` | **Live** |
| Terms of Service | Tenant-aware `/terms` page (`src/app/terms/page.tsx`) covering acceptable use, academic integrity, AI review policies, and org terms, linked in `PublicFooter` and `/register` | **Live** |
| Cookie consent banner | Cookie consent notice (required if third-party analytics/marketing cookies like GA4 are added; auth uses essential session & org cookies) | **Not Implemented** |
| Accessibility statement | Dedicated WCAG commitment / accessibility support page (`/accessibility`) | **Not Implemented** |

### 1.7 Core LMS, Multi-Tenancy & Hardened AI Platform Capabilities

| Area | Implemented Capabilities | Status |
| :--- | :--- | :--- |
| **Multi-Tenant Architecture** | `Organization` workspace isolation (`organizationId` scoped across all 12+ core models & S3/Cloudinary storage keys), `/org/[orgSlug]` branding & theme color support, demo workspaces (`apex-academy`, `summit-institute`), and 1-click Class 1–12 academic bootstrapping (`/api/ai/bootstrap-curriculum`) | **Live** |
| **NCERT/CBSE Curriculum Library** | Extensive seeded curriculum spanning Classes 1–12 with chapters, detailed HTML notes, PDF handouts/books, verified YouTube playlists, and practice question banks | **Live** |
| **Assessments & Active Learning** | Timed tests (autosave, refresh recovery, question palette, flag-for-review, negative marking, instant grading), Practice Lab (+ Adaptive Coach), Spaced Repetition Flashcards (`SM-2`), Collaborative Note Annotations, Real-Time SSE Live Quiz, Study Focus Clock & Bookmarks | **Live** |
| **Hardened AI Gateway & Studio** | Single centralized `src/lib/ai/gateway.ts` covering all 8 providers (`gemini`, `groq`, `openrouter`, `pollinations`, `edge_tts`, `youtube`, `huggingface`, `heygen`), multi-key LRU pools (`*_API_KEYS`), shared quota buckets (`*_KEY_GROUPS`), FIFO concurrency queue, token-bucket RPM/TPM/RPD throttling, `Retry-After` jittered backoff, atomic MongoDB org budgets, secret redaction, 1-Go Chapter Studio, and `npm run test:ai` (`7/7` passing) | **Live** |

---

## 2. What Can Be Made Better

### 2.1 Quick Wins (Low Effort, High Impact)

1. **Add `Course` & `EducationalOrganization` JSON-LD** — Complement shipped `FAQPage` and `BreadcrumbList` schemas with rich `EducationalOrganization` on `/` / `/org/[orgSlug]` and `Course` schemas on `/courses`.
2. **Audit static assets & `alt` attributes** — Remove unused starter SVGs (`public/file.svg`, `public/globe.svg`, `public/window.svg`, `public/vercel.svg`) and verify meaningful `alt` text on dynamic thumbnails.
3. **Click-to-Call (`tel:`) & WhatsApp Inquiry CTA on `/contact`** — Add direct `tel:` links and optional WhatsApp admissions inquiry links powered by `org.phone`.
4. **Add `/accessibility` Statement Page** — Link alongside `/privacy` and `/terms` in `PublicFooter` to document WCAG 2.2 AA commitments.
5. **External Uptime Alerting** — Point UptimeRobot / BetterStack / Render health alerts to `/api/health` in production with `NEXT_PUBLIC_APP_URL` set explicitly.

### 2.2 Structural Improvements (Medium Effort)

1. **Public Image Optimization (`WebP` / `AVIF`)** — Re-evaluate `images: { unoptimized: true }` in `next.config.ts` and configure Next.js `Image` optimization for Cloudinary/static assets where possible to improve mobile LCP.
2. **Information Architecture & Navigation Simplification** — Both Teacher (`17` sidebar items) and Student (`17` sidebar items) portals have rich modules; add collapsible sidebar group defaults or role-tailored onboarding checklists so first-time users find key actions in `<= 2` clicks.
3. **Organization Registration Funnel Polish** — Add an inline preview card on `/register` showing organization slug availability, clearer email/password helper rules, and email verification before live workspace activation.
4. **Public Course Catalog Grade Filtering** — Complement search + sample preview drawer on `/courses` with quick board/grade filter chips (`Class 1–5`, `6–8`, `9–10`, `11–12`).
5. **Cross-Browser & Real-Device QA** — Test SSE Live Quiz (`EventSource`), Filebase PDF iframe previews, Edge TTS playback fallback, sample preview drawer embeds, and sticky headers on iOS Safari, Android Chrome, Firefox, and Edge.

### 2.3 Technical Debt & Foundations (Higher Effort)

1. **Core Web Vitals Audit (LCP / CLS / INP)** — Profile heavy client views (`ai-content-studio.tsx`, Recharts analytics dashboards) and code-split secondary preview tabs and charts using `next/dynamic`.
2. **Accessibility Audit (WCAG 2.2 AA)** — Audit keyboard focus order, modal/drawer focus traps, color contrast across custom org `primaryColor` branding overrides in dark mode, and ARIA labels on compact mobile cards.
3. **Security Hardening & HTTP Headers** — Configure strict `Content-Security-Policy`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, and `Permissions-Policy` headers in `next.config.ts` while preserving YouTube/Filebase/Cloudinary embeds; replace in-memory dev rate-limiter fallback with Mongo/Redis-backed distributed enforcement for multi-instance hosting.
4. **Public Performance Edge Caching** — Apply selective `stale-while-revalidate` / `revalidateTag` patterns for non-personalized public catalog summaries without leaking tenant headers across requests.
5. **End-to-End Automated Test Suite** — Expand beyond `npm run test:ai` (AI Gateway unit tests) to add API integration tests (tenant isolation, test scoring, RBAC guards) and Playwright E2E flows across Auth, Public Courses Preview, Student Tests, and Teacher AI Studio.

---

## 3. Future Scope

Roadmap lifecycle: **Idea → Under Review → Planned → In Development → Launched**

### 3.1 Short-Term (0–3 Months)

| Initiative | Why It Matters | Status |
| :--- | :--- | :--- |
| `/api/health` uptime endpoint + SEO (`sitemap.ts`, `robots.ts`, OG tags, canonicals) | Unblocks zero-error Render health checks and baseline search engine indexing | **Launched** |
| Legal baseline pages (`/privacy`, `/terms`) + Footer/Register links | Required for real institute onboarding and compliance readiness | **Launched** |
| Public Discovery & Conversion pack (FAQs + `FAQPage` JSON-LD, Breadcrumbs + `BreadcrumbList`, Course Demo Preview Drawer, Student Toppers/Testimonials, Social Share controls) | Boosts search snippets, lets prospects sample chapters safely before registering, and enables instant social sharing | **Launched** |
| Component refactoring & `next/dynamic` code splitting on `ai-content-studio.tsx` | Cuts JS bundle weight on Teacher Studio and improves INP/LCP | **Under Review** |
| Product & traffic analytics (`PostHog` / `GA4` + error tracking via Sentry) & Cookie Consent Banner | Visibility into conversion drop-offs and production runtime exceptions | **Planned** |

### 3.2 Medium-Term (3–6 Months)

| Initiative | Why It Matters | Status |
| :--- | :--- | :--- |
| Email transactional workflows (Resend / Nodemailer) | Email verification, forgot/reset password links, weekly progress digests, and exam reminders | **Under Review** |
| Student Cohort & Guardian / Parent Read-Only Portal | Invite parents via scoped read-only tokens to track test results, completion rates, and AI Tutor insights | **Idea** |
| Multi-instance distributed AI quota & rate limiting (Upstash Redis optional adapter) | Synchronizes token-bucket RPM limits across horizontally scaled web instances beyond single-node memory | **Idea** |
| Enhanced global search filters & weighted ranking | Filter `⌘K` search by difficulty, board, content type, or publication status | **Idea** |

### 3.3 Long-Term (6–12+ Months)

| Initiative | Why It Matters | Status |
| :--- | :--- | :--- |
| Full Offline / PWA Support (Service Worker + Background Sync Queue) | Installable mobile experience allowing students in low-connectivity regions to read cached HTML notes and sync practice quiz answers offline | **Idea** |
| SaaS Billing & Organization Plan Enforcement (`FREE \| PRO \| ENTERPRISE`) | Stripe / Razorpay subscription checkout, automatic `maxStudents` / `maxTeachers` / `AI quota` tier scaling, and invoices | **Idea** |
| Multi-language UI localization (`next-intl` English / Hindi / regional languages) | Unlocks state-board schools (JCERT, BSEB, UPMSP) with native UI navigation beyond AI-translated content | **Idea** |
| Webhooks, Public REST API Keys & ERP/Attendance Integrations | Allows institutes to connect external SIS/ERP fee, attendance, and CRM tools via signed webhook events | **Idea** |

---

## 4. More Features (Potential Additions)

Evaluate high-value universal & EdTech enhancements before committing to the sprint backlog:

### 4.1 Discovery & SEO

- **`Course` & `EducationalOrganization` JSON-LD schemas** to complement shipped `FAQPage` and `BreadcrumbList` structured data.
- **Public Syllabus Changelog / Announcements feed** (RSS or public updates page per organization).
- **Dynamic OG Image Generation (`opengraph-image.tsx`)** per course or organization portal.

### 4.2 Engagement & Conversion

- **Click-to-Call (`tel:`) and WhatsApp / SMS inquiry FAB** on mobile `/contact` and `/courses` pages for coaching institute admission leads.
- **Public Admissions Help Assistant / Live Chat widget** integrated cleanly without leaking tenant course data.
- **Newsletter signup / Lead capture form** for new batch announcements and mock test schedules.

### 4.3 Trust & Social Proof

- **Google Reviews / Institution Rating embed** on public org profiles.
- **Verified Institute & SSL/Security Trust Badges** in footer and `/register` workspace onboarding card.

### 4.4 Technical & Experience

- **PWA App Manifest & Install Prompt (`manifest.webmanifest`)** — Light/Dark theme (`ThemeToggle` is already **Live**!) paired with home-screen installability for mobile learners.
- **Cookie Consent Banner (`GDPR` / `DPDP` Act India compliant)** — Needed before enabling non-essential analytics/marketing scripts.
- **Distributed Redis Caching / CDN Edge Rules** for public catalog queries across large multi-org traffic spikes.
- **Certificate Generator (PDF)** auto-issued with organization branding when students achieve `>= passingPercentage` or `100%` class completion.

### 4.5 Analytics & Optimization

- **Uptime & Error Monitoring (`Sentry` + external `/api/health` pings via UptimeRobot/BetterStack)** for proactive incident alerts.
- **Signup-to-Enrollment Funnel Visualization** showing drop-off between public page visit, `/register`, first enrollment, and first completed chapter.
- **Session heatmaps / UX recordings** (only on public marketing pages, strictly excluded from student exam attempts and PII fields).

---

## 5. How to Use This Document

1. **Keep Section 1 Honest & Synchronized** — Only mark features **`Live`** once deployed and verified. Update statuses (`Not Implemented` → `Partial` → `Live`) alongside feature PRs in `DEVELOPMENT_PROGRESS.md`.
2. **Schedule Top Quick Wins from Section 2** — Prioritize low-effort high-impact polish (`Course`/`EducationalOrganization` JSON-LD, starter asset cleanup, `tel:`/WhatsApp inquiry CTA, `/accessibility` page).
3. **Promote Roadmap Items Disciplinately (Section 3)** — Move initiatives from **Idea** to **Planned** only after defining schema/tenant boundaries, verification tests, and owner bandwidth.
4. **Review Quarterly** — Re-audit SEO, Core Web Vitals, accessibility (`WCAG 2.2 AA`), security headers, and dependency updates every quarter to prevent drift.
