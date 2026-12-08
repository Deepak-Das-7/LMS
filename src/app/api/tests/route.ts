import { connectDB } from "@/lib/db/connect";
import { Test } from "@/models/Test";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Question } from "@/models/Question";
import { TestAttempt } from "@/models/TestAttempt";
import { Notification } from "@/models/Notification";
import { getEnrolledClassIds, requireAuth, requireRole } from "@/lib/auth/rbac";
import { testSchema } from "@/lib/validations/test";
import {
  ATTEMPT_STATUS,
  NOTIFICATION_TYPES,
  ROLES,
  STAFF_ROLES,
  TEST_STATUS,
} from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";
import { getTestAvailability } from "@/services/test-engine";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams);

    const search = searchParams.get("search")?.trim() || "";
    const classId = searchParams.get("classId")?.trim() || "";
    const subjectId = searchParams.get("subjectId")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
    };
    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: rx }, { description: rx }];
    }
    if (classId) {
      if (!isValidObjectId(classId)) return fail("Invalid class ID", 400);
      filter.classId = classId;
    }
    if (subjectId) {
      if (!isValidObjectId(subjectId)) return fail("Invalid subject ID", 400);
      filter.subjectId = subjectId;
    }

    if (user.role === ROLES.STUDENT) {
      const enrolledIds = await getEnrolledClassIds(user.id, user.organizationId);
      if (classId) {
        if (!enrolledIds.some((e) => e.toString() === classId)) {
          return fail("You are not enrolled in this class", 403);
        }
      } else {
        filter.classId = { $in: enrolledIds };
      }
      filter.status = TEST_STATUS.PUBLISHED;
    } else if (status) {
      filter.status = status;
    }

    const [tests, total] = await Promise.all([
      Test.find(filter)
        .sort({ startDate: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("classId", "name")
        .populate("subjectId", "name")
        .populate("chapterIds", "title")
        .lean(),
      Test.countDocuments(filter),
    ]);

    const attemptMap = new Map<string, { completed: number; inProgress: boolean }>();
    if (user.role === ROLES.STUDENT && tests.length > 0) {
      const attempts = await TestAttempt.find({
        organizationId: user.organizationId,
        studentId: user.id,
        testId: { $in: tests.map((t) => t._id) },
      })
        .select("testId status")
        .lean();

      for (const a of attempts) {
        const tid = a.testId.toString();
        const cur = attemptMap.get(tid) ?? { completed: 0, inProgress: false };
        if (a.status === ATTEMPT_STATUS.IN_PROGRESS) {
          cur.inProgress = true;
        } else {
          cur.completed += 1;
        }
        attemptMap.set(tid, cur);
      }
    }

    const data = tests.map((t) => {
      const tid = t._id.toString();
      const info = attemptMap.get(tid);
      return {
        ...t,
        _id: tid,
        questionCount: t.questionIds?.length || 0,
        availability: getTestAvailability(t),
        ...(user.role === ROLES.STUDENT
          ? {
              attemptsUsed: info?.completed ?? 0,
              hasInProgressAttempt: info?.inProgress ?? false,
            }
          : {}),
      };
    });

    return ok(
      data,
      "Tests fetched successfully",
      200,
      buildPaginationMeta(page, limit, total)
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = testSchema.parse(body);

    if (!isValidObjectId(parsed.classId) || !isValidObjectId(parsed.subjectId)) {
      return fail("Invalid class or subject ID", 400);
    }

    await connectDB();

    const subject = await Subject.findOne({
      _id: parsed.subjectId,
      classId: parsed.classId,
      organizationId: user.organizationId,
    })
      .select("_id")
      .lean();
    if (!subject) {
      return fail("Subject does not belong to selected class", 400);
    }

    const rawChapterIds = parsed.chapterIds.filter((id) => isValidObjectId(id));
    const validChapters = rawChapterIds.length
      ? await Chapter.find({
          _id: { $in: rawChapterIds },
          organizationId: user.organizationId,
        })
          .select("_id")
          .lean()
      : [];

    const candidateQuestionIds = parsed.questionIds.filter((id) =>
      isValidObjectId(id)
    );
    const questions = candidateQuestionIds.length
      ? await Question.find({
          _id: { $in: candidateQuestionIds },
          organizationId: user.organizationId,
        })
          .select("_id marks")
          .lean()
      : [];
    const validQuestionIds = questions.map((q) => q._id);
    const totalMarks = Number(
      questions.reduce((sum, q) => sum + (q.marks || 0), 0).toFixed(2)
    );

    if (
      parsed.status === TEST_STATUS.PUBLISHED &&
      validQuestionIds.length === 0
    ) {
      return fail("Add at least one question before publishing a test", 400);
    }

    if (parsed.passingMarks > totalMarks && totalMarks > 0) {
      return fail("Passing marks cannot exceed total marks", 400);
    }

    const doc = await Test.create({
      organizationId: user.organizationId,
      title: parsed.title,
      description: parsed.description,
      instructions:
        parsed.instructions ||
        "Read each question carefully. Your answers are saved automatically.",
      classId: parsed.classId,
      subjectId: parsed.subjectId,
      chapterIds: validChapters.map((c) => c._id),
      questionIds: validQuestionIds,
      totalMarks,
      passingMarks: parsed.passingMarks,
      durationMinutes: parsed.durationMinutes,
      startDate: new Date(parsed.startDate),
      endDate: new Date(parsed.endDate),
      maxAttempts: parsed.maxAttempts,
      enableNegativeMarking: parsed.enableNegativeMarking,
      shuffleQuestions: parsed.shuffleQuestions,
      showResultsImmediately: parsed.showResultsImmediately,
      allowAnswerReview: parsed.allowAnswerReview,
      status: parsed.status,
      createdBy: user.id,
    });

    if (doc.status === TEST_STATUS.PUBLISHED) {
      await Notification.create({
        organizationId: user.organizationId,
        classId: parsed.classId,
        type: NOTIFICATION_TYPES.TEST,
        title: `New Test Published: ${doc.title}`,
        message: `Duration: ${doc.durationMinutes} mins · Total Marks: ${doc.totalMarks}.`,
        link: `/student/tests/${doc._id.toString()}`,
        createdBy: user.id,
      });
    }

    return created(doc, "Test created successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
