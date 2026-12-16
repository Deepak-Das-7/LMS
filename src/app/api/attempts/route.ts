import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Test } from "@/models/Test";
import { Question } from "@/models/Question";
import { TestAttempt } from "@/models/TestAttempt";
import { User } from "@/models/User";
import { requireAuth, requireClassAccess, requireRole } from "@/lib/auth/rbac";
import { ATTEMPT_STATUS, ROLES, TEST_STATUS } from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { buildPaginationMeta, parsePagination } from "@/lib/utils/pagination";
import { checkRateLimit } from "@/lib/utils/rate-limit";
import { escapeRegex, isValidObjectId } from "@/lib/utils/sanitize";
import {
  finalizeAndScoreAttempt,
  sanitizeQuestionsForStudent,
  shuffleIds,
} from "@/services/test-engine";

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams);

    const testId = searchParams.get("testId")?.trim() || "";
    const studentId = searchParams.get("studentId")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const passed = searchParams.get("passed")?.trim() || "";
    const search = searchParams.get("search")?.trim() || "";
    const withSummary = searchParams.get("withSummary") === "1";

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: new mongoose.Types.ObjectId(user.organizationId),
    };
    if (testId) {
      if (!isValidObjectId(testId)) return fail("Invalid test ID", 400);
      filter.testId = new mongoose.Types.ObjectId(testId);
    }

    if (user.role === ROLES.STUDENT) {
      filter.studentId = new mongoose.Types.ObjectId(user.id);
    } else if (studentId) {
      if (!isValidObjectId(studentId)) return fail("Invalid student ID", 400);
      filter.studentId = new mongoose.Types.ObjectId(studentId);
    } else if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      const matchedStudents = await User.find({
        organizationId: user.organizationId,
        role: ROLES.STUDENT,
        $or: [{ name: rx }, { email: rx }, { enrollmentNumber: rx }],
      })
        .select("_id")
        .lean();
      filter.studentId = { $in: matchedStudents.map((s) => s._id) };
    }

    if (status) {
      filter.status = status;
    } else if (user.role !== ROLES.STUDENT) {
      filter.status = {
        $in: [ATTEMPT_STATUS.SUBMITTED, ATTEMPT_STATUS.AUTO_SUBMITTED],
      };
    }

    if (passed === "true") {
      filter.isPassed = true;
    } else if (passed === "false") {
      filter.isPassed = false;
    }

    const [items, total, summaryAgg] = await Promise.all([
      TestAttempt.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("testId", "title totalMarks passingMarks durationMinutes allowAnswerReview showResultsImmediately")
        .populate("studentId", "name email enrollmentNumber")
        .lean(),
      TestAttempt.countDocuments(filter),
      withSummary
        ? TestAttempt.aggregate<{
            avgPercentage: number;
            passedCount: number;
            totalCount: number;
          }>([
            { $match: filter },
            {
              $group: {
                _id: null,
                avgPercentage: { $avg: "$percentage" },
                passedCount: {
                  $sum: { $cond: [{ $eq: ["$isPassed", true] }, 1, 0] },
                },
                totalCount: { $sum: 1 },
              },
            },
          ])
        : Promise.resolve([]),
    ]);

    if (withSummary) {
      const agg = summaryAgg[0];
      const summary = {
        totalAttempts: agg?.totalCount ?? total,
        avgPercentage: Number((agg?.avgPercentage ?? 0).toFixed(1)),
        passedCount: agg?.passedCount ?? 0,
        passRate:
          agg && agg.totalCount > 0
            ? Number(((agg.passedCount / agg.totalCount) * 100).toFixed(0))
            : 0,
      };
      return ok(
        { items, summary },
        "Attempts fetched successfully",
        200,
        buildPaginationMeta(page, limit, total)
      );
    }

    return ok(
      items,
      "Attempts fetched successfully",
      200,
      buildPaginationMeta(page, limit, total)
    );
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * Starts a new test attempt OR resumes an active IN_PROGRESS attempt (page refresh recovery).
 */
export async function POST(request: Request) {
  try {
    const user = await requireRole([ROLES.STUDENT]);
    const rate = checkRateLimit(`attempt-start:${user.id}`, 30, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please wait a moment.",
          errors: [],
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const testId = typeof body?.testId === "string" ? body.testId : "";
    if (!isValidObjectId(testId)) {
      return fail("Invalid test ID", 400);
    }

    await connectDB();

    const test = await Test.findOne({
      _id: testId,
      organizationId: user.organizationId,
    }).lean();
    if (!test) return fail("Test not found", 404);

    await requireClassAccess(user, test.classId.toString());

    if (test.status !== TEST_STATUS.PUBLISHED) {
      return fail("This test is not published", 403);
    }
    if (!test.questionIds || test.questionIds.length === 0) {
      return fail("This test has no questions configured", 400);
    }

    const now = new Date();
    if (now < new Date(test.startDate)) {
      return fail("This test has not started yet", 403);
    }
    if (now > new Date(test.endDate)) {
      return fail("The test window has already ended", 403);
    }

    // Check for an existing IN_PROGRESS attempt
    const inProgress = await TestAttempt.findOne({
      organizationId: user.organizationId,
      testId,
      studentId: user.id,
      status: ATTEMPT_STATUS.IN_PROGRESS,
    });

    if (inProgress) {
      if (now < inProgress.expiresAt) {
        const questions = await Question.find({
          _id: { $in: inProgress.questionOrder },
          organizationId: user.organizationId,
        }).lean();

        return ok(
          {
            attempt: {
              _id: inProgress._id.toString(),
              attemptNumber: inProgress.attemptNumber,
              startedAt: inProgress.startedAt,
              expiresAt: inProgress.expiresAt,
              answers: inProgress.answers,
              status: inProgress.status,
            },
            test: {
              _id: test._id.toString(),
              title: test.title,
              durationMinutes: test.durationMinutes,
              totalMarks: test.totalMarks,
              enableNegativeMarking: test.enableNegativeMarking,
              instructions: test.instructions,
            },
            questions: sanitizeQuestionsForStudent(
              questions,
              inProgress.questionOrder
            ),
          },
          "Resumed active test attempt"
        );
      }

      // Expired in-progress attempt: auto-submit on server first
      await finalizeAndScoreAttempt(inProgress, ATTEMPT_STATUS.AUTO_SUBMITTED);
    }

    const existingAttemptsCount = await TestAttempt.countDocuments({
      organizationId: user.organizationId,
      testId,
      studentId: user.id,
    });

    if (existingAttemptsCount >= test.maxAttempts) {
      return fail(
        `Maximum attempts (${test.maxAttempts}) reached for this test`,
        403
      );
    }

    const questionOrder = test.shuffleQuestions
      ? shuffleIds(test.questionIds)
      : [...test.questionIds];

    const expiresAt = new Date(
      Math.min(
        now.getTime() + test.durationMinutes * 60_000,
        new Date(test.endDate).getTime() + test.durationMinutes * 60_000
      )
    );

    const attempt = await TestAttempt.create({
      organizationId: user.organizationId,
      testId: test._id,
      studentId: user.id,
      attemptNumber: existingAttemptsCount + 1,
      questionOrder,
      answers: [],
      status: ATTEMPT_STATUS.IN_PROGRESS,
      startedAt: now,
      expiresAt,
      totalQuestions: questionOrder.length,
      totalMarks: test.totalMarks,
    });

    const questions = await Question.find({
      _id: { $in: questionOrder },
      organizationId: user.organizationId,
    }).lean();

    return created(
      {
        attempt: {
          _id: attempt._id.toString(),
          attemptNumber: attempt.attemptNumber,
          startedAt: attempt.startedAt,
          expiresAt: attempt.expiresAt,
          answers: attempt.answers,
          status: attempt.status,
        },
        test: {
          _id: test._id.toString(),
          title: test.title,
          durationMinutes: test.durationMinutes,
          totalMarks: test.totalMarks,
          enableNegativeMarking: test.enableNegativeMarking,
          instructions: test.instructions,
        },
        questions: sanitizeQuestionsForStudent(questions, questionOrder),
      },
      "Test attempt started"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
