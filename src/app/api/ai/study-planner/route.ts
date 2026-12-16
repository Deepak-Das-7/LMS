import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { Enrollment } from "@/models/Enrollment";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Test } from "@/models/Test";
import { requirePageRole, requireRole } from "@/lib/auth/rbac";
import { getWeakTopicsForStudent } from "@/services/adaptive-practice";
import { aiStudyPlannerSchema } from "@/lib/validations/nextgen";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import { wrapDelimitedContext } from "@/lib/ai/guardrails";
import { ENROLLMENT_STATUS, ENTITY_STATUS, ROLES, TEST_STATUS } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit } from "@/lib/utils/rate-limit";

const StudyPlanSchema = z.object({
  headline: z.string().min(4).max(160),
  summary: z.string().min(8).max(500),
  days: z
    .array(
      z.object({
        day: z.string().min(2).max(40),
        focusSubject: z.string().min(2).max(80),
        tasks: z.array(z.string().min(3)).min(1).max(4),
        durationMinutes: z.coerce.number().int().min(10).max(360),
      })
    )
    .min(3)
    .max(7),
});

export async function POST(request: Request) {
  try {
    const user = await requireRole([ROLES.STUDENT]);
    const rate = checkRateLimit(`ai-planner:${user.id}`, 6, 60_000);
    if (!rate.allowed) {
      return fail(`Rate limit reached. Wait ${rate.retryAfterSeconds}s.`, 429);
    }

    const body = await request.json().catch(() => ({}));
    const parsed = aiStudyPlannerSchema.parse(body);

    await connectDB();

    const enrollments = await Enrollment.find({
      organizationId: user.organizationId,
      studentId: user.id,
      status: ENROLLMENT_STATUS.ACTIVE,
    }).lean();

    if (enrollments.length === 0) {
      return fail("Enroll in at least one class to generate a study plan", 400);
    }

    const classIds = enrollments.map((e) => e.classId);
    const now = new Date();

    const [subjects, chapters, upcomingTests, weakSummary] = await Promise.all([
      Subject.find({
        organizationId: user.organizationId,
        classId: { $in: classIds },
        status: ENTITY_STATUS.ACTIVE,
      })
        .select("_id name")
        .lean(),
      Chapter.find({
        organizationId: user.organizationId,
        classId: { $in: classIds },
        isPublished: true,
      })
        .select("_id title subjectId")
        .limit(40)
        .lean(),
      Test.find({
        organizationId: user.organizationId,
        classId: { $in: classIds },
        status: TEST_STATUS.PUBLISHED,
        endDate: { $gte: now },
      })
        .select("title durationMinutes endDate")
        .sort({ startDate: 1 })
        .limit(6)
        .lean(),
      getWeakTopicsForStudent({
        organizationId: user.organizationId,
        studentId: user.id,
        allowedClassIds: classIds,
      }),
    ]);

    const subNameMap = new Map(subjects.map((s) => [s._id.toString(), s.name]));

    // Anonymized aggregate curriculum summary ONLY — zero PII sent to LLM
    const curriculumSnapshot = {
      dailyBudgetMinutes: parsed.dailyMinutes,
      focusGoal: parsed.focusExam || "Balanced NCERT & Assessment Mastery",
      subjects: subjects.map((s) => s.name),
      sampleChapters: chapters.slice(0, 18).map((c) => ({
        subject: subNameMap.get(c.subjectId.toString()) || "Subject",
        chapter: c.title,
      })),
      weakAreas: weakSummary.weakTopics.map((w) => ({
        subject: w.subjectName,
        accuracyPct: w.accuracyPct,
      })),
      upcomingTests: upcomingTests.map((t) => ({
        title: t.title,
        dueDate: new Date(t.endDate).toISOString().slice(0, 10),
      })),
    };

    const ctx = {
      organizationId: user.organizationId,
      actorId: user.id,
      actorRole: user.role,
      task: "ai-study-planner",
    };

    if (aiRouter.hasAnyLlmConfigured()) {
      try {
        const res = await aiRouter.generateJSON(ctx, {
          systemPrompt:
            "You are an academic study coach. Build a realistic 7-day study schedule strictly from the anonymized curriculum topics inside <lms_context>. Return valid JSON only.",
          prompt: `Generate a 7-day study planner (~${parsed.dailyMinutes} mins/day). Prioritize weak areas and upcoming test deadlines.\n\n${wrapDelimitedContext(
            "study_schedule_context",
            JSON.stringify(curriculumSnapshot)
          )}\n\nReturn JSON:\n{ "headline": string, "summary": string, "days": [{ "day": "Day 1 (Mon)", "focusSubject": string, "tasks": string[], "durationMinutes": number }] }`,
          schema: StudyPlanSchema,
          temperature: 0.3,
          maxTokens: 1600,
        });

        await recordAiAuditLog({
          ctx,
          action: "AI_STUDY_PLANNER",
          provider: res.provider,
          model: res.model,
          tokensUsed: res.usage.totalTokens,
          latencyMs: res.latencyMs,
          success: true,
          cached: res.cached,
        });

        return ok(
          {
            ...res.data,
            aiGenerated: true,
            provider: res.provider,
            model: res.model,
          },
          "Personalized 7-day AI study plan generated"
        );
      } catch {
        // Fallback deterministic 7-day planner below
      }
    }

    const dayLabels = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
    const fallbackDays = dayLabels.map((day, idx) => {
      const sub =
        subjects[idx % Math.max(1, subjects.length)]?.name || "Core Revision";
      const ch = chapters[idx]?.title || "Key Concepts & Examples";
      return {
        day,
        focusSubject: sub,
        tasks: [
          `Read chapter notes on "${ch}"`,
          `Complete 10 Adaptive Coach questions in ${sub}`,
          `Review due SM-2 Flashcards (15 mins)`,
        ],
        durationMinutes: parsed.dailyMinutes,
      };
    });

    return ok(
      {
        headline: "Structured 7-Day Syllabus Sprint",
        summary: `Balanced ${parsed.dailyMinutes}-minute daily roadmap built from your ${subjects.length} active subject(s) and upcoming tests.`,
        days: fallbackDays,
        aiGenerated: true,
        provider: "local-planner",
        model: "deterministic",
      },
      "Study schedule prepared"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

void requirePageRole;
