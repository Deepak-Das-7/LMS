import { ChaptersManager } from "@/components/teacher/chapters-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Chapter Management",
};

export default async function TeacherChaptersPage() {
  await requirePageRole(STAFF_ROLES);
  return <ChaptersManager />;
}
