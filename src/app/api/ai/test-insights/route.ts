import { z } from "zod";
import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { getTeacherAnalyticsV2 } from "@/services/analytics";
import { aiRouter, recordAiAuditLog } from "@/lib/ai/router";
import { wrapDelimitedContext } from "@/lib/ai/guardrails";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";

const InsightsResponseSchema = z.object({
  executiveSummary: z.string().min(10).max(800),
  remedialPriorities: z
    .array(
      z.object({
        area: z.string().min(2).max(120),
        observation: z.string().min(5).max(400),
        recommendedAction: z.string().min(5).max(400),
      })
    )
    .min(1)
    .max(5),
  itemQualityNotes: z.array(z.string().min(4)).max(5),
});

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json().catch(() => ({}));
    const testId = typeof body?.testId === "string" ? body.testId : undefined;

    const analytics = await getTeacherAnalyticsV2(staff.organizationId, testId);

    if (!aiRouter.hasAnyLlmConfigured()) {
      return fail(
        "Configure at least one free-tier LLM key (GEMINI_API_KEY, GROQ_API_KEY, or OPENROUTER_API_KEY) for AI Test Insights.",
        503
      );
    }

    // Strict Zero-PII payload: anonymized aggregate numbers and chapter/question metrics ONLY
    const anonymizedSnapshot = {
      funnel: analytics.funnel,
      weakChapters: analytics.chapterHeatmap.slice(0, 8),
      itemsNeedingReview: analytics.itemAnalysis
        .filter((i) => i.verdict !== "STRONG")
        .slice(0, 8)
        .map((i) => ({
          difficulty: i.difficulty,
          difficultyIndex: i.difficultyIndex,
          discriminationIndex: i.discriminationIndex,
          verdict: i.verdict,
          promptSnippet: i.questionText.slice(0, 120),
        })),
    };

    const ctx = {
      organizationId: staff.organizationId,
      actorId: staff.id,
      actorRole: staff.role,
      task: "ai-test-insights",
      targetType: "Test",
      targetId: analytics.selectedTestId || staff.organizationId,
    };

    const res = await aiRouter.generateJSON(ctx, {
      systemPrompt:
        "You are an educational psychometrician helping teachers improve test quality and student mastery. Use strictly the anonymized metrics inside <lms_context>. Output JSON only.",
      prompt: `Analyze these cohort & item-analysis stats and suggest targeted remedial actions.\n\n${wrapDelimitedContext(
        "analytics_metrics",
        JSON.stringify(anonymizedSnapshot)
      )}\n\nReturn JSON: { "executiveSummary": string, "remedialPriorities": [{ "area": string, "observation": string, "recommendedAction": string }], "itemQualityNotes": string[] }`,
      schema: InsightsResponseSchema,
      temperature: 0.25,
      maxTokens: 1400,
    });

    await recordAiAuditLog({
      ctx,
      action: "AI_TEST_INSIGHTS",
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
      "AI Test Insights synthesized"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
