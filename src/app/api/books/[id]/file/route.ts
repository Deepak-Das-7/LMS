import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Book } from "@/models/Book";
import { requireAuth, requireClassAccess } from "@/lib/auth/rbac";
import { pdfFileExists, readPdfFile } from "@/lib/storage";
import { ROLES } from "@/constants/roles";
import { fail, handleApiError } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: RouteContext) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    if (!isValidObjectId(id)) return fail("Invalid book ID", 400);

    const { searchParams } = new URL(request.url);
    const download = searchParams.get("download") === "1";

    await connectDB();
    const book = await Book.findOne({
      _id: id,
      organizationId: user.organizationId,
    }).lean();
    if (!book) return fail("Book not found", 404);

    await requireClassAccess(user, book.classId.toString());

    if (user.role === ROLES.STUDENT && !book.isPublished) {
      return fail("This book is not published", 403);
    }

    if (
      download &&
      user.role === ROLES.STUDENT &&
      (book.isRestricted || !book.allowDownload)
    ) {
      return fail(
        "This book is restricted to online reading only. Downloading is disabled.",
        403
      );
    }

    const exists = await pdfFileExists(book.fileKey);
    if (!exists) {
      return fail("Book PDF file could not be found in Filebase storage", 404);
    }

    const buffer = await readPdfFile(book.fileKey);
    const safeFileName = (book.fileName || "book.pdf").replace(/"/g, "");
    const disposition = download
      ? `attachment; filename="${safeFileName}"`
      : `inline; filename="${safeFileName}"`;

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": book.mimeType || "application/pdf",
        "Content-Disposition": disposition,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
