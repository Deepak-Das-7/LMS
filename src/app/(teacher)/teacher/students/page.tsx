import { StudentsManager } from "@/components/teacher/students-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Student Management",
};

export default async function TeacherStudentsPage(props: {
  searchParams: Promise<{
    enrollment?: string;
    classId?: string;
    status?: string;
    search?: string;
  }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <StudentsManager
      initialEnrollmentFilter={sp.enrollment || ""}
      initialClassId={sp.classId || ""}
      initialStatusFilter={sp.status || ""}
      initialSearch={sp.search || ""}
    />
  );
}
