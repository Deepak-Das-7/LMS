import { VideosManager } from "@/components/teacher/videos-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";

export const metadata = {
  title: "Video Lecture Management",
};

export default async function TeacherVideosPage() {
  await requirePageRole(STAFF_ROLES);
  return <VideosManager />;
}
