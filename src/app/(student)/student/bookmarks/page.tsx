import { StudentBookmarksView } from "@/components/student/student-bookmarks-view";
import { ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Saved Bookmarks",
};

export default async function StudentBookmarksPage() {
  await requirePageRole([ROLES.STUDENT]);
  return <StudentBookmarksView />;
}
