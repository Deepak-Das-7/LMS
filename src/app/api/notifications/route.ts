import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { Notification } from "@/models/Notification";
import { ClassModel } from "@/models/Class";
import { User } from "@/models/User";
import { getEnrolledClassIds, requireAuth, requireRole } from "@/lib/auth/rbac";
import {
  NOTIFICATION_TYPES,
  ROLES,
  STAFF_ROLES,
  type NotificationType,
} from "@/constants/roles";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const createNotificationSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(160),
  message: z.string().trim().min(2, "Message must be at least 2 characters").max(500),
  type: z
    .enum(Object.values(NOTIFICATION_TYPES) as [NotificationType, ...NotificationType[]])
    .default(NOTIFICATION_TYPES.SYSTEM),
  targetScope: z.enum(["ALL_STUDENTS", "CLASS", "STUDENT"]).default("ALL_STUDENTS"),
  classId: z.string().optional().or(z.literal("")),
  recipientId: z.string().optional().or(z.literal("")),
  link: z.string().trim().max(300).optional().or(z.literal("")),
});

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
              { recipientId: null, classId: null },
            ],
          }
        : {
            organizationId: user.organizationId,
            $or: [
              { recipientId: user.id },
              { createdBy: user.id },
              { recipientId: null, classId: null },
            ],
          };

    const items = await Notification.find(filter)
      .populate("classId", "name")
      .populate("recipientId", "name email")
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const data = items.map((n) => {
      const cls = n.classId as unknown as { name?: string } | null;
      const rec = n.recipientId as unknown as { name?: string; email?: string } | null;
      const targetLabel = cls?.name
        ? `Class: ${cls.name}`
        : rec?.name
          ? `Student: ${rec.name}`
          : "All Students";

      return {
        _id: n._id.toString(),
        type: n.type,
        title: n.title,
        message: n.message,
        link: n.link,
        createdAt: n.createdAt,
        targetLabel,
        canDelete:
          STAFF_ROLES.includes(user.role) &&
          (n.createdBy?.toString() === user.id || user.role !== ROLES.TEACHER),
        isRead: (n.readBy || []).some((id) => id.toString() === user.id),
      };
    });

    const unreadCount = data.filter((d) => !d.isRead).length;

    return ok({ items: data, unreadCount }, "Notifications fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = createNotificationSchema.parse(body);

    const cleanLink = parsed.link?.trim();
    if (cleanLink && !cleanLink.startsWith("/")) {
      return fail("Notification link must be an internal route starting with /", 400);
    }

    await connectDB();

    let classId: string | undefined;
    let recipientId: string | undefined;

    if (parsed.targetScope === "CLASS") {
      if (!parsed.classId || !isValidObjectId(parsed.classId)) {
        return fail("Select a valid target class", 400);
      }
      const cls = await ClassModel.findOne({
        _id: parsed.classId,
        organizationId: staff.organizationId,
      })
        .select("_id")
        .lean();
      if (!cls) return fail("Target class not found in your organization", 404);
      classId = parsed.classId;
    } else if (parsed.targetScope === "STUDENT") {
      if (!parsed.recipientId || !isValidObjectId(parsed.recipientId)) {
        return fail("Select a valid target student", 400);
      }
      const student = await User.findOne({
        _id: parsed.recipientId,
        organizationId: staff.organizationId,
        role: ROLES.STUDENT,
      })
        .select("_id")
        .lean();
      if (!student) return fail("Target student not found in your organization", 404);
      recipientId = parsed.recipientId;
    }

    const doc = await Notification.create({
      organizationId: staff.organizationId,
      ...(classId ? { classId } : {}),
      ...(recipientId ? { recipientId } : {}),
      type: parsed.type,
      title: parsed.title,
      message: parsed.message,
      ...(cleanLink ? { link: cleanLink } : {}),
      createdBy: staff.id,
      readBy: [staff.id],
    });

    return created(doc, "Announcement published successfully");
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
      if (user.role === ROLES.STUDENT) {
        const enrolledIds = await getEnrolledClassIds(user.id, user.organizationId);
        await Notification.updateMany(
          {
            organizationId: user.organizationId,
            $or: [
              { recipientId: user.id },
              ...(enrolledIds.length > 0
                ? [{ classId: { $in: enrolledIds } }]
                : []),
              { recipientId: null, classId: null },
            ],
          },
          { $addToSet: { readBy: user.id } }
        );
      } else {
        await Notification.updateMany(
          {
            organizationId: user.organizationId,
            $or: [
              { recipientId: user.id },
              { createdBy: user.id },
              { recipientId: null, classId: null },
            ],
          },
          { $addToSet: { readBy: user.id } }
        );
      }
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

export async function DELETE(request: Request) {
  try {
    const staff = await requireRole(STAFF_ROLES);
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id")?.trim() || "";
    if (!isValidObjectId(id)) {
      return fail("Invalid notification ID", 400);
    }

    await connectDB();

    const filter: Record<string, unknown> = {
      _id: id,
      organizationId: staff.organizationId,
    };
    if (staff.role === ROLES.TEACHER) {
      filter.createdBy = staff.id;
    }

    const deleted = await Notification.findOneAndDelete(filter).lean();
    if (!deleted) {
      return fail("Announcement not found or cannot be deleted", 404);
    }

    return ok({ id }, "Announcement deleted");
  } catch (error) {
    return handleApiError(error);
  }
}
