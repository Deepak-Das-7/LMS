import { NotesManager } from "@/components/teacher/notes-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Notes Management",
};

export default async function TeacherNotesPage(props: {
  searchParams: Promise<{
    classId?: string;
    subjectId?: string;
    chapterId?: string;
    type?: string;
    published?: string;
    search?: string;
  }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <NotesManager
      initialClassId={sp.classId || ""}
      initialSubjectId={sp.subjectId || ""}
      initialChapterId={sp.chapterId || ""}
      initialType={sp.type || ""}
      initialPublished={sp.published || ""}
      initialSearch={sp.search || ""}
    />
  );
}
