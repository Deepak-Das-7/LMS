import { TeacherResultsViewer } from "@/components/teacher/teacher-results-viewer";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Test Results & Analytics",
};

export default async function TeacherResultsPage() {
  await requirePageRole(STAFF_ROLES);
  return <TeacherResultsViewer />;
}
