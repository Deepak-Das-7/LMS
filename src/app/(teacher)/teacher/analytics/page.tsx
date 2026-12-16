import { TeacherAnalyticsV2Loader } from "@/components/teacher/teacher-analytics-v2-loader";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { getTeacherAnalyticsV2 } from "@/services/analytics";

export const metadata = {
  title: "Analytics 2.0",
};

export default async function TeacherAnalyticsV2Page() {
  const user = await requirePageRole(STAFF_ROLES);
  const initialData = await getTeacherAnalyticsV2(user.organizationId);

  return <TeacherAnalyticsV2Loader initialData={initialData} />;
}
