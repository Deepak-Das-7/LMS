import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { Note } from "@/models/Note";
import { Question } from "@/models/Question";
import { getEnrolledClassIds } from "@/lib/auth/rbac";
import { ROLES } from "@/constants/roles";
import { env } from "@/config/env";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";
import type { ITutorCitation } from "@/models/TutorSession";
import type { SessionUser } from "@/types";

const STOP_WORDS = new Set([
  "what",
  "is",
  "are",
  "the",
  "a",
  "an",
  "in",
  "on",
  "of",
  "for",
  "to",
  "and",
  "or",
  "how",
  "why",
  "when",
  "explain",
  "define",
  "describe",
  "tell",
  "me",
  "about",
  "can",
  "you",
  "please",
  "with",
  "does",
  "do",
  "which",
  "from",
]);

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeQuery(prompt: string): string[] {
  return Array.from(
    new Set(
      prompt
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length >= 3 && !STOP_WORDS.has(w))
    )
  ).slice(0, 8);
}

interface CandidateChunk {
  sourceType: "NOTE" | "QUESTION";
  sourceId: string;
  title: string;
  href: string;
  text: string;
  score: number;
}

function scoreOverlap(text: string, tokens: string[], bonus = 0): number {
  const lower = text.toLowerCase();
  let hits = bonus;
  for (const tok of tokens) {
    if (lower.includes(tok)) {
      hits += tok.length >= 5 ? 3 : 2;
    }
  }
  return hits;
}

export async function generateGroundedTutorReply({
  user,
  prompt,
  subjectId,
  chapterId,
}: {
  user: SessionUser;
  prompt: string;
  subjectId?: string;
  chapterId?: string;
}): Promise<{ answer: string; citations: ITutorCitation[]; provider: "gemini" | "local-rag" }> {
  await connectDB();

  const tokens = tokenizeQuery(prompt);
  const enrolledIds =
    user.role === ROLES.STUDENT
      ? await getEnrolledClassIds(user.id, user.organizationId)
      : null;

  if (enrolledIds && enrolledIds.length === 0) {
    return {
      answer:
        "You are not enrolled in any active class yet. Join a class from My Classes to chat with AI Tutor grounded in your course materials.",
      citations: [],
      provider: "local-rag",
    };
  }

  const baseFilter: Record<string, unknown> = {
    organizationId: new mongoose.Types.ObjectId(user.organizationId),
    ...(enrolledIds
      ? {
          classId: {
            $in: enrolledIds.map((id) => new mongoose.Types.ObjectId(id.toString())),
          },
        }
      : {}),
  };

  if (subjectId && isValidObjectId(subjectId)) {
    baseFilter.subjectId = new mongoose.Types.ObjectId(subjectId);
  }
  if (chapterId && isValidObjectId(chapterId)) {
    baseFilter.chapterId = new mongoose.Types.ObjectId(chapterId);
  }

  const rxPattern =
    tokens.length > 0 ? tokens.map(escapeRegex).join("|") : escapeRegex(prompt.slice(0, 32));
  const rx = new RegExp(rxPattern, "i");

  const [notes, questions] = await Promise.all([
    Note.find({
      ...baseFilter,
      ...(user.role === ROLES.STUDENT ? { isPublished: true } : {}),
      $or: [{ title: rx }, { description: rx }, { htmlContent: rx }],
    })
      .select("_id title description htmlContent chapterId")
      .limit(12)
      .lean(),
    Question.find({
      ...baseFilter,
      $or: [{ questionText: rx }, { explanation: rx }],
    })
      .select("+correctAnswers _id questionText options explanation chapterId")
      .limit(10)
      .lean(),
  ]);

  const candidates: CandidateChunk[] = [];

  for (const note of notes) {
    const plain = note.htmlContent ? stripTags(note.htmlContent) : note.description;
    if (!plain) continue;
    // Slice into readable 500-char study passages
    const slice = plain.slice(0, 1800);
    const sc = scoreOverlap(`${note.title} ${slice}`, tokens, 1);
    candidates.push({
      sourceType: "NOTE",
      sourceId: note._id.toString(),
      title: note.title,
      href: `/student/notes/${note._id.toString()}`,
      text: slice.slice(0, 650),
      score: sc,
    });
  }

  for (const q of questions) {
    const correctTexts = q.options
      .filter((o) => q.correctAnswers?.includes(o.id))
      .map((o) => o.text)
      .join(", ");
    const combined = `${q.questionText} Answer: ${correctTexts}. ${q.explanation || ""}`.trim();
    const sc = scoreOverlap(combined, tokens);
    candidates.push({
      sourceType: "QUESTION",
      sourceId: q._id.toString(),
      title: q.questionText.slice(0, 90),
      href: q.chapterId ? `/student/chapters/${q.chapterId.toString()}` : "/student/practice",
      text: combined.slice(0, 500),
      score: sc,
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  const top = candidates.slice(0, 4);

  const citations: ITutorCitation[] = top.map((c) => ({
    sourceType: c.sourceType,
    sourceId: c.sourceId,
    title: c.title,
    href: c.href,
    snippet: c.text.slice(0, 180),
  }));

  if (top.length === 0) {
    return {
      answer:
        "I could not find a direct match in your enrolled notes or question bank for that query. Try rephrasing with key chapter terms or narrowing your subject/chapter filter above.",
      citations: [],
      provider: "local-rag",
    };
  }

  // Optional Gemini grounded synthesis when GEMINI_API_KEY is configured
  if (env.GEMINI_API_KEY) {
    try {
      const contextBlock = top
        .map(
          (c, i) =>
            `[${i + 1}] (${c.sourceType}: ${c.title})\n${c.text}`
        )
        .join("\n\n");

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          env.GEMINI_API_KEY
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: "You are EduPulse AI Tutor. Answer strictly using the provided LMS course excerpts. Cite sources inline as [1], [2], etc. Keep explanations clear, concise, and student-friendly. If the excerpts lack the answer, say so honestly.",
                },
              ],
            },
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Question: ${prompt}\n\nGrounded Course Excerpts:\n${contextBlock}`,
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.25, maxOutputTokens: 700 },
          }),
        }
      );
      clearTimeout(timeout);

      if (res.ok) {
        const json = (await res.json()) as {
          candidates?: Array<{
            content?: { parts?: Array<{ text?: string }> };
          }>;
        };
        const aiText = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (aiText) {
          return { answer: aiText, citations, provider: "gemini" };
        }
      }
    } catch {
      // Fall back deterministically to grounded extractive synthesis below
    }
  }

  // Grounded extractive RAG synthesis (zero external API keys required)
  const bulletSummary = top
    .map((c, i) => `• **[${i + 1}] ${c.title}**: ${c.text.slice(0, 260)}${c.text.length > 260 ? "..." : ""}`)
    .join("\n\n");

  const answer = `Here is what your course material covers for **"${prompt}"**:\n\n${bulletSummary}\n\nReview the cited source notes and chapter links below to inspect worked examples and diagrams in full.`;

  return { answer, citations, provider: "local-rag" };
}
