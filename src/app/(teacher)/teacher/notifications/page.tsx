import { connectDB } from "@/lib/db/connect";
import { Notification } from "@/models/Notification";
import { ClassModel } from "@/models/Class";
import { User } from "@/models/User";
import {
  ENTITY_STATUS,
  ROLES,
  STAFF_ROLES,
  USER_STATUS,
} from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import {
  TeacherNotificationsManager,
  type TeacherNotificationRow,
} from "@/components/teacher/teacher-notifications-manager";

export const metadata = {
  title: "Announcements & Alerts",
};

export default async function TeacherNotificationsPage() {
  const user = await requirePageRole(STAFF_ROLES);
  await connectDB();

  const [notifications, classes, students] = await Promise.all([
    Notification.find({
      organizationId: user.organizationId,
      $or: [
        { recipientId: user.id },
        { createdBy: user.id },
        { recipientId: null, classId: null },
      ],
    })
      .populate("classId", "name")
      .populate("recipientId", "name email")
      .sort({ createdAt: -1 })
      .limit(50)
      .lean(),
    ClassModel.find({
      organizationId: user.organizationId,
      status: ENTITY_STATUS.ACTIVE,
    })
      .sort({ order: 1, name: 1 })
      .select("_id name")
      .lean(),
    User.find({
      organizationId: user.organizationId,
      role: ROLES.STUDENT,
      status: USER_STATUS.ACTIVE,
    })
      .sort({ name: 1 })
      .select("_id name email")
      .limit(200)
      .lean(),
  ]);

  const initialItems: TeacherNotificationRow[] = notifications.map((n) => {
    const cls = n.classId as unknown as { name?: string } | null;
    const rec = n.recipientId as unknown as { name?: string } | null;
    return {
      _id: n._id.toString(),
      type: n.type,
      title: n.title,
      message: n.message,
      link: n.link,
      targetLabel: cls?.name
        ? `Class: ${cls.name}`
        : rec?.name
          ? `Student: ${rec.name}`
          : "All Students",
      createdAt: n.createdAt.toISOString(),
      isRead: (n.readBy || []).some((id) => id.toString() === user.id),
      canDelete:
        n.createdBy?.toString() === user.id || user.role !== ROLES.TEACHER,
    };
  });

  return (
    <TeacherNotificationsManager
      initialItems={initialItems}
      classes={classes.map((c) => ({ _id: c._id.toString(), label: c.name }))}
      students={students.map((s) => ({
        _id: s._id.toString(),
        label: `${s.name} (${s.email})`,
      }))}
    />
  );
}
