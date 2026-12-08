import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Note } from "@/models/Note";
import { requireAuth, requireClassAccess } from "@/lib/auth/rbac";
import { pdfFileExists, readPdfFile } from "@/lib/storage";
import { NOTE_TYPES, ROLES } from "@/constants/roles";
import { fail, handleApiError } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid note ID", 400);

    const { searchParams } = new URL(request.url);
    const download = searchParams.get("download") === "1";

    await connectDB();
    const note = await Note.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!note) return fail("Note not found", 404);

    await requireClassAccess(user, note.classId.toString());

    if (user.role === ROLES.STUDENT && !note.isPublished) {
      return fail("This note is not published", 403);
    }

    if (note.type !== NOTE_TYPES.PDF || !note.fileKey) {
      return fail("This note does not have a PDF attachment", 400);
    }

    if (download && user.role === ROLES.STUDENT && !note.allowDownload) {
      return fail("Downloading is disabled for this note", 403);
    }

    const exists = await pdfFileExists(note.fileKey);
    if (!exists) {
      return fail("PDF file could not be found in Filebase storage", 404);
    }

    const buffer = await readPdfFile(note.fileKey);
    const safeFileName = (note.fileName || "note.pdf").replace(/"/g, "");
    const disposition = download
      ? `attachment; filename="${safeFileName}"`
      : `inline; filename="${safeFileName}"`;

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": note.mimeType || "application/pdf",
        "Content-Disposition": disposition,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
