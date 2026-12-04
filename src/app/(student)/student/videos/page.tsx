import { Suspense } from "react";
import { StudentVideosBrowser } from "@/components/student/student-videos-browser";
import { Skeleton } from "@/components/ui/skeleton";
import { ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Video Lectures",
};

export default async function StudentVideosPage() {
  await requirePageRole([ROLES.STUDENT]);
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <StudentVideosBrowser />
    </Suspense>
  );
}
