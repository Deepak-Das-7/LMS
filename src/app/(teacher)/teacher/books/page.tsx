import { BooksManager } from "@/components/teacher/books-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Books Management",
};

export default async function TeacherBooksPage(props: {
  searchParams: Promise<{
    classId?: string;
    subjectId?: string;
    language?: string;
    published?: string;
    search?: string;
  }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <BooksManager
      initialClassId={sp.classId || ""}
      initialSubjectId={sp.subjectId || ""}
      initialLanguage={sp.language || ""}
      initialPublished={sp.published || ""}
      initialSearch={sp.search || ""}
    />
  );
}
