import {
  LiveQuizArena,
  type LiveQuizSessionSummary,
} from "@/components/live-quiz/live-quiz-arena";
import { connectDB } from "@/lib/db/connect";
import { LiveQuizSession } from "@/models/LiveQuizSession";
import { getEnrolledClassIds, requirePageRole } from "@/lib/auth/rbac";
import { ROLES } from "@/constants/roles";

export const metadata = {
  title: "Live Quiz Arena",
};

export default async function StudentLiveQuizPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrolledIds = await getEnrolledClassIds(user.id, user.organizationId);
  const sessionDocs =
    enrolledIds.length > 0
      ? await LiveQuizSession.find({
          organizationId: user.organizationId,
          classId: { $in: enrolledIds },
          status: { $in: ["LOBBY", "ACTIVE", "QUESTION_ENDED"] },
        })
          .populate("classId", "name")
          .populate("subjectId", "name")
          .sort({ createdAt: -1 })
          .limit(15)
          .lean()
      : [];

  const initialSessions: LiveQuizSessionSummary[] = sessionDocs.map((s) => {
    const cls = s.classId as unknown as { name?: string } | null;
    const sub = s.subjectId as unknown as { name?: string } | null;
    return {
      _id: s._id.toString(),
      code: s.code,
      title: s.title,
      status: s.status,
      className: cls?.name || "Class",
      subjectName: sub?.name || "",
      questionCount: s.questionIds.length,
      participantCount: s.participants.length,
      questionDurationSeconds: s.questionDurationSeconds,
    };
  });

  return <LiveQuizArena mode="STUDENT" initialSessions={initialSessions} />;
}
