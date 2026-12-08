import { connectDB } from "@/lib/db/connect";
import { Notification } from "@/models/Notification";
import { getEnrolledClassIds, requireAuth } from "@/lib/auth/rbac";
import { ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function GET() {
  try {
    const user = await requireAuth();
    await connectDB();

    const filter =
      user.role === ROLES.STUDENT
        ? {
            organizationId: user.organizationId,
            $or: [
              { recipientId: user.id },
              {
                classId: {
                  $in: await getEnrolledClassIds(user.id, user.organizationId),
                },
              },
            ],
          }
        : {
            organizationId: user.organizationId,
            $or: [{ recipientId: user.id }, { createdBy: user.id }],
          };

    const items = await Notification.find(filter)
      .sort({ createdAt: -1 })
      .limit(30)
      .lean();

    const data = items.map((n) => ({
      _id: n._id.toString(),
      type: n.type,
      title: n.title,
      message: n.message,
      link: n.link,
      createdAt: n.createdAt,
      isRead: (n.readBy || []).some((id) => id.toString() === user.id),
    }));

    const unreadCount = data.filter((d) => !d.isRead).length;

    return ok({ items: data, unreadCount }, "Notifications fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await requireAuth();
    const body = await request.json();

    await connectDB();

    if (body?.markAll) {
      const enrolledIds =
        user.role === ROLES.STUDENT
          ? await getEnrolledClassIds(user.id, user.organizationId)
          : [];

      await Notification.updateMany(
        {
          organizationId: user.organizationId,
          $or: [
            { recipientId: user.id },
            ...(enrolledIds.length > 0
              ? [{ classId: { $in: enrolledIds } }]
              : []),
          ],
        },
        { $addToSet: { readBy: user.id } }
      );
      return ok({ markedAll: true }, "All notifications marked as read");
    }

    const notificationId =
      typeof body?.notificationId === "string" ? body.notificationId : "";
    if (!isValidObjectId(notificationId)) {
      return fail("Invalid notification ID", 400);
    }

    await Notification.findOneAndUpdate(
      { _id: notificationId, organizationId: user.organizationId },
      { $addToSet: { readBy: user.id } }
    );

    return ok({ notificationId }, "Notification marked as read");
  } catch (error) {
    return handleApiError(error);
  }
}
