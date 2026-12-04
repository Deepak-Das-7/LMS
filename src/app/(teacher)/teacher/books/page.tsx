import { BooksManager } from "@/components/teacher/books-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Books Management",
};

export default async function TeacherBooksPage() {
  await requirePageRole(STAFF_ROLES);
  return <BooksManager />;
}
