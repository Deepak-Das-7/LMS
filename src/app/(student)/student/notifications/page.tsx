import { connectDB } from "@/lib/db/connect";
import { Notification } from "@/models/Notification";
import { ROLES } from "@/constants/roles";
import { getEnrolledClassIds, requirePageRole } from "@/lib/auth/rbac";
import {
  StudentNotificationsInbox,
  type InboxNotificationItem,
} from "@/components/student/student-notifications-inbox";

export const metadata = {
  title: "Notifications & Announcements",
};

export default async function StudentNotificationsPage() {
  const user = await requirePageRole([ROLES.STUDENT]);
  await connectDB();

  const enrolledClassIds = await getEnrolledClassIds(
    user.id,
    user.organizationId
  );

  const items = await Notification.find({
    organizationId: user.organizationId,
    $or: [
      { recipientId: user.id },
      { classId: { $in: enrolledClassIds } },
      { recipientId: null, classId: null },
    ],
  })
    .populate("classId", "name")
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  const serialized: InboxNotificationItem[] = items.map((n) => {
    const cls = n.classId as unknown as { name?: string } | null;
    return {
      _id: n._id.toString(),
      type: n.type,
      title: n.title,
      message: n.message,
      link: n.link,
      targetLabel: cls?.name
        ? cls.name
        : !n.recipientId && !n.classId
          ? "All Students"
          : undefined,
      createdAt: n.createdAt.toISOString(),
      isRead: (n.readBy || []).some((id) => id.toString() === user.id),
    };
  });

  return <StudentNotificationsInbox initialItems={serialized} />;
}
