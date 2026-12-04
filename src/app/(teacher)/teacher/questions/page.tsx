import { QuestionsManager } from "@/components/teacher/questions-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Question Bank",
};

export default async function TeacherQuestionsPage() {
  await requirePageRole(STAFF_ROLES);
  return <QuestionsManager />;
}
