import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import {
  Bookmark,
  BOOKMARK_ITEM_TYPES,
  type BookmarkItemType,
} from "@/models/Bookmark";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { getEnrolledClassIds, requireAuth } from "@/lib/auth/rbac";
import { ROLES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

const bookmarkMutationSchema = z.object({
  itemType: z.enum(BOOKMARK_ITEM_TYPES),
  itemId: z.string().min(1),
  action: z.enum(["toggle", "add", "remove"]).optional().default("toggle"),
});

export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const detailed = searchParams.get("detailed") === "1";
    const typeFilter = searchParams.get("itemType");

    await connectDB();

    const filter: Record<string, unknown> = {
      organizationId: user.organizationId,
      studentId: user.id,
    };
    if (
      typeFilter &&
      (BOOKMARK_ITEM_TYPES as readonly string[]).includes(typeFilter)
    ) {
      filter.itemType = typeFilter;
    }

    const bookmarks = await Bookmark.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    const keys = bookmarks.map((b) => ({
      _id: b._id.toString(),
      itemType: b.itemType,
      itemId: b.itemId.toString(),
      createdAt: b.createdAt,
    }));

    if (!detailed) {
      return ok({ keys }, "Bookmarks fetched successfully");
    }

    const noteIds = bookmarks
      .filter((b) => b.itemType === "NOTE")
      .map((b) => b.itemId);
    const videoIds = bookmarks
      .filter((b) => b.itemType === "VIDEO")
      .map((b) => b.itemId);
    const bookIds = bookmarks
      .filter((b) => b.itemType === "BOOK")
      .map((b) => b.itemId);

    const enrolledIds =
      user.role === ROLES.STUDENT
        ? await getEnrolledClassIds(user.id, user.organizationId)
        : null;

    const baseScope: Record<string, unknown> = {
      organizationId: user.organizationId,
      ...(enrolledIds
        ? { classId: { $in: enrolledIds }, isPublished: true }
        : {}),
    };

    const [notes, videos, books] = await Promise.all([
      noteIds.length > 0
        ? Note.find({ ...baseScope, _id: { $in: noteIds } })
            .populate("classId", "name")
            .populate("subjectId", "name")
            .populate("chapterId", "title")
            .select("title description type fileSize classId subjectId chapterId")
            .lean()
        : Promise.resolve([]),
      videoIds.length > 0
        ? Video.find({ ...baseScope, _id: { $in: videoIds } })
            .populate("classId", "name")
            .populate("subjectId", "name")
            .populate("chapterId", "title")
            .select(
              "title description youtubeVideoId thumbnail duration classId subjectId chapterId"
            )
            .lean()
        : Promise.resolve([]),
      bookIds.length > 0
        ? Book.find({ ...baseScope, _id: { $in: bookIds } })
            .populate("classId", "name")
            .populate("subjectId", "name")
            .select(
              "title author language coverImage fileSize classId subjectId"
            )
            .lean()
        : Promise.resolve([]),
    ]);

    const noteMap = new Map(notes.map((n) => [n._id.toString(), n]));
    const videoMap = new Map(videos.map((v) => [v._id.toString(), v]));
    const bookMap = new Map(books.map((bk) => [bk._id.toString(), bk]));

    const items = bookmarks
      .map((b) => {
        const idStr = b.itemId.toString();
        if (b.itemType === "NOTE") {
          const doc = noteMap.get(idStr);
          if (!doc) return null;
          return {
            _id: b._id.toString(),
            itemType: "NOTE" as const,
            itemId: idStr,
            savedAt: b.createdAt,
            title: doc.title,
            subtitle: doc.description || `${doc.type} Study Note`,
            badge: doc.type,
            href: `/student/notes/${idStr}`,
            className:
              typeof doc.classId === "object" && doc.classId
                ? (doc.classId as { name?: string }).name || ""
                : "",
            subjectName:
              typeof doc.subjectId === "object" && doc.subjectId
                ? (doc.subjectId as { name?: string }).name || ""
                : "",
            chapterTitle:
              typeof doc.chapterId === "object" && doc.chapterId
                ? (doc.chapterId as { title?: string }).title || ""
                : "",
          };
        }
        if (b.itemType === "VIDEO") {
          const doc = videoMap.get(idStr);
          if (!doc) return null;
          const chId =
            typeof doc.chapterId === "object" && doc.chapterId
              ? (doc.chapterId as { _id?: { toString(): string } })._id?.toString() || ""
              : "";
          return {
            _id: b._id.toString(),
            itemType: "VIDEO" as const,
            itemId: idStr,
            savedAt: b.createdAt,
            title: doc.title,
            subtitle: doc.description || doc.duration || "Video Lecture",
            badge: doc.duration || "VIDEO",
            thumbnail:
              doc.thumbnail ||
              `https://img.youtube.com/vi/${doc.youtubeVideoId}/hqdefault.jpg`,
            href: `/student/videos?${chId ? `chapterId=${chId}&` : ""}videoId=${idStr}`,
            className:
              typeof doc.classId === "object" && doc.classId
                ? (doc.classId as { name?: string }).name || ""
                : "",
            subjectName:
              typeof doc.subjectId === "object" && doc.subjectId
                ? (doc.subjectId as { name?: string }).name || ""
                : "",
            chapterTitle:
              typeof doc.chapterId === "object" && doc.chapterId
                ? (doc.chapterId as { title?: string }).title || ""
                : "",
          };
        }
        const doc = bookMap.get(idStr);
        if (!doc) return null;
        return {
          _id: b._id.toString(),
          itemType: "BOOK" as const,
          itemId: idStr,
          savedAt: b.createdAt,
          title: doc.title,
          subtitle: `${doc.author} · ${doc.language}`,
          badge: doc.language || "BOOK",
          thumbnail: doc.coverImage || undefined,
          href: `/student/books`,
          className:
            typeof doc.classId === "object" && doc.classId
              ? (doc.classId as { name?: string }).name || ""
              : "",
          subjectName:
            doc.subjectId && typeof doc.subjectId === "object"
              ? (doc.subjectId as { name?: string }).name || ""
              : "",
          chapterTitle: "",
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    return ok({ keys, items }, "Detailed bookmarks fetched successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireAuth();
    const body = await request.json();
    const parsed = bookmarkMutationSchema.parse(body);

    if (!isValidObjectId(parsed.itemId)) {
      return fail("Invalid item ID", 400);
    }

    await connectDB();

    const enrolledIds =
      user.role === ROLES.STUDENT
        ? await getEnrolledClassIds(user.id, user.organizationId)
        : null;

    const targetFilter: Record<string, unknown> = {
      _id: parsed.itemId,
      organizationId: user.organizationId,
      ...(enrolledIds
        ? { classId: { $in: enrolledIds }, isPublished: true }
        : {}),
    };

    let targetExists = false;
    if (parsed.itemType === "NOTE") {
      targetExists = Boolean(await Note.exists(targetFilter));
    } else if (parsed.itemType === "VIDEO") {
      targetExists = Boolean(await Video.exists(targetFilter));
    } else {
      targetExists = Boolean(await Book.exists(targetFilter));
    }

    if (!targetExists) {
      return fail("Item not found or unavailable", 404);
    }

    const query = {
      organizationId: user.organizationId,
      studentId: user.id,
      itemType: parsed.itemType,
      itemId: parsed.itemId,
    };

    const existing = await Bookmark.findOne(query).select("_id").lean();

    if (existing && (parsed.action === "toggle" || parsed.action === "remove")) {
      await Bookmark.deleteOne({ _id: existing._id });
      return ok({ bookmarked: false }, "Removed from bookmarks");
    }

    if (!existing && (parsed.action === "toggle" || parsed.action === "add")) {
      await Bookmark.create(query);
      return ok({ bookmarked: true }, "Saved to bookmarks");
    }

    return ok(
      { bookmarked: Boolean(existing) },
      existing ? "Already bookmarked" : "Not bookmarked"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id")?.trim();
    const itemType = searchParams.get("itemType")?.trim();
    const itemId = searchParams.get("itemId")?.trim();

    await connectDB();

    if (id && isValidObjectId(id)) {
      await Bookmark.deleteOne({
        _id: id,
        organizationId: user.organizationId,
        studentId: user.id,
      });
      return ok({ deleted: true }, "Bookmark removed");
    }

    if (
      itemType &&
      itemId &&
      (BOOKMARK_ITEM_TYPES as readonly string[]).includes(itemType) &&
      isValidObjectId(itemId)
    ) {
      await Bookmark.deleteOne({
        organizationId: user.organizationId,
        studentId: user.id,
        itemType: itemType as BookmarkItemType,
        itemId,
      });
      return ok({ deleted: true }, "Bookmark removed");
    }

    return fail("Provide a valid bookmark identifier", 400);
  } catch (error) {
    return handleApiError(error);
  }
}
