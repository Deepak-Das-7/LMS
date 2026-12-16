import { after } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { AIContentJob } from "@/models/AIContentJob";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { createAiContentJobSchema } from "@/lib/validations/nextgen";
import { getOrgQuotaSnapshot, recordAiAuditLog } from "@/lib/ai/router";
import { runAiContentJob } from "@/services/ai-content-studio";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function GET() {
  try {
    const staff = await requireRole(STAFF_ROLES);
    await connectDB();
    ensureModelsRegistered();

    const [jobs, quota] = await Promise.all([
      AIContentJob.find({ organizationId: staff.organizationId })
        .populate("input.classId", "name")
        .populate("input.subjectId", "name")
        .populate("input.chapterId", "title")
        .sort({ createdAt: -1 })
        .limit(20)
        .lean(),
      getOrgQuotaSnapshot(staff.organizationId),
    ]);

    return ok(
      {
        jobs: jobs.map((j) => ({
          ...j,
          _id: j._id.toString(),
          organizationId: j.organizationId.toString(),
          createdBy: j.createdBy.toString(),
        })),
        quota,
      },
      "AI Content Studio jobs and quota loaded"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = createAiContentJobSchema.parse(body);

    if (
      !isValidObjectId(parsed.classId) ||
      !isValidObjectId(parsed.subjectId) ||
      (parsed.chapterId && !isValidObjectId(parsed.chapterId))
    ) {
      return fail("Invalid class, subject, or chapter ID", 400);
    }

    await connectDB();

    const [cls, sub] = await Promise.all([
      ClassModel.findOne({
        _id: parsed.classId,
        organizationId: staff.organizationId,
      })
        .select("_id name")
        .lean(),
      Subject.findOne({
        _id: parsed.subjectId,
        classId: parsed.classId,
        organizationId: staff.organizationId,
      })
        .select("_id name")
        .lean(),
    ]);

    if (!cls || !sub) {
      return fail("Class or Subject not found in your organization", 404);
    }

    if (parsed.chapterId) {
      const ch = await Chapter.findOne({
        _id: parsed.chapterId,
        subjectId: parsed.subjectId,
        organizationId: staff.organizationId,
      })
        .select("_id")
        .lean();
      if (!ch) return fail("Chapter not found under selected subject", 404);
    }

    const trimmedIdemKey = parsed.idempotencyKey?.trim();
    if (trimmedIdemKey) {
      const existing = await AIContentJob.findOne({
        organizationId: staff.organizationId,
        idempotencyKey: trimmedIdemKey,
      }).lean();
      if (existing) {
        return ok(
          { ...existing, _id: existing._id.toString() },
          "Returned existing AI Content job (idempotent)",
          202
        );
      }
    }

    // Fail closed if organization daily quota is already exhausted (free web mode consumes 0 AI quota)
    if (parsed.generationMode !== "WEB_FREE") {
      const quota = await getOrgQuotaSnapshot(staff.organizationId);
      if (quota.remainingRequests <= 0 || quota.remainingTokens <= 0) {
        await recordAiAuditLog({
          ctx: {
            organizationId: staff.organizationId,
            actorId: staff.id,
            actorRole: staff.role,
            task: "ai-content-studio",
          },
          action: "AI_QUOTA_BLOCKED",
          provider: "quota",
          model: "",
          success: false,
          detail: "Blocked content job creation due to exhausted daily AI quota",
        });
        return fail(
          "Organization daily AI quota exhausted. Use Free Web Mode or try again tomorrow UTC.",
          429
        );
      }
    }

    const job = await AIContentJob.create({
      organizationId: staff.organizationId,
      status: "QUEUED",
      step: "QUEUED",
      progress: 0,
      input: {
        classId: parsed.classId,
        subjectId: parsed.subjectId,
        ...(parsed.chapterId ? { chapterId: parsed.chapterId } : {}),
        chapterTitle: parsed.chapterTitle,
        language: parsed.language,
        board: parsed.board,
        difficulty: parsed.difficulty,
        notesLength: parsed.notesLength,
        mcqCount: parsed.mcqCount,
        tfCount: parsed.tfCount,
        multiSelectCount: parsed.multiSelectCount,
        testQuestionCount: parsed.testQuestionCount,
        includeVideos: parsed.includeVideos,
        generateDiagrams: parsed.generateDiagrams,
        experimentalAiVideo: false,
        generationMode: parsed.generationMode,
      },
      ...(trimmedIdemKey ? { idempotencyKey: trimmedIdemKey } : {}),
      createdBy: staff.id,
    });

    await recordAiAuditLog({
      ctx: {
        organizationId: staff.organizationId,
        actorId: staff.id,
        actorRole: staff.role,
        task: "ai-content-studio",
        targetType: "AIContentJob",
        targetId: job._id.toString(),
      },
      action: "CONTENT_JOB_CREATE",
      provider: "router",
      model: "",
      success: true,
      detail: `Queued AI generation for "${parsed.chapterTitle}"`,
    });

    const jobIdStr = job._id.toString();
    after(async () => {
      await runAiContentJob(jobIdStr);
    });

    return ok(
      { ...job.toObject(), _id: jobIdStr },
      "AI Content generation job queued cleanly in background",
      202
    );
  } catch (error) {
    return handleApiError(error);
  }
}
