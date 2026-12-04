import { SubjectsManager } from "@/components/teacher/subjects-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Subject Management",
};

export default async function TeacherSubjectsPage() {
  await requirePageRole(STAFF_ROLES);
  return <SubjectsManager />;
}
