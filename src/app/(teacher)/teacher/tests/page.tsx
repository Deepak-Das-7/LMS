import { TestsManager } from "@/components/teacher/tests-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Test Series Management",
};

export default async function TeacherTestsPage() {
  await requirePageRole(STAFF_ROLES);
  return <TestsManager />;
}
