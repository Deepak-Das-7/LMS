import {
  LiveQuizArena,
  type LiveQuizClassOption,
  type LiveQuizSessionSummary,
  type LiveQuizSubjectOption,
  type LiveQuizTestOption,
} from "@/components/live-quiz/live-quiz-arena";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Test } from "@/models/Test";
import { LiveQuizSession } from "@/models/LiveQuizSession";
import { ENTITY_STATUS, STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Host Live Quiz",
};

export default async function TeacherLiveQuizPage() {
  const user = await requirePageRole(STAFF_ROLES);
  await connectDB();

  const [classDocs, subjectDocs, testDocs, sessionDocs] = await Promise.all([
    ClassModel.find({
      organizationId: user.organizationId,
      status: ENTITY_STATUS.ACTIVE,
    })
      .sort({ order: 1, name: 1 })
      .select("_id name")
      .lean(),
    Subject.find({
      organizationId: user.organizationId,
      status: ENTITY_STATUS.ACTIVE,
    })
      .sort({ order: 1, name: 1 })
      .select("_id name classId")
      .lean(),
    Test.find({ organizationId: user.organizationId })
      .sort({ createdAt: -1 })
      .limit(30)
      .select("_id title classId")
      .lean(),
    LiveQuizSession.find({ organizationId: user.organizationId })
      .populate("classId", "name")
      .populate("subjectId", "name")
      .sort({ createdAt: -1 })
      .limit(15)
      .lean(),
  ]);

  const classes: LiveQuizClassOption[] = classDocs.map((c) => ({
    _id: c._id.toString(),
    name: c.name,
  }));

  const subjects: LiveQuizSubjectOption[] = subjectDocs.map((s) => ({
    _id: s._id.toString(),
    name: s.name,
    classId: s.classId.toString(),
  }));

  const tests: LiveQuizTestOption[] = testDocs.map((t) => ({
    _id: t._id.toString(),
    title: t.title,
    classId: t.classId.toString(),
  }));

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

  return (
    <LiveQuizArena
      mode="HOST"
      initialSessions={initialSessions}
      classes={classes}
      subjects={subjects}
      tests={tests}
    />
  );
}
