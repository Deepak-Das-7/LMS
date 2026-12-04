import { ClassesManager } from "@/components/teacher/classes-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Class Management",
};

export default async function TeacherClassesPage() {
  await requirePageRole(STAFF_ROLES);
  return <ClassesManager />;
}
