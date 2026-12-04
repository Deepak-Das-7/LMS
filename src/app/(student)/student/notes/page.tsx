import { Suspense } from "react";
import { StudentNotesBrowser } from "@/components/student/student-notes-browser";
import { Skeleton } from "@/components/ui/skeleton";
import { ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Study Notes",
};

export default async function StudentNotesPage() {
  await requirePageRole([ROLES.STUDENT]);
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <StudentNotesBrowser />
    </Suspense>
  );
}
