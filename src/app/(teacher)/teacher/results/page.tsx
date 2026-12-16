import { TeacherResultsViewer } from "@/components/teacher/teacher-results-viewer";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Test Results & Analytics",
};

export default async function TeacherResultsPage(props: {
  searchParams: Promise<{
    testId?: string;
    search?: string;
    passed?: string;
    status?: string;
  }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <TeacherResultsViewer
      initialTestId={sp.testId || ""}
      initialSearch={sp.search || ""}
      initialPassed={sp.passed || ""}
      initialStatus={sp.status || ""}
    />
  );
}
