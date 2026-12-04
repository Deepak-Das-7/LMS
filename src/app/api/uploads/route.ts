import { NextResponse } from "next/server";
import { requireAuth, requireRole } from "@/lib/auth/rbac";
import {
  storageProvider,
  validateUploadedFile,
  type UploadCategory,
} from "@/lib/storage";
import { STAFF_ROLES } from "@/constants/roles";
import { created, fail, handleApiError } from "@/lib/utils/api-response";

const ALLOWED_CATEGORIES = new Set<UploadCategory>([
  "notes",
  "books",
  "thumbnails",
  "questions",
]);

export async function POST(request: Request) {
  try {
    await requireRole(STAFF_ROLES);

    const formData = await request.formData();
    const file = formData.get("file");
    const rawCategory = (formData.get("category") as string) || "notes";

    if (!(file instanceof File)) {
      return fail("No file provided", 400);
    }

    if (!ALLOWED_CATEGORIES.has(rawCategory as UploadCategory)) {
      return fail("Invalid upload category", 400);
    }
    const category = rawCategory as UploadCategory;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const kind =
      category === "notes" || category === "books" ? "pdf" : "image";
    validateUploadedFile(file, buffer, kind);

    const stored = await storageProvider.saveFile(buffer, {
      category,
      originalName: file.name,
      mimeType: file.type,
    });

    return created(stored, "File uploaded successfully");
  } catch (error) {
    return handleApiError(error);
  }
}

/**
 * Serves safe non-sensitive uploaded images (thumbnails, book covers, question images)
 * to authenticated users.
 */
export async function GET(request: Request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const key = searchParams.get("key") || "";

    if (
      !key.startsWith("thumbnails/") &&
      !key.startsWith("questions/")
    ) {
      return fail("Invalid image key", 403);
    }

    const exists = await storageProvider.exists(key);
    if (!exists) {
      return fail("File not found", 404);
    }

    const buffer = await storageProvider.readFile(key);
    const ext = key.split(".").pop()?.toLowerCase();
    const mime =
      ext === "png"
        ? "image/png"
        : ext === "webp"
          ? "image/webp"
          : "image/jpeg";

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": mime,
        "Content-Disposition": "inline",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
