import { connectDB } from "@/lib/db/connect";
import { Note } from "@/models/Note";
import { NoteAnnotation, type INoteAnnotation } from "@/models/NoteAnnotation";
import { requireAuth, requireClassAccess } from "@/lib/auth/rbac";
import { ROLES, STAFF_ROLES } from "@/constants/roles";
import { createAnnotationSchema } from "@/lib/validations/nextgen";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

function serializeAnnotation(
  doc: Pick<
    INoteAnnotation,
    | "_id"
    | "noteId"
    | "classId"
    | "authorId"
    | "authorName"
    | "authorRole"
    | "quote"
    | "noteText"
    | "color"
    | "visibility"
    | "isPinned"
    | "helpfulBy"
    | "createdAt"
  >,
  userId: string,
  isStaff: boolean
) {
  const authorIdStr = doc.authorId.toString();
  const helpfulIds = (doc.helpfulBy || []).map((id) => id.toString());
  return {
    _id: doc._id.toString(),
    noteId: doc.noteId.toString(),
    classId: doc.classId.toString(),
    authorId: authorIdStr,
    authorName: doc.authorName,
    authorRole: doc.authorRole,
    quote: doc.quote || "",
    noteText: doc.noteText,
    color: doc.color,
    visibility: doc.visibility,
    isPinned: Boolean(doc.isPinned),
    helpfulCount: helpfulIds.length,
    hasMarkedHelpful: helpfulIds.includes(userId),
    canDelete: isStaff || authorIdStr === userId,
    canPin: isStaff && doc.visibility === "CLASS",
    createdAt: doc.createdAt.toISOString(),
  };
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid note ID", 400);

    await connectDB();
    const note = await Note.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .select("_id classId isPublished")
      .lean();
    if (!note) return fail("Note not found", 404);

    await requireClassAccess(user, note.classId.toString());
    if (user.role === ROLES.STUDENT && !note.isPublished) {
      return fail("This note is not published", 403);
    }

    const annotations = await NoteAnnotation.find({
      organizationId: user.organizationId,
      noteId: note._id,
      $or: [{ visibility: "CLASS" }, { authorId: user.id }],
    })
      .sort({ isPinned: -1, createdAt: -1 })
      .limit(120)
      .lean();

    const isStaff = STAFF_ROLES.includes(user.role);
    return ok(
      {
        items: annotations.map((item) => serializeAnnotation(item, user.id, isStaff)),
      },
      "Annotations loaded"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid note ID", 400);

    const body = await request.json();
    const parsed = createAnnotationSchema.parse(body);

    await connectDB();
    const note = await Note.findOne({
      _id: id,
      organizationId: user.organizationId,
    })
      .select("_id classId isPublished")
      .lean();
    if (!note) return fail("Note not found", 404);

    await requireClassAccess(user, note.classId.toString());
    if (user.role === ROLES.STUDENT && !note.isPublished) {
      return fail("Cannot annotate an unpublished note", 403);
    }

    const created = await NoteAnnotation.create({
      organizationId: user.organizationId,
      noteId: note._id,
      classId: note.classId,
      authorId: user.id,
      authorName: user.name || "Learner",
      authorRole: user.role,
      quote: parsed.quote || "",
      noteText: parsed.noteText,
      color: parsed.color,
      visibility: parsed.visibility,
      isPinned: false,
      helpfulBy: [],
    });

    const isStaff = STAFF_ROLES.includes(user.role);
    return ok(
      serializeAnnotation(created, user.id, isStaff),
      "Annotation added",
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
