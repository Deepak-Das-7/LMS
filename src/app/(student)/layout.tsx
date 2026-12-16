import { DashboardShell } from "@/components/layout/dashboard-shell";
import { studentNavItems } from "@/config/site";
import { ROLES } from "@/constants/roles";
import { getEnrolledClassIds, requirePageRole } from "@/lib/auth/rbac";
import { connectDB } from "@/lib/db/connect";
import { Notification } from "@/models/Notification";

export const dynamic = "force-dynamic";

export default async function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();
  const enrolledClassIds = await getEnrolledClassIds(
    user.id,
    user.organizationId
  );

  const unreadNotifications = await Notification.countDocuments({
    organizationId: user.organizationId,
    $or: [
      { recipientId: user.id },
      { classId: { $in: enrolledClassIds } },
      { recipientId: null, classId: null },
    ],
    readBy: { $ne: user.id },
  });

  return (
    <DashboardShell
      user={user}
      navItems={studentNavItems}
      portalLabel="Student Portal"
      unreadNotifications={unreadNotifications}
      notificationsHref="/student/notifications"
    >
      {children}
    </DashboardShell>
  );
}
