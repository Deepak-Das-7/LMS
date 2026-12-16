import { after } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { ensureModelsRegistered } from "@/models";
import { AIContentJob } from "@/models/AIContentJob";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { batchContentJobsSchema } from "@/lib/validations/nextgen";
import { getOrgQuotaSnapshot, recordAiAuditLog } from "@/lib/ai/router";
import { runBatchAiContentJobs } from "@/services/ai-content-studio";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = batchContentJobsSchema.parse(body);

    if (!isValidObjectId(parsed.classId) || !isValidObjectId(parsed.subjectId)) {
      return fail("Invalid class or subject ID", 400);
    }

    await connectDB();
    ensureModelsRegistered();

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

    // Fail closed if organization daily quota is insufficient for requested batch size (WEB_FREE consumes 0 AI quota)
    if (parsed.generationMode !== "WEB_FREE") {
      const quota = await getOrgQuotaSnapshot(staff.organizationId);
      if (quota.remainingRequests < parsed.chapters.length || quota.remainingTokens <= 0) {
        return fail(
          `Insufficient daily AI request quota for ${parsed.chapters.length} chapter(s) (${quota.remainingRequests} requests remaining today). Switch to Free Web Mode or reduce batch size.`,
          429
        );
      }
    }

    let currentChapterOrder = await Chapter.countDocuments({
      organizationId: staff.organizationId,
      subjectId: parsed.subjectId,
    });

    const createdJobs = [];
    const jobIdsToRun: string[] = [];

    for (const chItem of parsed.chapters) {
      let targetChapterId =
        chItem.existingChapterId && isValidObjectId(chItem.existingChapterId)
          ? chItem.existingChapterId
          : undefined;

      if (!targetChapterId && parsed.autoCreateMissingChapters) {
        currentChapterOrder += 1;
        const createdChapter = await Chapter.create({
          organizationId: staff.organizationId,
          title: chItem.title,
          description: chItem.description || "",
          order: chItem.order || currentChapterOrder,
          classId: parsed.classId,
          subjectId: parsed.subjectId,
          isPublished: false, // Requires review before publishing to students
          aiGenerated: true,
          aiModel: "syllabus-discover",
          createdBy: staff.id,
        });
        targetChapterId = createdChapter._id.toString();
      }

      const job = await AIContentJob.create({
        organizationId: staff.organizationId,
        status: "QUEUED",
        step: "QUEUED",
        progress: 0,
        input: {
          classId: parsed.classId,
          subjectId: parsed.subjectId,
          ...(targetChapterId ? { chapterId: targetChapterId } : {}),
          chapterTitle: chItem.title,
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
        createdBy: staff.id,
      });

      const jId = job._id.toString();
      jobIdsToRun.push(jId);
      createdJobs.push({ ...job.toObject(), _id: jId });
    }

    await recordAiAuditLog({
      ctx: {
        organizationId: staff.organizationId,
        actorId: staff.id,
        actorRole: staff.role,
        task: "ai-batch-studio",
        targetType: "Subject",
        targetId: parsed.subjectId,
      },
      action: "BATCH_JOB_CREATE",
      provider: "router",
      model: "",
      success: true,
      detail: `Queued ${jobIdsToRun.length} ${parsed.board} chapter job(s) in batch`,
    });

    after(async () => {
      await runBatchAiContentJobs(jobIdsToRun);
    });

    return ok(
      { jobs: createdJobs, queuedCount: jobIdsToRun.length },
      `Queued ${jobIdsToRun.length} chapter generation job(s) cleanly in background`,
      202
    );
  } catch (error) {
    return handleApiError(error);
  }
}
