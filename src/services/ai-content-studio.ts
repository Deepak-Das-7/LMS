import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import {
  AIContentJob,
  type IAiGeneratedPayload,
  type IAiGeneratedQuestionDraft,
} from "@/models/AIContentJob";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Organization } from "@/models/Organization";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import {
  extractJsonFromLlmText,
  sanitizeAiHtmlOutput,
  wrapDelimitedContext,
} from "@/lib/ai/guardrails";
import {
  researchCurriculumFromWeb,
  type WebResearchSource,
} from "@/lib/ai/providers/web-research";
import { searchEducationalYouTubeVideos } from "@/lib/ai/providers/youtube";
import { ApiHttpError } from "@/lib/utils/api-response";
import type { AiInvocationContext } from "@/lib/ai/types";

const OutlineSchema = z.object({
  chapterTitle: z.string().min(2).max(160),
  summary: z.string().min(8).max(1500),
  learningObjectives: z.array(z.string().min(2)).min(2).max(8),
  sections: z
    .array(
      z.object({
        heading: z.string().min(2).max(160),
        keyPoints: z.array(z.string().min(2)).min(1).max(6),
      })
    )
    .min(2)
    .max(10),
});

const NotesOutputSchema = z.object({
  title: z.string().min(2).max(180),
  description: z.string().min(4).max(1500),
  htmlContent: z.string().min(30),
});

const QuestionItemSchema = z.object({
  questionText: z.string().min(4).max(4000),
  type: z.enum(["MCQ", "TRUE_FALSE", "MULTI_SELECT"]),
  options: z
    .array(z.object({ id: z.string().min(1), text: z.string().min(1) }))
    .min(2)
    .max(5),
  correctAnswers: z.array(z.string().min(1)).min(1),
  marks: z.coerce.number().min(0.25).default(1),
  negativeMarks: z.coerce.number().min(0).default(0),
  explanation: z.string().min(2).max(3000),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
});

const TestMetaSchema = z.object({
  title: z.string().min(3).max(180),
  description: z.string().min(4).max(1500),
  instructions: z.string().min(4).max(3000),
  durationMinutes: z.coerce.number().int().min(5).max(240),
  passingPercentage: z.coerce.number().min(20).max(90),
});

const UnifiedChapterBundleSchema = z.object({
  outline: OutlineSchema,
  note: NotesOutputSchema,
  questions: z.array(QuestionItemSchema).min(1).max(35),
  test: TestMetaSchema,
  suggestedVideoQueries: z.array(z.string().min(3)).min(1).max(4),
});

async function isJobCancelled(jobId: string): Promise<boolean> {
  const doc = await AIContentJob.findById(jobId).select("status").lean();
  return !doc || doc.status === "CANCELLED";
}

function accumulateUsage(
  jobUsage: { promptTokens: number; completionTokens: number; totalTokens: number },
  stepUsage: { promptTokens: number; completionTokens: number; totalTokens: number }
) {
  jobUsage.promptTokens += stepUsage.promptTokens;
  jobUsage.completionTokens += stepUsage.completionTokens;
  jobUsage.totalTokens += stepUsage.totalTokens;
}

/** Synthesizes structured student notes & review questions directly from live web extracts without consuming LLM quota. */
function synthesizeChapterDraftFromWeb(params: {
  board: string;
  className: string;
  subjectName: string;
  chapterTitle: string;
  language: string;
  sources: WebResearchSource[];
  mcqCount: number;
  tfCount: number;
  fallbackNotice?: string;
}): {
  outline: NonNullable<IAiGeneratedPayload["outline"]>;
  note: NonNullable<IAiGeneratedPayload["note"]>;
  questions: IAiGeneratedQuestionDraft[];
  test: NonNullable<IAiGeneratedPayload["test"]>;
  suggestedVideoQueries: string[];
} {
  const {
    board,
    className,
    subjectName,
    chapterTitle,
    sources,
    mcqCount,
    tfCount,
    fallbackNotice,
  } = params;
  const primaryText =
    sources
      .filter((s) => s.provider !== "openlibrary")
      .map((s) => s.snippet)
      .join(" ") ||
    `${chapterTitle} is a core chapter in ${board} ${className} ${subjectName}. Study its fundamental principles, key definitions, standard formulas, and board practice problems.`;

  const sentences = primaryText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 25)
    .slice(0, 12);

  const outline = {
    chapterTitle: chapterTitle.slice(0, 160),
    summary:
      sentences[0]?.slice(0, 300) ||
      `${board} ${className} ${subjectName}: Concept overview and exam study guide for ${chapterTitle}.`,
    learningObjectives: [
      `Understand the core principles and terminology of ${chapterTitle}.`,
      `Connect real-world examples and ${board} textbook concepts systematically.`,
      `Solve conceptual, True/False, and board-style practice questions accurately.`,
    ],
    sections: [
      {
        heading: "Core Concept Introduction",
        keyPoints: sentences.slice(0, 3).length
          ? sentences.slice(0, 3)
          : [`Fundamental principles of ${chapterTitle} in ${subjectName}.`],
      },
      {
        heading: "Key Facts & Study Takeaways",
        keyPoints: sentences.slice(3, 6).length
          ? sentences.slice(3, 6)
          : [`Review definitions, formulas, and chapter exercises from ${board} syllabus.`],
      },
    ],
  };

  const overviewParas =
    sentences.slice(0, 4).map((s) => `<p>${s}</p>`).join("\n") ||
    `<p>${outline.summary}</p>`;

  const keyTakeawaysHtml =
    sentences.slice(4, 9).length > 0
      ? `<ul>${sentences
          .slice(4, 9)
          .map((s) => `<li>${s}</li>`)
          .join("")}</ul>`
      : `<ul><li>Revise key terms and definitions in ${chapterTitle}.</li><li>Practice examples aligned with ${board} ${className} ${subjectName}.</li></ul>`;

  const sourcesHtml =
    sources.length > 0
      ? `<h3>Verified Reference Sources</h3><ul>${sources
          .map(
            (s) =>
              `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.title}</a> — ${s.snippet.slice(
                0,
                160
              )}...</li>`
          )
          .join("")}</ul>`
      : "";

  const noticeLine = fallbackNotice
    ? `<blockquote><strong>Note:</strong> ${fallbackNotice}</blockquote>`
    : `<p><em>Compiled cleanly via Free Web &amp; YouTube Mode (0 AI quota used) for ${className} · ${subjectName}.</em></p>`;

  const htmlContent = sanitizeAiHtmlOutput(`
    <h2>${chapterTitle} — Study Guide (${board})</h2>
    ${noticeLine}
    <h3>Learning Objectives</h3>
    <ul>${outline.learningObjectives.map((o) => `<li>${o}</li>`).join("")}</ul>
    <h3>Concept Overview</h3>
    ${overviewParas}
    <h3>Important Points to Remember</h3>
    ${keyTakeawaysHtml}
    ${sourcesHtml}
  `);

  const questions: IAiGeneratedQuestionDraft[] = [];
  const totalWantedMcq = Math.min(4, Math.max(1, mcqCount));
  for (let i = 0; i < totalWantedMcq; i += 1) {
    const fact =
      sentences[i] ||
      `${chapterTitle} forms an essential part of the ${board} ${className} ${subjectName} curriculum.`;
    questions.push({
      questionText: `Regarding "${chapterTitle}" (${subjectName}), which statement is accurate?`,
      type: "MCQ",
      options: [
        { id: "a", text: fact.slice(0, 220) },
        {
          id: "b",
          text: `${chapterTitle} has zero conceptual link to ${subjectName} or ${board}.`,
        },
        {
          id: "c",
          text: "None of the scientific/academic definitions apply in this unit.",
        },
        {
          id: "d",
          text: "Only non-academic trivia is examined here.",
        },
      ],
      correctAnswers: ["a"],
      marks: 1,
      negativeMarks: 0,
      explanation: `Source takeaway: ${fact.slice(0, 320)}`,
      difficulty: "MEDIUM",
    });
  }

  for (let i = 0; i < Math.min(2, tfCount); i += 1) {
    const fact =
      sentences[i + 1] ||
      `${chapterTitle} builds foundational concepts required in ${className} ${subjectName}.`;
    questions.push({
      questionText: `True or False: ${fact.slice(0, 260)}`,
      type: "TRUE_FALSE",
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswers: ["true"],
      marks: 1,
      negativeMarks: 0,
      explanation: `Verified from reference notes: ${fact.slice(0, 280)}`,
      difficulty: "EASY",
    });
  }

  return {
    outline,
    note: {
      title: `${chapterTitle} — Study Notes`.slice(0, 180),
      description: `${board} ${className} ${subjectName} study notes compiled from internet educational sources.`,
      htmlContent,
    },
    questions,
    test: {
      title: `${chapterTitle} Practice Check`.slice(0, 180),
      description: `Starter concept check for ${chapterTitle} (${className} ${subjectName}).`,
      instructions:
        "Read each question carefully. Review draft questions before publishing live.",
      durationMinutes: 15,
      passingPercentage: 40,
    },
    suggestedVideoQueries: [
      `${board} ${className} ${subjectName} ${chapterTitle}`,
      `${chapterTitle} ${subjectName} full chapter explanation`,
    ],
  };
}

/**
 * Normalizes minor LLM JSON quirks cleanly in code so we don't burn a second LLM repair call.
 */
function normalizeChapterBundleRaw(
  raw: unknown,
  meta: {
    board: string;
    className: string;
    subjectName: string;
    chapterTitle: string;
    language: string;
    testQuestionCount: number;
    sources: WebResearchSource[];
  }
) {
  const obj = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const rawOutline = (obj.outline && typeof obj.outline === "object"
    ? obj.outline
    : {}) as Record<string, unknown>;
  const rawNote = (obj.note && typeof obj.note === "object" ? obj.note : {}) as Record<
    string,
    unknown
  >;
  const rawTest = (obj.test && typeof obj.test === "object" ? obj.test : {}) as Record<
    string,
    unknown
  >;

  const outlineObjectives = Array.isArray(rawOutline.learningObjectives)
    ? rawOutline.learningObjectives.map((x) => String(x || "").trim()).filter(Boolean)
    : [];
  while (outlineObjectives.length < 2) {
    outlineObjectives.push(
      outlineObjectives.length === 0
        ? `Understand key concepts of ${meta.chapterTitle}.`
        : `Apply ${meta.board} problem-solving methods for ${meta.chapterTitle}.`
    );
  }

  const rawSections = Array.isArray(rawOutline.sections) ? rawOutline.sections : [];
  const sections = rawSections
    .map((sec) => {
      const s = (sec && typeof sec === "object" ? sec : {}) as Record<string, unknown>;
      const kp = Array.isArray(s.keyPoints)
        ? s.keyPoints.map((x) => String(x || "").trim()).filter(Boolean)
        : [];
      return {
        heading: String(s.heading || "Key Concept").trim().slice(0, 160),
        keyPoints: kp.length ? kp.slice(0, 6) : [`Core takeaway for ${meta.chapterTitle}.`],
      };
    })
    .filter((s) => s.heading.length >= 2)
    .slice(0, 10);

  while (sections.length < 2) {
    sections.push({
      heading: sections.length === 0 ? "Core Concepts" : "Exam Revision Points",
      keyPoints: [`Review definitions, examples, and exercises for ${meta.chapterTitle}.`],
    });
  }

  const outline = {
    chapterTitle: String(rawOutline.chapterTitle || meta.chapterTitle)
      .trim()
      .slice(0, 160),
    summary: String(
      rawOutline.summary ||
        `${meta.board} ${meta.className} ${meta.subjectName}: Comprehensive study guide for ${meta.chapterTitle}.`
    )
      .trim()
      .slice(0, 1500),
    learningObjectives: outlineObjectives.slice(0, 8),
    sections,
  };

  let rawHtml = String(rawNote.htmlContent || "").trim();
  if (rawHtml.length < 30) {
    rawHtml = `<h2>${outline.chapterTitle}</h2><p>${outline.summary}</p><ul>${outlineObjectives
      .map((o) => `<li>${o}</li>`)
      .join("")}</ul>`;
  }

  let finalHtml = sanitizeAiHtmlOutput(rawHtml);
  if (meta.sources.length > 0 && !finalHtml.includes("Verified Reference Sources")) {
    const refsHtml = `<hr /><h3>Verified Reference Sources</h3><ul>${meta.sources
      .slice(0, 4)
      .map(
        (s) =>
          `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.title}</a></li>`
      )
      .join("")}</ul>`;
    finalHtml = sanitizeAiHtmlOutput(`${finalHtml}\n${refsHtml}`);
  }

  const note = {
    title: String(rawNote.title || `${meta.chapterTitle} — Study Notes`)
      .trim()
      .slice(0, 180),
    description: String(
      rawNote.description || outline.summary
    )
      .trim()
      .slice(0, 1500),
    htmlContent: finalHtml,
  };

  const rawQuestions = Array.isArray(obj.questions)
    ? obj.questions
    : Array.isArray(rawNote.questions)
      ? rawNote.questions
      : [];

  const questions = rawQuestions
    .map((qRaw) => {
      const q = (qRaw && typeof qRaw === "object" ? qRaw : {}) as Record<string, unknown>;
      const typeToken = String(q.type || "MCQ")
        .trim()
        .toUpperCase()
        .replace(/[-\s]/g, "_");
      const type: "MCQ" | "TRUE_FALSE" | "MULTI_SELECT" =
        typeToken.includes("TRUE") || typeToken === "TF" || typeToken === "BOOLEAN"
          ? "TRUE_FALSE"
          : typeToken.includes("MULTI") || typeToken.includes("CHECKBOX")
            ? "MULTI_SELECT"
            : "MCQ";

      const rawOpts = Array.isArray(q.options) ? q.options : [];
      let options: Array<{ id: string; text: string }> = rawOpts
        .map((opt, idx) => {
          if (typeof opt === "string") {
            return { id: String.fromCharCode(97 + idx), text: opt.trim() };
          }
          const o = (opt && typeof opt === "object" ? opt : {}) as Record<string, unknown>;
          return {
            id: String(o.id || String.fromCharCode(97 + idx))
              .trim()
              .toLowerCase(),
            text: String(o.text || o.label || "").trim(),
          };
        })
        .filter((o) => o.id && o.text)
        .slice(0, 5);

      if (type === "TRUE_FALSE" && options.length < 2) {
        options = [
          { id: "true", text: "True" },
          { id: "false", text: "False" },
        ];
      }

      const rawCorrect = Array.isArray(q.correctAnswers)
        ? q.correctAnswers
        : q.correctAnswer !== undefined
          ? [q.correctAnswer]
          : q.answer !== undefined
            ? [q.answer]
            : [];

      const validIds = new Set(options.map((o) => o.id.toLowerCase()));
      const mappedCorrect = rawCorrect
        .map((c) => {
          const val = String(c || "").trim();
          const low = val.toLowerCase();
          if (validIds.has(low)) return low;
          const matchedOpt = options.find((o) => o.text.toLowerCase() === low);
          if (matchedOpt) return matchedOpt.id;
          const idx = Number(low);
          if (Number.isInteger(idx) && options[idx]) return options[idx].id;
          return "";
        })
        .filter(Boolean);

      const diffRaw = String(q.difficulty || "MEDIUM").trim().toUpperCase();
      const difficulty: "EASY" | "MEDIUM" | "HARD" =
        diffRaw === "EASY" || diffRaw === "HARD" ? diffRaw : "MEDIUM";

      return {
        questionText: String(q.questionText || q.question || "").trim().slice(0, 4000),
        type,
        options,
        correctAnswers:
          mappedCorrect.length > 0
            ? Array.from(new Set(mappedCorrect))
            : options[0]
              ? [options[0].id]
              : [],
        marks: Math.max(0.25, Number(q.marks) || 1),
        negativeMarks: Math.max(0, Number(q.negativeMarks) || 0),
        explanation: String(
          q.explanation || `Review concept notes for ${meta.chapterTitle}.`
        )
          .trim()
          .slice(0, 3000),
        difficulty,
      };
    })
    .filter((q) => q.questionText.length >= 4 && q.options.length >= 2 && q.correctAnswers.length >= 1)
    .slice(0, 35);

  const rawDuration = Number(rawTest.durationMinutes);
  const rawPassing = Number(rawTest.passingPercentage);
  const test = {
    title: String(rawTest.title || `${meta.chapterTitle} Practice Test`)
      .trim()
      .slice(0, 180),
    description: String(
      rawTest.description ||
        `Practice test covering ${meta.chapterTitle} (${meta.board} ${meta.className} ${meta.subjectName}).`
    )
      .trim()
      .slice(0, 1500),
    instructions: String(
      rawTest.instructions ||
        "Read every question carefully before answering. Explanations are available after submission."
    )
      .trim()
      .slice(0, 3000),
    durationMinutes:
      Number.isFinite(rawDuration) && rawDuration >= 5 && rawDuration <= 240
        ? Math.round(rawDuration)
        : Math.max(15, Math.min(60, Math.round(meta.testQuestionCount * 2))),
    passingPercentage:
      Number.isFinite(rawPassing) && rawPassing >= 20 && rawPassing <= 90
        ? Math.round(rawPassing)
        : 40,
  };

  const suggestedVideoQueries = Array.isArray(obj.suggestedVideoQueries)
    ? obj.suggestedVideoQueries
        .map((q) => String(q || "").trim())
        .filter((q) => q.length >= 3)
        .slice(0, 4)
    : [];
  if (suggestedVideoQueries.length === 0) {
    suggestedVideoQueries.push(
      `${meta.board} ${meta.className} ${meta.subjectName} ${meta.chapterTitle}`
    );
  }

  return { outline, note, questions, test, suggestedVideoQueries };
}

/**
 * Executes a background AIContentJob in a 1-Go quota-saving pipeline:
 * 0) Free Internet Research (Wikipedia, DuckDuckGo, OpenLibrary — 0 LLM calls!)
 * 1) Unified Single-Call AI Generation (Outline + Notes + Questions + Test in 1 API request!)
 *    with programmatic normalization + automatic Web-Synthesizer fallback if external APIs throttle.
 * 2) Real YouTube lecture links (Data API v3 or keyless YouTube + oEmbed verification)
 * 3) Optional Pollinations diagram generation (keyless, opt-in)
 */
export async function runAiContentJob(jobId: string): Promise<void> {
  await connectDB();
  ensureModelsRegistered();

  const job = await AIContentJob.findById(jobId);
  if (!job || job.status === "CANCELLED") return;

  const [cls, subject, org] = await Promise.all([
    ClassModel.findOne({
      _id: job.input.classId,
      organizationId: job.organizationId,
    })
      .select("name")
      .lean(),
    Subject.findOne({
      _id: job.input.subjectId,
      organizationId: job.organizationId,
    })
      .select("name")
      .lean(),
    Organization.findById(job.organizationId).select("slug").lean(),
  ]);

  const className = cls?.name || "Class";
  const subjectName = subject?.name || "Subject";
  const orgSlug = org?.slug || "default";

  const ctx: AiInvocationContext = {
    organizationId: job.organizationId.toString(),
    actorId: job.createdBy.toString(),
    actorRole: "TEACHER",
    task: "ai-content-studio",
    targetType: "AIContentJob",
    targetId: job._id.toString(),
  };

  const startTime = Date.now();
  const payload: IAiGeneratedPayload = {};
  const usage = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };
  let lastProvider = "";
  let lastModel = "";

  try {
    // ------------------------------------------------------------------
    // STEP 0: Zero-Quota Free Internet Web Research (0 LLM calls!)
    // ------------------------------------------------------------------
    job.status = "RUNNING";
    job.step = "WEB_RESEARCH";
    job.progress = 15;
    await job.save();

    const web = await researchCurriculumFromWeb({
      board: job.input.board,
      className,
      subjectName,
      topic: job.input.chapterTitle,
      language: job.input.language,
      allowAiGrounding: false,
    });
    payload.webSources = web.sources;

    const useWebOnly =
      job.input.generationMode === "WEB_FREE" || !aiRouter.hasAnyLlmConfigured();

    if (useWebOnly) {
      job.step = "WEB_SYNTHESIS";
      job.progress = 60;
      job.generatedPayload = { ...payload };
      await job.save();

      const synth = synthesizeChapterDraftFromWeb({
        board: job.input.board,
        className,
        subjectName,
        chapterTitle: job.input.chapterTitle,
        language: job.input.language,
        sources: web.sources,
        mcqCount: job.input.mcqCount,
        tfCount: job.input.tfCount,
      });

      payload.outline = synth.outline;
      payload.note = synth.note;
      payload.questions = synth.questions;
      payload.test = synth.test;
      payload.suggestedVideoQueries = synth.suggestedVideoQueries;
      lastProvider = "web-synthesizer";
      lastModel = "wikipedia-ddg-openlibrary";
    } else {
      // ------------------------------------------------------------------
      // STEP 1: Single Unified LLM Call (Saves 75-80% free API quota!)
      // ------------------------------------------------------------------
      if (await isJobCancelled(jobId)) return;
      job.step = "GENERATING";
      job.progress = 35;
      job.generatedPayload = { ...payload };
      await job.save();

      const delimitedWebBlock = web.combinedContext
        ? `\n\nGrounded Internet Reference Sources:\n${wrapDelimitedContext(
            "internet_curriculum_sources",
            web.combinedContext.slice(0, 3200)
          )}`
        : "";

      const lengthGuidance =
        job.input.notesLength === "SHORT"
          ? "concise exam revision HTML notes (~380-550 words)"
          : job.input.notesLength === "DETAILED"
            ? "thorough textbook-grade HTML study notes with derivations, formulas, comparison table, and 2 solved examples (~1000-1400 words)"
            : "well-structured student-friendly HTML study notes with definitions, key formulas/rules, and 2 solved examples (~650-900 words)";

      const mcqReq = Math.max(0, job.input.mcqCount);
      const tfReq = Math.max(0, job.input.tfCount);
      const msReq = Math.max(0, job.input.multiSelectCount);
      const totalRequestedQs = Math.max(1, mcqReq + tfReq + msReq);

      const promptText = `Build a complete, coherent ${job.input.board} study package in ${job.input.language} for:
- Class: ${className}
- Subject: ${subjectName}
- Chapter: ${job.input.chapterTitle}
- Difficulty: ${job.input.difficulty}${delimitedWebBlock}

Generate ALL sections cleanly inside ONE strict JSON object matching these exact keys:
{
  "outline": {
    "chapterTitle": string,
    "summary": string,
    "learningObjectives": string[] (3-5 concise objectives),
    "sections": [{ "heading": string, "keyPoints": string[] }] (2-5 sections)
  },
  "note": {
    "title": string,
    "description": string,
    "htmlContent": string (${lengthGuidance}; semantic HTML tags <h2>, <h3>, <p>, <ul>, <li>, <table>, <strong>, <blockquote> ONLY; no <script>/<style>/<iframe>)
  },
  "questions": [
    (Generate ${totalRequestedQs} questions: ${mcqReq} MCQ, ${tfReq} TRUE_FALSE, ${msReq} MULTI_SELECT)
    {
      "questionText": string,
      "type": "MCQ" | "TRUE_FALSE" | "MULTI_SELECT",
      "options": [{ "id": "a", "text": string }, ...] (use "true"/"false" ids for TRUE_FALSE),
      "correctAnswers": ["a"] (list matching option id(s)),
      "marks": 1,
      "negativeMarks": 0,
      "explanation": string,
      "difficulty": "EASY" | "MEDIUM" | "HARD"
    }
  ],
  "test": {
    "title": string,
    "description": string,
    "instructions": string,
    "durationMinutes": number (15-60),
    "passingPercentage": number (35-50)
  },
  "suggestedVideoQueries": string[] (2 focused educational YouTube search strings)
}`;

      const normalizeMeta = {
        board: job.input.board,
        className,
        subjectName,
        chapterTitle: job.input.chapterTitle,
        language: job.input.language,
        testQuestionCount: job.input.testQuestionCount,
        sources: web.sources,
      };

      try {
        const aiRes = await aiRouter.generateText(
          ctx,
          {
            systemPrompt:
              "You are an expert Indian school curriculum designer (CBSE, NCERT, JCERT, ICSE, State Boards). Ground content in <lms_context> sources and output strictly ONE valid JSON object.",
            prompt: promptText,
            temperature: 0.25,
            maxTokens: 5200,
            cacheTtlSeconds: 24 * 3600,
          },
          { jsonMode: true }
        );

        accumulateUsage(usage, aiRes.usage);
        lastProvider = aiRes.provider;
        lastModel = aiRes.model;

        let validatedBundle: z.infer<typeof UnifiedChapterBundleSchema> | null = null;
        try {
          const parsedRaw = extractJsonFromLlmText(aiRes.data);
          const normalized = normalizeChapterBundleRaw(parsedRaw, normalizeMeta);
          const check = UnifiedChapterBundleSchema.safeParse(normalized);
          if (check.success) {
            validatedBundle = check.data;
          }
        } catch {
          validatedBundle = null;
        }

        // Single concise repair pass ONLY if JSON extraction + programmatic normalizer both failed
        if (!validatedBundle) {
          const repairRes = await aiRouter.generateText(
            ctx,
            {
              systemPrompt: "Fix the broken JSON into one valid JSON object. Return JSON ONLY.",
              prompt: `Convert this into valid JSON with keys outline, note, questions, test, suggestedVideoQueries:\n${aiRes.data.slice(
                0,
                5500
              )}`,
              temperature: 0.1,
              maxTokens: 4200,
              skipCache: true,
            },
            { jsonMode: true }
          );
          accumulateUsage(usage, repairRes.usage);
          lastProvider = repairRes.provider;
          lastModel = repairRes.model;

          const repairedRaw = extractJsonFromLlmText(repairRes.data);
          const normalizedRepair = normalizeChapterBundleRaw(repairedRaw, normalizeMeta);
          const recheck = UnifiedChapterBundleSchema.safeParse(normalizedRepair);
          if (!recheck.success) {
            throw new Error(
              recheck.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")
            );
          }
          validatedBundle = recheck.data;
        }

        payload.outline = validatedBundle.outline;
        payload.note = validatedBundle.note;
        payload.questions = validatedBundle.questions;
        payload.test = validatedBundle.test;
        payload.suggestedVideoQueries = validatedBundle.suggestedVideoQueries;
      } catch (aiErr) {
        // Respect strict org daily quota cap if blocked intentionally, otherwise guarantee 1-go completion via Free Web Synthesis
        if (aiErr instanceof ApiHttpError && aiErr.status === 429) {
          throw aiErr;
        }
        const reason =
          aiErr instanceof Error ? aiErr.message.slice(0, 180) : "Free LLM endpoints busy";
        const synth = synthesizeChapterDraftFromWeb({
          board: job.input.board,
          className,
          subjectName,
          chapterTitle: job.input.chapterTitle,
          language: job.input.language,
          sources: web.sources,
          mcqCount: job.input.mcqCount,
          tfCount: job.input.tfCount,
          fallbackNotice: `Auto-completed using Free Internet Research & YouTube because upstream free LLM endpoints were temporarily busy (${reason}). You can edit this draft directly or click Retry anytime.`,
        });
        payload.outline = synth.outline;
        payload.note = synth.note;
        payload.questions = synth.questions;
        payload.test = synth.test;
        payload.suggestedVideoQueries = synth.suggestedVideoQueries;
        lastProvider = "web-fallback";
        lastModel = "wikipedia-ddg-openlibrary";
      }
    }

    if (await isJobCancelled(jobId)) return;
    job.step = "VIDEOS";
    job.progress = 84;
    job.provider = lastProvider;
    job.set("model", lastModel);
    job.tokenUsage = { ...usage };
    job.generatedPayload = { ...payload };
    await job.save();

    // ------------------------------------------------------------------
    // STEP 2: Real YouTube Videos (API v3 OR Free Keyless YouTube + oEmbed Verification)
    // ------------------------------------------------------------------
    if (job.input.includeVideos) {
      const yt = await searchEducationalYouTubeVideos({
        queries: payload.suggestedVideoQueries || [
          `${job.input.board} ${className} ${subjectName} ${job.input.chapterTitle}`,
        ],
        maxResults: 3,
      });
      payload.videos = yt.videos;
      payload.suggestedVideoQueries = yt.suggestedQueries;
    } else {
      payload.videos = [];
    }

    if (await isJobCancelled(jobId)) return;

    // ------------------------------------------------------------------
    // STEP 3: Opt-in Educational Diagrams (Keyless Pollinations primary)
    // ------------------------------------------------------------------
    if (job.input.generateDiagrams) {
      job.step = "IMAGES";
      job.progress = 95;
      await job.save();

      const diagramSpecs = [
        {
          label: "Chapter Concept Diagram",
          prompt: `${className} ${subjectName} ${job.input.chapterTitle} educational textbook concept diagram`,
        },
      ];

      const images: Array<{ label: string; prompt: string; url: string }> = [];
      for (const spec of diagramSpecs) {
        const asset = await aiRouter.image({
          prompt: spec.prompt,
          label: spec.label,
          organizationSlug: orgSlug,
        });
        if (asset?.url) {
          images.push({ label: spec.label, prompt: spec.prompt, url: asset.url });
        }
      }
      payload.images = images;
      if (images[0] && payload.note) {
        payload.note.thumbnail = images[0].url;
      }
      if (images[0] && payload.questions && payload.questions[0]) {
        payload.questions[0].questionImage = images[0].url;
      }
    }

    if (await isJobCancelled(jobId)) return;

    job.status = "DONE";
    job.step = "COMPLETE";
    job.progress = 100;
    job.provider = lastProvider;
    job.set("model", lastModel);
    job.tokenUsage = { ...usage };
    job.generatedPayload = payload;
    await job.save();

    await recordAiAuditLog({
      ctx,
      action: "CONTENT_JOB_COMPLETE",
      provider: lastProvider,
      model: lastModel,
      tokensUsed: usage.totalTokens,
      latencyMs: Date.now() - startTime,
      success: true,
      detail: `1-Go pipeline (${lastProvider}): ${web.sources.length} web sources, ${
        payload.questions?.length || 0
      } Qs, ${payload.videos?.length || 0} YouTube videos`,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "AI content generation pipeline failed";
    job.status = "FAILED";
    job.error = message.slice(0, 950);
    job.provider = lastProvider || job.provider;
    job.set("model", lastModel || String(job.get("model") || ""));
    job.tokenUsage = { ...usage };
    job.generatedPayload = payload;
    await job.save();

    await recordAiAuditLog({
      ctx,
      action: "CONTENT_JOB_FAIL",
      provider: lastProvider || "router",
      model: lastModel,
      tokensUsed: usage.totalTokens,
      latencyMs: Date.now() - startTime,
      success: false,
      detail: message,
    });
  }
}

export async function runBatchAiContentJobs(jobIds: string[]): Promise<void> {
  for (let i = 0; i < jobIds.length; i += 1) {
    await runAiContentJob(jobIds[i]);
    if (i < jobIds.length - 1) {
      // Pace batch chapters by 1.6s to stay comfortably inside free RPM limits
      await new Promise((r) => setTimeout(r, 1600));
    }
  }
}
