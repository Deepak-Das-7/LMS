import { SubjectsManager } from "@/components/teacher/subjects-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Subject Management",
};

export default async function TeacherSubjectsPage(props: {
  searchParams: Promise<{ classId?: string; search?: string }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <SubjectsManager
      initialClassId={sp.classId || ""}
      initialSearch={sp.search || ""}
    />
  );
}
