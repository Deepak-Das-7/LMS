import crypto from "node:crypto";
import { connectDB } from "@/lib/db/connect";
import { LiveQuizSession } from "@/models/LiveQuizSession";
import { ClassModel } from "@/models/Class";
import { Test } from "@/models/Test";
import { Question } from "@/models/Question";
import { getEnrolledClassIds, requireOrgContext, requireRole } from "@/lib/auth/rbac";
import { createLiveQuizSchema } from "@/lib/validations/nextgen";
import { ROLES, STAFF_ROLES } from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomJoinCode(): string {
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += CODE_ALPHABET[crypto.randomInt(0, CODE_ALPHABET.length)];
  }
  return code;
}

export async function GET() {
  try {
    const user = await requireOrgContext();
    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
    };

    if (user.role === ROLES.STUDENT) {
      const enrolledIds = await getEnrolledClassIds(user.id, user.organizationId);
      if (enrolledIds.length === 0) {
        return ok({ sessions: [] }, "Enroll in a class to join live quizzes");
      }
      filter.classId = { $in: enrolledIds };
      filter.status = { $in: ["LOBBY", "ACTIVE", "QUESTION_ENDED"] };
    }

    const sessions = await LiveQuizSession.find(filter)
      .populate("classId", "name")
      .populate("subjectId", "name")
      .sort({ createdAt: -1 })
      .limit(15)
      .lean();

    return ok(
      {
        sessions: sessions.map((s) => ({
          _id: s._id.toString(),
          code: s.code,
          title: s.title,
          status: s.status,
          className:
            typeof s.classId === "object" && s.classId
              ? (s.classId as { name?: string }).name || "Class"
              : "Class",
          subjectName:
            s.subjectId && typeof s.subjectId === "object"
              ? (s.subjectId as { name?: string }).name || ""
              : "",
          questionCount: s.questionIds.length,
          participantCount: s.participants.length,
          questionDurationSeconds: s.questionDurationSeconds,
          createdAt: s.createdAt,
        })),
      },
      "Live quiz sessions fetched"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = createLiveQuizSchema.parse(body);

    if (!isValidObjectId(parsed.classId)) {
      return fail("Invalid class ID", 400);
    }

    await connectDB();

    const cls = await ClassModel.findOne({
      _id: parsed.classId,
      organizationId: staff.organizationId,
    })
      .select("_id name")
      .lean();
    if (!cls) return fail("Class not found in your organization", 404);

    let questionIds: string[] = [];

    if (parsed.testId && isValidObjectId(parsed.testId)) {
      const test = await Test.findOne({
        _id: parsed.testId,
        organizationId: staff.organizationId,
        classId: parsed.classId,
      })
        .select("questionIds")
        .lean();
      if (!test || test.questionIds.length === 0) {
        return fail("Selected test has no questions", 400);
      }
      questionIds = test.questionIds
        .slice(0, parsed.questionCount)
        .map((id) => id.toString());
    } else {
      const qFilter: Record<string, unknown> = {
        organizationId: staff.organizationId,
        classId: parsed.classId,
      };
      if (parsed.subjectId && isValidObjectId(parsed.subjectId)) {
        qFilter.subjectId = parsed.subjectId;
      }
      const qDocs = await Question.find(qFilter)
        .sort({ createdAt: -1 })
        .limit(parsed.questionCount)
        .select("_id")
        .lean();
      questionIds = qDocs.map((q) => q._id.toString());
    }

    if (questionIds.length === 0) {
      return fail("No questions found for this class/subject selection", 400);
    }

    let code = randomJoinCode();
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const exists = await LiveQuizSession.exists({ code });
      if (!exists) break;
      code = randomJoinCode();
    }

    const session = await LiveQuizSession.create({
      organizationId: staff.organizationId,
      code,
      title: parsed.title,
      classId: parsed.classId,
      ...(parsed.subjectId && isValidObjectId(parsed.subjectId)
        ? { subjectId: parsed.subjectId }
        : {}),
      ...(parsed.testId && isValidObjectId(parsed.testId)
        ? { testId: parsed.testId }
        : {}),
      hostId: staff.id,
      questionIds,
      questionDurationSeconds: parsed.questionDurationSeconds,
      status: "LOBBY",
      currentQuestionIndex: 0,
    });

    return created(
      { _id: session._id.toString(), code: session.code, title: session.title },
      `Live quiz created with code ${session.code}`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
