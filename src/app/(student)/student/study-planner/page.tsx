import { StudyPlannerView } from "@/components/student/study-planner-view";
import { ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "AI Study Planner",
};

export default async function StudentStudyPlannerPage() {
  await requirePageRole([ROLES.STUDENT]);
  return <StudyPlannerView />;
}
