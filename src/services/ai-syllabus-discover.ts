import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import { wrapDelimitedContext } from "@/lib/ai/guardrails";
import {
  researchCurriculumFromWeb,
  type WebResearchSource,
} from "@/lib/ai/providers/web-research";
import { ApiHttpError } from "@/lib/utils/api-response";

const DiscoveredSyllabusSchema = z.object({
  board: z.string().min(2).max(100),
  subjectSummary: z.string().min(5).max(800),
  chapters: z
    .array(
      z.object({
        order: z.coerce.number().int().min(1),
        title: z.string().min(2).max(180),
        description: z.string().min(5).max(600),
        keyTopics: z.array(z.string().min(2)).min(1).max(6),
      })
    )
    .min(1)
    .max(25),
});

export interface DiscoveredChapterOption {
  order: number;
  title: string;
  description: string;
  keyTopics: string[];
  alreadyExists: boolean;
  existingChapterId?: string;
  noteCount: number;
  videoCount: number;
}

export async function discoverOfficialSyllabusChapters(params: {
  organizationId: string;
  actorId: string;
  actorRole: string;
  classId: string;
  subjectId: string;
  board: string;
  language: string;
  maxChapters: number;
}): Promise<{
  className: string;
  subjectName: string;
  board: string;
  subjectSummary: string;
  chapters: DiscoveredChapterOption[];
  webSources: WebResearchSource[];
  provider: string;
  model: string;
}> {
  await connectDB();

  const [cls, sub, existingChapters] = await Promise.all([
    ClassModel.findOne({
      _id: params.classId,
      organizationId: params.organizationId,
    })
      .select("_id name")
      .lean(),
    Subject.findOne({
      _id: params.subjectId,
      classId: params.classId,
      organizationId: params.organizationId,
    })
      .select("_id name")
      .lean(),
    Chapter.find({
      organizationId: params.organizationId,
      subjectId: params.subjectId,
    })
      .select("_id title order")
      .lean(),
  ]);

  if (!cls || !sub) {
    throw new ApiHttpError("Class or Subject not found in your organization", 404);
  }

  if (!aiRouter.hasAnyLlmConfigured()) {
    throw new ApiHttpError(
      "Configure at least one free-tier LLM key (GEMINI_API_KEY, GROQ_API_KEY, or OPENROUTER_API_KEY) to auto-discover syllabus chapters.",
      503
    );
  }

  const web = await researchCurriculumFromWeb({
    board: params.board,
    className: cls.name,
    subjectName: sub.name,
    topic: `complete official chapters syllabus index textbook list`,
    language: params.language,
  });

  const ctx = {
    organizationId: params.organizationId,
    actorId: params.actorId,
    actorRole: params.actorRole,
    task: "ai-syllabus-discover",
    targetType: "Subject",
    targetId: sub._id.toString(),
  };

  const webContextBlock = web.combinedContext
    ? `\n\nInternet Syllabus Research:\n${wrapDelimitedContext(
        "web_syllabus_sources",
        web.combinedContext
      )}`
    : "";

  const res = await aiRouter.generateJSON(ctx, {
    systemPrompt:
      "You are a school curriculum specialist for Indian education boards (CBSE, NCERT, JCERT Jharkhand, ICSE, Bihar BSEB, UPMSP, State Boards). Output the authentic chapter list matching the latest syllabus cleanly as valid JSON ONLY.",
    prompt: `List the official chapters (up to ${params.maxChapters}) for:
- Education Board: ${params.board}
- Class / Grade: ${cls.name}
- Subject: ${sub.name}
- Medium / Language: ${params.language}${webContextBlock}

Return JSON strictly:
{
  "board": "${params.board}",
  "subjectSummary": string,
  "chapters": [
    {
      "order": 1,
      "title": string (official concise chapter title without redundant "Chapter 1:" prefix if possible),
      "description": string (1-2 sentence overview of chapter scope),
      "keyTopics": string[] (2-5 core topics covered)
    }
  ]
}`,
    schema: DiscoveredSyllabusSchema,
    temperature: 0.2,
    maxTokens: 2800,
    cacheTtlSeconds: 7 * 24 * 3600,
  });

  const existingIds = existingChapters.map((c) => c._id);
  const [orgNoteCounts, orgVideoCounts] =
    existingIds.length > 0
      ? await Promise.all([
          Note.aggregate<{ _id: { toString(): string }; count: number }>([
            { $match: { chapterId: { $in: existingIds } } },
            { $group: { _id: "$chapterId", count: { $sum: 1 } } },
          ]),
          Video.aggregate<{ _id: { toString(): string }; count: number }>([
            { $match: { chapterId: { $in: existingIds } } },
            { $group: { _id: "$chapterId", count: { $sum: 1 } } },
          ]),
        ])
      : [[], []];

  const noteMap = new Map(orgNoteCounts.map((x) => [x._id.toString(), x.count]));
  const videoMap = new Map(orgVideoCounts.map((x) => [x._id.toString(), x.count]));

  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/^chapter\s*\d+\s*[:.-]?\s*/i, "")
      .replace(/[^a-z0-9\s]/g, "")
      .trim();

  const existingNormalizedMap = new Map(
    existingChapters.map((c) => [normalize(c.title), c._id.toString()])
  );

  const enriched: DiscoveredChapterOption[] = res.data.chapters.map((ch, idx) => {
    const normTitle = normalize(ch.title);
    let matchedId = existingNormalizedMap.get(normTitle);
    if (!matchedId) {
      for (const ex of existingChapters) {
        const exNorm = normalize(ex.title);
        if (exNorm && (exNorm.includes(normTitle) || normTitle.includes(exNorm))) {
          matchedId = ex._id.toString();
          break;
        }
      }
    }

    return {
      order: ch.order || idx + 1,
      title: ch.title,
      description: ch.description,
      keyTopics: ch.keyTopics,
      alreadyExists: Boolean(matchedId),
      existingChapterId: matchedId,
      noteCount: matchedId ? noteMap.get(matchedId) ?? 0 : 0,
      videoCount: matchedId ? videoMap.get(matchedId) ?? 0 : 0,
    };
  });

  await recordAiAuditLog({
    ctx,
    action: "SYLLABUS_DISCOVER",
    provider: res.provider,
    model: res.model,
    tokensUsed: res.usage.totalTokens,
    latencyMs: res.latencyMs,
    success: true,
    cached: res.cached,
    detail: `Discovered ${enriched.length} ${params.board} chapters for ${cls.name} ${sub.name}`,
  });

  return {
    className: cls.name,
    subjectName: sub.name,
    board: res.data.board,
    subjectSummary: res.data.subjectSummary,
    chapters: enriched,
    webSources: web.sources,
    provider: res.provider,
    model: res.model,
  };
}
