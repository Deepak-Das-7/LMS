/**
 * ============================================================================
 * EDUPULSE LMS — AI CONTENT STUDIO INSTRUCTION & PRECAUTION HANDBOOK
 * ============================================================================
 * Complete guide covering how to operate `/teacher/ai-studio` efficiently in
 * one go while conserving free-tier API quotas across Gemini, Groq & OpenRouter.
 */

export interface AiStudioWorkflowStep {
  stepNumber: number;
  title: string;
  action: string;
  apiQuotaCost: string;
  precautions: string[];
}

export interface AiProviderSpec {
  provider: "gemini" | "groq" | "openrouter" | "youtube" | "web-research" | "pollinations";
  costTier: string;
  activeModels: readonly string[];
  purpose: string;
  rateLimitTips: string;
}

export const AI_CONTENT_STUDIO_RULES = {
  version: "2026-12-16",
  route: "/teacher/ai-studio",
  allowedRoles: ["ADMIN", "SUPER_ADMIN", "TEACHER"] as const,

  overview: {
    summary:
      "EduPulse AI Content Studio builds complete curriculum units (Outline, HTML Notes, MCQ/True-False/Multi-Select Question Bank, Practice Test, Web Sources, and verified YouTube Lectures) in ONE unified LLM call per chapter, backed by 0-quota web research and automatic fallback synthesis.",
    quotaReductionHighlight:
      "Upgraded from 5-9 API calls per chapter down to 1 unified AI call per chapter (or 0 AI calls in WEB_FREE mode), reducing free-tier usage by ~80%.",
  },

  stepByStepGuide: [
    {
      stepNumber: 1,
      title: "Verify Active Organization & Academic Structure",
      action:
        "Check the organization badge at the top of AI Content Studio (`Classes · Subjects · Chapters`). If your workspace has 0 classes (e.g., newly registered coaching institute or school), click 'Setup Classes 9-12 + Core Subjects', 'Classes 6-10', 'All Classes 1-12', or '+ New' inline to add Classes and Subjects without leaving AI Studio.",
      apiQuotaCost: "0 AI calls (database setup only)",
      precautions: [
        "Always verify you are inside the intended organization (Super Admins can switch workspaces in the top header).",
        "If a newly created Class has 0 subjects, click 'Auto-Add Core Subjects' or '+ New' beside Subject before fetching chapters.",
      ],
    },
    {
      stepNumber: 2,
      title: "Fetch Official Syllabus Chapters (Auto-Syllabus Batch Mode)",
      action:
        "Pick Education Board (CBSE / NCERT, JCERT, ICSE, Bihar BSEB, UPMSP, etc.), Class, Subject, and Medium/Language, then click 'Fetch Official Syllabus'. Select up to 10 missing chapters to queue.",
      apiQuotaCost:
        "0 AI calls for core Mathematics, Science, Physics, Chemistry, Biology, Social Science, Computer/AI subjects; 1 cached call (7 days) for regional/language subjects or if 'Deep AI Syllabus Lookup' is checked.",
      precautions: [
        "Leave 'Deep AI Syllabus Lookup' UNCHECKED unless the subject is missing from the curated board directory—Wikipedia/DuckDuckGo/OpenLibrary already enrich chapter lookups for free.",
        "Start by testing 1 to 3 chapters in a new subject before queueing 10 chapters at once.",
      ],
    },
    {
      stepNumber: 3,
      title: "Choose Quota & Generation Mode Before Running",
      action:
        "Choose 'Smart 1-Call AI (~1 req/chapter + Web Backup)' for full textbook-grade narrative notes & custom questions in a single request, OR pick '100% Free Web Mode (0 AI Quota)' when seeding starter drafts or when free keys are depleted.",
      apiQuotaCost:
        "AI_1GO = 1 LLM call per chapter (cached 24 hours). WEB_FREE = 0 LLM calls.",
      precautions: [
        "Keep question counts sensible (default 6 MCQ + 2 T/F + 2 Multi = 10 questions) and Notes Length on 'Standard' or 'Concise' so the unified JSON output completes comfortably inside free token limits.",
        "If all external free LLM endpoints hit 429 rate limits mid-batch, AI_1GO automatically falls back to Free Internet + YouTube synthesis so jobs still finish in one go instead of stalling.",
      ],
    },
    {
      stepNumber: 4,
      title: "Single Chapter Custom Generation (CONTENT_STUDIO Tab)",
      action:
        "Select Class, Subject, optional Target Chapter ('+ Create New Chapter Draft' or an existing chapter), enter a focused Chapter / Topic Title, configure question counts, keep YouTube auto-attach enabled, and click 'Generate Complete Chapter (1 AI Call)'.",
      apiQuotaCost: "1 LLM call (0 calls if repeated within 24h cache window)",
      precautions: [
        "Click generate once and wait for background polling (~3s intervals) to reach 100% COMPLETE.",
        "Never leave 'Opt-in Pollinations Diagram' checked on large 10-chapter batches unless needed—enable diagrams selectively for visual Science/Geography chapters.",
      ],
    },
    {
      stepNumber: 5,
      title: "Review, Inline-Edit & Verify Across All 6 Preview Tabs",
      action:
        "Select any completed job (`DONE`) and review all 6 tabs: Notes (HTML), Questions (edit stems, options, correct answers, explanations), Test (duration, passing %), Videos (playable YouTube previews), Sources (clickable web links), and Images.",
      apiQuotaCost: "0 AI calls (all local/MongoDB preview)",
      precautions: [
        "ALWAYS verify numerical calculations, chemical equations, historical dates, and marked `correctAnswers` before publishing to students.",
        "Confirm embedded YouTube videos play cleanly and match your class level; remove any off-topic clips using the trash icon.",
        "Do NOT include student personal data, exam answer keys from live private tests, or school PII inside chapter prompts.",
      ],
    },
    {
      stepNumber: 6,
      title: "Approve & Save Drafts (or Publish Live)",
      action:
        "Keep 'Publish live immediately' UNCHECKED to save safely as Unpublished Drafts (`isPublished: false`, `Test status: DRAFT`), or check it once reviewed. For batches, use 'Save All Ready' to save multiple completed chapters atomically.",
      apiQuotaCost: "0 AI calls (atomic MongoDB save)",
      precautions: [
        "Leave 'Confirm replace / append to existing chapter content' UNCHECKED unless you intentionally want to overwrite previously generated `aiGenerated: true` notes and questions on that chapter.",
        "Human-authored (`aiGenerated: false`) notes and manual questions are NEVER deleted by AI Studio overwrites.",
      ],
    },
    {
      stepNumber: 7,
      title: "Recovery & Cooldown Handling",
      action:
        "Hover over any red 'Cooldown' provider badge in the header to read the exact upstream error, then click 'Reset Cooldowns' (calls `POST /api/ai/providers/reset`) or click 'Retry / Run' on a job after resolving keys or waiting out a brief RPM window.",
      apiQuotaCost: "0 AI calls for Reset Cooldowns; 1 call on job retry",
      precautions: [
        "Wait 30-45 seconds if all 3 external providers hit upstream RPM limits during peak hours before clicking Retry.",
        "Check `Daily Quota: X/120 req` in the amber banner—once an organization hits its daily ceiling, switch to '100% Free Web Mode (0 AI Quota)' until UTC midnight reset.",
      ],
    },
  ] satisfies readonly AiStudioWorkflowStep[],

  providerStack: [
    {
      provider: "gemini",
      costTier: "Free Tier (No Credit Card Required)",
      activeModels: [
        "gemini-3.5-flash-lite",
        "gemini-flash-lite-latest",
        "gemini-3.1-flash-lite",
      ],
      purpose: "Primary fast structured JSON curriculum generation + optional STT fallback",
      rateLimitTips:
        "Google retires older experimental tags periodically; the router automatically checks /v1beta/models on HTTP 404. Avoid calling Gemini when WEB_FREE suffices.",
    },
    {
      provider: "groq",
      costTier: "Free Developer Tier (No Credit Card Required)",
      activeModels: ["openai/gpt-oss-120b", "qwen/qwen3.8-27b", "openai/gpt-oss-20b"],
      purpose: "Ultra-fast fallback JSON LLM + Whisper Large v3 Turbo speech-to-text",
      rateLimitTips:
        "Groq enforces strict Tokens-Per-Minute (TPM) limits on free accounts; keep batch size <= 5-10 chapters with 1.6s pacing.",
    },
    {
      provider: "openrouter",
      costTier: "Strict `:free` Models Only (No Billing Allowed)",
      activeModels: [
        "nvidia/nemotron-3.5-lightning:free",
        "nvidia/nemotron-3-ultra-550b-a55b:free",
        "z-ai/glm-5.3:free",
      ],
      purpose: "Tertiary multi-model `:free` backup pool with automatic /models `:free` discovery",
      rateLimitTips:
        "Only models ending in `:free` are permitted by code guard. Individual `:free` routes occasionally return temporary 429 upstream; the router auto-steps to the next `:free` model.",
    },
    {
      provider: "web-research",
      costTier: "100% Free / Unlimited (No Key Needed)",
      activeModels: ["Wikipedia REST API", "DuckDuckGo Instant Answer", "OpenLibrary Search"],
      purpose: "Supplies grounded factual excerpts and reference URLs without spending LLM quota",
      rateLimitTips: "Results are cached cleanly for 7 days in MongoDB `AICache`.",
    },
    {
      provider: "youtube",
      costTier: "Free Keyless oEmbed + Optional YouTube Data API v3",
      activeModels: ["YouTube HTML Search + youtube.com/oembed verifier"],
      purpose: "Discovers and verifies real, embeddable 11-char YouTube lecture IDs",
      rateLimitTips: "Cached for 7 days per search query; AI never invents fake YouTube URLs.",
    },
    {
      provider: "pollinations",
      costTier: "Keyless Free Tier (Opt-In Only)",
      activeModels: ["Pollinations Flux/SD", "Hugging Face ZeroGPU optional fallback"],
      purpose: "Generates schematic educational diagrams when the user opts in",
      rateLimitTips: "Disabled by default on batches to keep generation fast and deterministic.",
    },
  ] satisfies readonly AiProviderSpec[],

  environmentSafeguards: {
    requiredForDatabaseAndAuth: ["MONGODB_URI", "AUTH_SECRET", "CLOUDINARY_*", "FILEBASE_*"],
    optionalAiKeysZeroCard: [
      "GEMINI_API_KEY",
      "GROQ_API_KEY",
      "OPENROUTER_API_KEY",
      "YOUTUBE_API_KEY",
      "HF_TOKEN",
    ],
    quotaTuningEnvVars: {
      AI_PROVIDERS: "gemini,groq,openrouter",
      AI_CONCURRENCY_CAP: "2 (max simultaneous calls per provider)",
      AI_DAILY_ORG_REQUEST_LIMIT: "120 (hard fail-closed daily cap per organization)",
      AI_DAILY_ORG_TOKEN_LIMIT: "250000",
      GEMINI_MODEL: "Optional override (defaults to gemini-3.5-flash-lite)",
      GROQ_MODEL: "Optional override (defaults to openai/gpt-oss-120b)",
      OPENROUTER_MODEL: "Optional `:free`-suffixed override only",
    },
  },

  hardSecurityAndSafetyRules: [
    "NEVER expose API keys in `NEXT_PUBLIC_*` variables, client components, or browser network payloads.",
    "NEVER send student PII (names, emails, phones, grades, enrollment numbers) to any external AI provider.",
    "ALWAYS enforce `organizationId` isolation on reads, job creation, chapter creation, and publishing.",
    "ALWAYS tag generated LMS artifacts with `aiGenerated: true` and require explicit staff approval before live publishing.",
    "NEVER use OpenRouter models that lack the `:free` suffix or enable paid cloud TTS/image APIs.",
  ] as readonly string[],
} as const;

export default AI_CONTENT_STUDIO_RULES;
