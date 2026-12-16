import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { Flashcard } from "@/models/Flashcard";
import { Note } from "@/models/Note";
import { TestAttempt } from "@/models/TestAttempt";
import { Question } from "@/models/Question";
import { requireClassAccess, requireOrgContext } from "@/lib/auth/rbac";
import { generateFlashcardsSchema } from "@/lib/validations/nextgen";
import { extractFlashcardsFromHtml } from "@/services/spaced-repetition";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import { wrapDelimitedContext } from "@/lib/ai/guardrails";
import { ATTEMPT_STATUS } from "@/constants/roles";
import { created, fail, handleApiError } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const AiFlashcardsSchema = z.object({
  cards: z
    .array(
      z.object({
        front: z.string().min(4).max(580),
        back: z.string().min(4).max(1800),
      })
    )
    .min(1)
    .max(20),
});

export async function POST(request: Request) {
  try {
    const user = await requireOrgContext();
    const body = await request.json();
    const parsed = generateFlashcardsSchema.parse(body);

    await connectDB();

    const now = new Date();
    const existingFronts = new Set(
      (
        await Flashcard.find({
          organizationId: user.organizationId,
          studentId: user.id,
        })
          .select("front")
          .lean()
      ).map((f) => f.front.toLowerCase())
    );

    const toInsert: Array<{
      organizationId: string;
      studentId: string;
      front: string;
      back: string;
      sourceType: "NOTE" | "WRONG_ANSWER";
      sourceId?: string;
      subjectId?: string;
      chapterId?: string;
      nextReviewAt: Date;
    }> = [];

    if (parsed.mode === "NOTE") {
      if (!parsed.noteId || !isValidObjectId(parsed.noteId)) {
        return fail("Select a valid study note", 400);
      }
      const note = await Note.findOne({
        _id: parsed.noteId,
        organizationId: user.organizationId,
      }).lean();
      if (!note) return fail("Note not found", 404);

      await requireClassAccess(user, note.classId.toString());

      let drafts: Array<{ front: string; back: string }> = [];

      if (aiRouter.hasAnyLlmConfigured() && (note.htmlContent || note.description)) {
        try {
          const ctx = {
            organizationId: user.organizationId,
            actorId: user.id,
            actorRole: user.role,
            task: "ai-flashcards",
            targetType: "Note",
            targetId: note._id.toString(),
          };
          const plain = (note.htmlContent || note.description || "")
            .replace(/<[^>]+>/g, " ")
            .replace(/\s+/g, " ")
            .slice(0, 8000);

          const aiRes = await aiRouter.generateJSON(ctx, {
            systemPrompt:
              "Create concise active-recall study flashcards grounded strictly in the provided LMS note excerpt. Output valid JSON only.",
            prompt: `Generate ${parsed.limit} high-yield question/answer flashcards from this note.\n\n${wrapDelimitedContext(
              "study_note",
              `Title: ${note.title}\n${plain}`
            )}\n\nReturn JSON: { "cards": [{ "front": string, "back": string }] }`,
            schema: AiFlashcardsSchema,
            temperature: 0.25,
            maxTokens: 1600,
          });
          drafts = aiRes.data.cards;
          await recordAiAuditLog({
            ctx,
            action: "AI_FLASHCARDS_GENERATE",
            provider: aiRes.provider,
            model: aiRes.model,
            tokensUsed: aiRes.usage.totalTokens,
            latencyMs: aiRes.latencyMs,
            success: true,
            cached: aiRes.cached,
          });
        } catch {
          drafts = [];
        }
      }

      if (drafts.length === 0) {
        drafts = extractFlashcardsFromHtml(
          note.title,
          note.htmlContent || note.description || "",
          parsed.limit
        );
      }

      for (const d of drafts) {
        if (existingFronts.has(d.front.toLowerCase())) continue;
        existingFronts.add(d.front.toLowerCase());
        toInsert.push({
          organizationId: user.organizationId,
          studentId: user.id,
          front: d.front,
          back: d.back,
          sourceType: "NOTE",
          sourceId: note._id.toString(),
          subjectId: note.subjectId?.toString(),
          chapterId: note.chapterId?.toString(),
          nextReviewAt: now,
        });
      }
    } else {
      const attempts = await TestAttempt.find({
        organizationId: user.organizationId,
        studentId: user.id,
        status: { $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED] },
      })
        .sort({ submittedAt: -1 })
        .limit(10)
        .select("answers")
        .lean();

      const candidateQIds = Array.from(
        new Set(
          attempts.flatMap((a) => (a.answers || []).map((ans) => ans.questionId.toString()))
        )
      );

      const questions =
        candidateQIds.length > 0
          ? await Question.find({
              _id: { $in: candidateQIds },
              organizationId: user.organizationId,
            })
              .select("+correctAnswers")
              .lean()
          : [];

      const qMap = new Map(questions.map((q) => [q._id.toString(), q]));

      for (const att of attempts) {
        for (const ans of att.answers || []) {
          if (toInsert.length >= parsed.limit) break;
          const q = qMap.get(ans.questionId.toString());
          if (!q) continue;
          const sel = ans.selectedOptions || [];
          const correct = q.correctAnswers || [];
          const wasRight =
            sel.length === correct.length && sel.every((s) => correct.includes(s));
          if (wasRight) continue;

          const front = q.questionText.slice(0, 580);
          if (existingFronts.has(front.toLowerCase())) continue;
          existingFronts.add(front.toLowerCase());

          const correctTexts = q.options
            .filter((o) => correct.includes(o.id))
            .map((o) => `${o.id.toUpperCase()}. ${o.text}`)
            .join("; ");
          const back = q.explanation
            ? `Correct Answer: ${correctTexts}\n\nExplanation: ${q.explanation}`.slice(0, 1900)
            : `Correct Answer: ${correctTexts}`.slice(0, 1900);

          toInsert.push({
            organizationId: user.organizationId,
            studentId: user.id,
            front,
            back,
            sourceType: "WRONG_ANSWER",
            sourceId: q._id.toString(),
            subjectId: q.subjectId?.toString(),
            chapterId: q.chapterId?.toString(),
            nextReviewAt: now,
          });
        }
      }
    }

    if (toInsert.length === 0) {
      return created(
        { insertedCount: 0 },
        parsed.mode === "WRONG_ANSWERS"
          ? "No new wrong test answers found to extract (you may already have cards for them)."
          : "No new extractable sections found in this note (or cards already exist)."
      );
    }

    await Flashcard.insertMany(toInsert);

    return created(
      { insertedCount: toInsert.length },
      `Generated ${toInsert.length} spaced-repetition flashcard(s)`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
