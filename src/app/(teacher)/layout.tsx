import { DashboardShell } from "@/components/layout/dashboard-shell";
import { teacherNavItems } from "@/config/site";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { connectDB } from "@/lib/db/connect";
import { Notification } from "@/models/Notification";

export const dynamic = "force-dynamic";

export default async function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requirePageRole(STAFF_ROLES);
  await connectDB();

  const unreadNotifications = await Notification.countDocuments({
    organizationId: user.organizationId,
    $or: [{ recipientId: user.id }, { recipientId: null, classId: null }],
    readBy: { $ne: user.id },
  });

  return (
    <DashboardShell
      user={user}
      navItems={teacherNavItems}
      portalLabel="Teacher Portal"
      unreadNotifications={unreadNotifications}
      notificationsHref="/teacher/notifications"
    >
      {children}
    </DashboardShell>
  );
}
