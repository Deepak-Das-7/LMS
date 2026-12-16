import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { AIContentJob, type IAiGeneratedPayload } from "@/models/AIContentJob";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Organization } from "@/models/Organization";
import {
  aiRouter,
  recordAiAuditLog,
} from "@/lib/ai/router";
import {
  sanitizeAiHtmlOutput,
  wrapDelimitedContext,
} from "@/lib/ai/guardrails";
import { researchCurriculumFromWeb } from "@/lib/ai/providers/web-research";
import { searchEducationalYouTubeVideos } from "@/lib/ai/providers/youtube";
import type { AiInvocationContext } from "@/lib/ai/types";

const OutlineSchema = z.object({
  chapterTitle: z.string().min(2).max(180),
  summary: z.string().min(10).max(1500),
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
  suggestedVideoQueries: z.array(z.string().min(3)).min(1).max(4).optional(),
  diagramPrompts: z
    .array(
      z.object({
        label: z.string().min(2).max(100),
        prompt: z.string().min(5).max(320),
      })
    )
    .max(2)
    .optional(),
});

const NotesOutputSchema = z.object({
  title: z.string().min(3).max(180),
  description: z.string().min(5).max(1500),
  htmlContent: z.string().min(40),
});

const QuestionItemSchema = z.object({
  questionText: z.string().min(5).max(4000),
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

const QuestionsArraySchema = z.object({
  questions: z.array(QuestionItemSchema).min(1).max(35),
});

const TestMetaSchema = z.object({
  title: z.string().min(3).max(180),
  description: z.string().min(5).max(1500),
  instructions: z.string().min(5).max(3000),
  durationMinutes: z.coerce.number().int().min(5).max(240),
  passingPercentage: z.coerce.number().min(20).max(90),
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

/**
 * Executes a background AIContentJob step-by-step:
 * 0) Free Internet Web Research (Wikipedia, DuckDuckGo, Gemini Search Grounding)
 * 1) Chapter outline JSON grounded in web sources
 * 2) Theory/Notes sanitized HTML
 * 3) Question bank drafts (MCQ / TRUE_FALSE / MULTI_SELECT)
 * 4) Practice/Mock Test configuration
 * 5) Real YouTube lecture links (Data API v3 or keyless YouTube + oEmbed verification)
 * 6) Optional Pollinations diagram generation (only when opt-in)
 */
export async function runAiContentJob(jobId: string): Promise<void> {
  await connectDB();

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

  if (!aiRouter.hasAnyLlmConfigured()) {
    job.status = "FAILED";
    job.step = "CONFIG_CHECK";
    job.error =
      "No free-tier LLM API key configured. Add GEMINI_API_KEY, GROQ_API_KEY, or OPENROUTER_API_KEY in .env.local.";
    await job.save();
    await recordAiAuditLog({
      ctx,
      action: "CONTENT_JOB_FAIL",
      provider: "none",
      model: "",
      success: false,
      detail: job.error,
    });
    return;
  }

  const startTime = Date.now();
  const payload: IAiGeneratedPayload = {};
  const usage = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };
  let lastProvider = "";
  let lastModel = "";

  try {
    // ------------------------------------------------------------------
    // STEP 0: Free Internet Research Grounding (Wikipedia + DDG + Gemini Web)
    // ------------------------------------------------------------------
    job.status = "RUNNING";
    job.step = "WEB_RESEARCH";
    job.progress = 8;
    await job.save();

    const web = await researchCurriculumFromWeb({
      board: job.input.board,
      className,
      subjectName,
      topic: job.input.chapterTitle,
      language: job.input.language,
    });
    payload.webSources = web.sources;

    const delimitedWebBlock = web.combinedContext
      ? `\n\nGrounded Internet Reference Materials:\n${wrapDelimitedContext(
          "internet_curriculum_sources",
          web.combinedContext
        )}`
      : "";

    if (await isJobCancelled(jobId)) return;
    job.step = "OUTLINE";
    job.progress = 18;
    job.generatedPayload = { ...payload };
    await job.save();

    // ------------------------------------------------------------------
    // STEP 1: Structured Chapter Outline (JSON)
    // ------------------------------------------------------------------
    const outlineRes = await aiRouter.generateJSON(ctx, {
      systemPrompt:
        "You are an expert CBSE/NCERT/JCERT/Indian School Board curriculum designer. Ground the outline cleanly in the internet reference sources inside <lms_context>. Output strictly valid JSON.",
      prompt: `Create a structured chapter outline for:
- Board: ${job.input.board}
- Class: ${className}
- Subject: ${subjectName}
- Chapter / Topic: ${job.input.chapterTitle}
- Language: ${job.input.language}
- Difficulty: ${job.input.difficulty}${delimitedWebBlock}

Return JSON:
{
  "chapterTitle": string,
  "summary": string,
  "learningObjectives": string[] (3-6 clear objectives),
  "sections": [{ "heading": string, "keyPoints": string[] }],
  "suggestedVideoQueries": string[] (2-3 educational YouTube search strings like "${job.input.board} ${className} ${subjectName} ${job.input.chapterTitle} full chapter"),
  "diagramPrompts": [{ "label": string, "prompt": string }] (1-2 educational schematic prompts)
}`,
      schema: OutlineSchema,
      temperature: 0.25,
      maxTokens: 1700,
    });

    accumulateUsage(usage, outlineRes.usage);
    lastProvider = outlineRes.provider;
    lastModel = outlineRes.model;
    payload.outline = {
      chapterTitle: outlineRes.data.chapterTitle,
      summary: outlineRes.data.summary,
      learningObjectives: outlineRes.data.learningObjectives,
      sections: outlineRes.data.sections,
    };
    payload.suggestedVideoQueries = outlineRes.data.suggestedVideoQueries?.length
      ? outlineRes.data.suggestedVideoQueries
      : [`${job.input.board} ${className} ${subjectName} ${job.input.chapterTitle}`];

    if (await isJobCancelled(jobId)) return;
    job.step = "NOTES";
    job.progress = 38;
    job.provider = lastProvider;
    job.set("model", lastModel);
    job.tokenUsage = { ...usage };
    job.generatedPayload = { ...payload };
    await job.save();

    // ------------------------------------------------------------------
    // STEP 2: Theory & Study Notes (Web-Researched Sanitized HTML)
    // ------------------------------------------------------------------
    const lengthGuidance =
      job.input.notesLength === "SHORT"
        ? "concise revision notes (~450-650 words)"
        : job.input.notesLength === "DETAILED"
          ? "comprehensive textbook-grade chapter notes with derivations, solved examples, formulas, comparison tables, and NCERT/board practice highlights (~1300-1900 words)"
          : "well-structured student-friendly study notes with definitions, key formulas/rules, and solved examples (~800-1100 words)";

    const notesRes = await aiRouter.generateJSON(ctx, {
      systemPrompt:
        "You are an expert Indian board textbook author writing student-ready HTML study notes from retrieved internet sources and syllabus requirements. Use semantic HTML (<h2>, <h3>, <p>, <ul>, <li>, <table>, <strong>, <blockquote>). Never output <script>, <style>, or <iframe>. Return JSON only.",
      prompt: `Write ${lengthGuidance} in ${job.input.language} for:
- Board: ${job.input.board}, Class: ${className}, Subject: ${subjectName}, Chapter: ${job.input.chapterTitle}
- Target Difficulty: ${job.input.difficulty}
- Approved Outline: ${JSON.stringify(payload.outline)}${delimitedWebBlock}

Structure clearly with: Learning Objectives, Core Concepts & Definitions, Important Formulas / Rules, At least 2 Step-by-Step Solved Examples, Quick Comparison Table or Summary Points, and Common Board Exam Mistakes to Avoid.

Return JSON:
{
  "title": string,
  "description": string,
  "htmlContent": string (valid sanitized semantic HTML)
}`,
      schema: NotesOutputSchema,
      temperature: 0.3,
      maxTokens: 3400,
    });

    accumulateUsage(usage, notesRes.usage);
    lastProvider = notesRes.provider;
    lastModel = notesRes.model;

    let finalHtml = sanitizeAiHtmlOutput(notesRes.data.htmlContent);
    if (web.sources.length > 0 && !finalHtml.includes("Verified Reference Sources")) {
      const refsHtml = `<hr /><h3>Verified Reference Sources</h3><ul>${web.sources
        .slice(0, 4)
        .map(
          (s) =>
            `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.title}</a></li>`
        )
        .join("")}</ul>`;
      finalHtml = sanitizeAiHtmlOutput(`${finalHtml}\n${refsHtml}`);
    }

    payload.note = {
      title: notesRes.data.title,
      description: notesRes.data.description,
      htmlContent: finalHtml,
    };

    if (await isJobCancelled(jobId)) return;
    job.step = "QUESTIONS";
    job.progress = 60;
    job.tokenUsage = { ...usage };
    job.generatedPayload = { ...payload };
    await job.save();

    // ------------------------------------------------------------------
    // STEP 3: Question Bank Drafts (MCQ / TRUE_FALSE / MULTI_SELECT)
    // ------------------------------------------------------------------
    const totalRequestedQs = Math.max(
      1,
      job.input.mcqCount + job.input.tfCount + job.input.multiSelectCount
    );

    const qRes = await aiRouter.generateJSON(ctx, {
      systemPrompt:
        "You create rigorous Indian board assessment questions (CBSE/NCERT/JCERT aligned) with accurate answers and clear step-by-step explanations. Return strict JSON only.",
      prompt: `Generate exactly ${totalRequestedQs} curriculum questions in ${job.input.language} for ${job.input.board} ${className} ${subjectName} — "${job.input.chapterTitle}".
Counts breakdown:
- MCQ: ${job.input.mcqCount} (4 options with ids "a","b","c","d"; 1 item in correctAnswers)
- TRUE_FALSE: ${job.input.tfCount} (2 options with ids "true" ("True") and "false" ("False"); 1 item in correctAnswers)
- MULTI_SELECT: ${job.input.multiSelectCount} (4 options with ids "a","b","c","d"; 2+ items in correctAnswers)
- Difficulty preference: ${job.input.difficulty === "MIXED" ? "Balanced EASY, MEDIUM, HARD" : job.input.difficulty}

Outline context: ${JSON.stringify(payload.outline)}

Return JSON:
{
  "questions": [
    {
      "questionText": string,
      "type": "MCQ" | "TRUE_FALSE" | "MULTI_SELECT",
      "options": [{ "id": string, "text": string }],
      "correctAnswers": string[],
      "marks": 1,
      "negativeMarks": 0,
      "explanation": string,
      "difficulty": "EASY" | "MEDIUM" | "HARD"
    }
  ]
}`,
      schema: QuestionsArraySchema,
      temperature: 0.25,
      maxTokens: 3400,
    });

    accumulateUsage(usage, qRes.usage);
    lastProvider = qRes.provider;
    lastModel = qRes.model;

    payload.questions = qRes.data.questions.map((q) => {
      const validIds = new Set(q.options.map((o) => o.id));
      const cleanAnswers = q.correctAnswers.filter((ans) => validIds.has(ans));
      return {
        ...q,
        correctAnswers:
          cleanAnswers.length > 0 ? cleanAnswers : [q.options[0].id],
      };
    });

    if (await isJobCancelled(jobId)) return;
    job.step = "TEST";
    job.progress = 74;
    job.tokenUsage = { ...usage };
    job.generatedPayload = { ...payload };
    await job.save();

    // ------------------------------------------------------------------
    // STEP 4: Assessment / Test Blueprint
    // ------------------------------------------------------------------
    const actualTestQCount = Math.min(
      job.input.testQuestionCount,
      payload.questions.length
    );

    const testRes = await aiRouter.generateJSON(ctx, {
      systemPrompt:
        "You prepare assessment test metadata for teachers. Return strict JSON only.",
      prompt: `Generate test metadata for ${job.input.board} ${className} ${subjectName} — ${job.input.chapterTitle} covering ${actualTestQCount} questions in ${job.input.language}.
Return JSON:
{
  "title": string,
  "description": string,
  "instructions": string,
  "durationMinutes": number (between 10 and 60),
  "passingPercentage": number (between 33 and 50)
}`,
      schema: TestMetaSchema,
      temperature: 0.2,
      maxTokens: 700,
    });

    accumulateUsage(usage, testRes.usage);
    payload.test = testRes.data;

    if (await isJobCancelled(jobId)) return;
    job.step = "VIDEOS";
    job.progress = 88;
    job.tokenUsage = { ...usage };
    job.generatedPayload = { ...payload };
    await job.save();

    // ------------------------------------------------------------------
    // STEP 5: Real YouTube Videos (API v3 OR Free Keyless YouTube + oEmbed Verification)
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
    // STEP 6: Opt-in Educational Diagrams (Pollinations primary)
    // ------------------------------------------------------------------
    if (job.input.generateDiagrams) {
      job.step = "IMAGES";
      job.progress = 95;
      await job.save();

      const diagramSpecs = outlineRes.data.diagramPrompts?.slice(0, 2) || [
        {
          label: "Chapter Concept Diagram",
          prompt: `${className} ${subjectName} ${job.input.chapterTitle} educational concept illustration`,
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
      detail: `Researched ${web.sources.length} web sources; generated ${payload.questions?.length || 0} Qs and ${payload.videos?.length || 0} verified YouTube videos`,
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

/** Processes a queued batch of AIContentJobs sequentially with polite pacing for free tiers. */
export async function runBatchAiContentJobs(jobIds: string[]): Promise<void> {
  for (const jobId of jobIds) {
    await runAiContentJob(jobId);
    await new Promise((r) => setTimeout(r, 800));
  }
}
