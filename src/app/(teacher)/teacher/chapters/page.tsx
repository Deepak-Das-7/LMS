import { ChaptersManager } from "@/components/teacher/chapters-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Chapter Management",
};

export default async function TeacherChaptersPage(props: {
  searchParams: Promise<{
    classId?: string;
    subjectId?: string;
    published?: string;
    search?: string;
  }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <ChaptersManager
      initialClassId={sp.classId || ""}
      initialSubjectId={sp.subjectId || ""}
      initialPublished={sp.published || ""}
      initialSearch={sp.search || ""}
    />
  );
}
