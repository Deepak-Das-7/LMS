import { TestsManager } from "@/components/teacher/tests-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Test Series Management",
};

export default async function TeacherTestsPage(props: {
  searchParams: Promise<{
    classId?: string;
    subjectId?: string;
    status?: string;
    search?: string;
  }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <TestsManager
      initialClassId={sp.classId || ""}
      initialSubjectId={sp.subjectId || ""}
      initialStatus={sp.status || ""}
      initialSearch={sp.search || ""}
    />
  );
}
