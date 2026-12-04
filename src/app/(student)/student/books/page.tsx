import { StudentBooksBrowser } from "@/components/student/student-books-browser";
import { ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Books Library",
};

export default async function StudentBooksPage() {
  await requirePageRole([ROLES.STUDENT]);
  return <StudentBooksBrowser />;
}
