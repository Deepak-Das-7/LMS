import { QuestionsManager } from "@/components/teacher/questions-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Question Bank",
};

export default async function TeacherQuestionsPage(props: {
  searchParams: Promise<{
    classId?: string;
    subjectId?: string;
    chapterId?: string;
    difficulty?: string;
    type?: string;
    search?: string;
  }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <QuestionsManager
      initialClassId={sp.classId || ""}
      initialSubjectId={sp.subjectId || ""}
      initialChapterId={sp.chapterId || ""}
      initialDifficulty={sp.difficulty || ""}
      initialType={sp.type || ""}
      initialSearch={sp.search || ""}
    />
  );
}
