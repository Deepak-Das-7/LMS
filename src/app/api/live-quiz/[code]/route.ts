import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { LiveQuizSession } from "@/models/LiveQuizSession";
import { Question } from "@/models/Question";
import { requireClassAccess, requireOrgContext } from "@/lib/auth/rbac";
import { liveQuizActionSchema } from "@/lib/validations/nextgen";
import { ROLES, STAFF_ROLES } from "@/constants/roles";
import { buildLiveQuizSnapshot } from "@/services/live-quiz";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";

type RouteContext = { params: Promise<{ code: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireOrgContext();
    const { code } = await context.params;
    const cleanCode = code.trim().toUpperCase();

    await connectDB();
    const session = await LiveQuizSession.findOne({
      code: cleanCode,
      organizationId: user.organizationId,
    });
    if (!session) {
      return fail("Live quiz session not found in your organization", 404);
    }

    await requireClassAccess(user, session.classId.toString());

    const snapshot = await buildLiveQuizSnapshot(session, user);
    return ok(snapshot, "Live quiz snapshot fetched");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireOrgContext();
    const { code } = await context.params;
    const cleanCode = code.trim().toUpperCase();

    const body = await request.json();
    const parsed = liveQuizActionSchema.parse(body);

    await connectDB();
    const session = await LiveQuizSession.findOne({
      code: cleanCode,
      organizationId: user.organizationId,
    });
    if (!session) {
      return fail("Live quiz session not found in your organization", 404);
    }

    await requireClassAccess(user, session.classId.toString());
    const isStaff = STAFF_ROLES.includes(user.role);

    if (parsed.action === "JOIN") {
      if (session.status === "FINISHED") {
        return fail("This live quiz has already finished", 400);
      }
      if (user.role === ROLES.STUDENT) {
        const already = session.participants.some(
          (p) => p.studentId.toString() === user.id
        );
        if (!already) {
          session.participants.push({
            studentId: new mongoose.Types.ObjectId(user.id),
            name: user.name,
            score: 0,
            streak: 0,
            correctCount: 0,
            answers: [],
            joinedAt: new Date(),
          });
          await session.save();
        }
      }
    } else if (parsed.action === "SUBMIT_ANSWER") {
      if (session.status !== "ACTIVE") {
        return fail("Question is not accepting answers right now", 400);
      }
      const idx = session.currentQuestionIndex;
      if (
        parsed.questionIndex !== undefined &&
        parsed.questionIndex !== idx
      ) {
        return fail("This question is no longer active", 409);
      }

      let participant = session.participants.find(
        (p) => p.studentId.toString() === user.id
      );
      if (!participant) {
        session.participants.push({
          studentId: new mongoose.Types.ObjectId(user.id),
          name: user.name,
          score: 0,
          streak: 0,
          correctCount: 0,
          answers: [],
          joinedAt: new Date(),
        });
        participant = session.participants[session.participants.length - 1];
      }

      if (participant.answers.some((a) => a.questionIndex === idx)) {
        return fail("You already answered this question", 409);
      }

      const qDoc = await Question.findOne({
        _id: session.questionIds[idx],
        organizationId: user.organizationId,
      })
        .select("+correctAnswers")
        .lean();
      if (!qDoc) return fail("Question not found", 404);

      const correct = qDoc.correctAnswers || [];
      const selected = parsed.selectedOptions || [];
      const isCorrect =
        selected.length === correct.length &&
        selected.every((s) => correct.includes(s));

      const now = new Date();
      const elapsedSec = session.questionStartedAt
        ? Math.max(0, (now.getTime() - session.questionStartedAt.getTime()) / 1000)
        : session.questionDurationSeconds;
      const ratioLeft = Math.max(
        0,
        1 - elapsedSec / Math.max(1, session.questionDurationSeconds)
      );

      let pointsAwarded = 0;
      if (isCorrect) {
        participant.streak += 1;
        participant.correctCount += 1;
        const speedBonus = Math.round(ratioLeft * 50);
        const streakBonus = Math.min(50, (participant.streak - 1) * 10);
        pointsAwarded = 100 + speedBonus + streakBonus;
        participant.score += pointsAwarded;
      } else {
        participant.streak = 0;
      }

      participant.answers.push({
        questionIndex: idx,
        selectedOptions: selected,
        isCorrect,
        pointsAwarded,
        answeredAt: now,
      });
      await session.save();
    } else {
      // Host controls: START, REVEAL, NEXT, FINISH
      if (!isStaff) {
        return fail("Only teachers/admins can control a live quiz", 403);
      }

      if (parsed.action === "START") {
        session.status = "ACTIVE";
        session.currentQuestionIndex = 0;
        session.questionStartedAt = new Date();
      } else if (parsed.action === "REVEAL") {
        session.status = "QUESTION_ENDED";
      } else if (parsed.action === "NEXT") {
        const nextIdx = session.currentQuestionIndex + 1;
        if (nextIdx >= session.questionIds.length) {
          session.status = "FINISHED";
        } else {
          session.currentQuestionIndex = nextIdx;
          session.status = "ACTIVE";
          session.questionStartedAt = new Date();
        }
      } else if (parsed.action === "FINISH") {
        session.status = "FINISHED";
      }
      await session.save();
    }

    const snapshot = await buildLiveQuizSnapshot(session, user);
    return ok(snapshot, "Live quiz updated");
  } catch (error) {
    return handleApiError(error);
  }
}
