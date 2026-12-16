import { VideosManager } from "@/components/teacher/videos-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Video Lecture Management",
};

export default async function TeacherVideosPage(props: {
  searchParams: Promise<{
    classId?: string;
    subjectId?: string;
    chapterId?: string;
    published?: string;
    search?: string;
  }>;
}) {
  await requirePageRole(STAFF_ROLES);
  const sp = await props.searchParams;

  return (
    <VideosManager
      initialClassId={sp.classId || ""}
      initialSubjectId={sp.subjectId || ""}
      initialChapterId={sp.chapterId || ""}
      initialPublished={sp.published || ""}
      initialSearch={sp.search || ""}
    />
  );
}
