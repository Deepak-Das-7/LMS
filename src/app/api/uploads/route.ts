import { requireRole } from "@/lib/auth/rbac";
import {
  saveUploadedFile,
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

    const stored = await saveUploadedFile(buffer, {
      category,
      originalName: file.name,
      mimeType: file.type,
    });

    return created(stored, "File uploaded successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
