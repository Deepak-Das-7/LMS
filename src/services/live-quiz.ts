import { Question } from "@/models/Question";
import { ROLES } from "@/constants/roles";
import type { ILiveQuizSession } from "@/models/LiveQuizSession";
import type { SessionUser } from "@/types";

export async function buildLiveQuizSnapshot(
  session: ILiveQuizSession,
  user: SessionUser
) {
  const isStaff = user.role !== ROLES.STUDENT;
  const totalQuestions = session.questionIds.length;
  const idx = Math.min(
    Math.max(0, session.currentQuestionIndex),
    Math.max(0, totalQuestions - 1)
  );
  const currentQId = session.questionIds[idx];

  const qDoc = currentQId
    ? await Question.findOne({
        _id: currentQId,
        organizationId: session.organizationId,
      })
        .select("+correctAnswers")
        .lean()
    : null;

  const revealAnswer =
    isStaff ||
    session.status === "QUESTION_ENDED" ||
    session.status === "FINISHED";

  const currentQuestion = qDoc
    ? {
        _id: qDoc._id.toString(),
        questionText: qDoc.questionText,
        questionImage: qDoc.questionImage,
        type: qDoc.type,
        options: qDoc.options,
        marks: qDoc.marks,
        difficulty: qDoc.difficulty,
        ...(revealAnswer
          ? {
              correctAnswers: qDoc.correctAnswers || [],
              explanation: qDoc.explanation || "",
            }
          : {}),
      }
    : null;

  const leaderboard = [...session.participants]
    .sort((a, b) => b.score - a.score || b.correctCount - a.correctCount)
    .map((p, rankIdx) => {
      const currentAns = (p.answers || []).find((a) => a.questionIndex === idx);
      return {
        rank: rankIdx + 1,
        studentId: p.studentId.toString(),
        name: p.name,
        score: p.score,
        streak: p.streak,
        correctCount: p.correctCount,
        answeredCurrent: Boolean(currentAns),
        lastIsCorrect: revealAnswer ? currentAns?.isCorrect ?? null : null,
      };
    });

  const me = session.participants.find(
    (p) => p.studentId.toString() === user.id
  );
  const myCurrentAnswer = me?.answers.find((a) => a.questionIndex === idx);
  const answeredCurrentCount = session.participants.filter((p) =>
    p.answers.some((a) => a.questionIndex === idx)
  ).length;

  return {
    _id: session._id.toString(),
    code: session.code,
    title: session.title,
    classId: session.classId.toString(),
    status: session.status,
    currentQuestionIndex: idx,
    totalQuestions,
    questionDurationSeconds: session.questionDurationSeconds,
    questionStartedAt: session.questionStartedAt
      ? session.questionStartedAt.toISOString()
      : null,
    participantCount: session.participants.length,
    answeredCurrentCount,
    currentQuestion,
    leaderboard,
    myParticipant: me
      ? {
          score: me.score,
          streak: me.streak,
          correctCount: me.correctCount,
          answeredCurrent: Boolean(myCurrentAnswer),
          selectedOptions: myCurrentAnswer?.selectedOptions || [],
          isCorrect: revealAnswer ? myCurrentAnswer?.isCorrect ?? null : null,
          pointsAwarded: revealAnswer ? myCurrentAnswer?.pointsAwarded ?? 0 : 0,
        }
      : null,
  };
}
