import { requireAuth, requireRole } from "@/lib/auth/rbac";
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
  "avatars",
]);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const rawCategory = (formData.get("category") as string) || "notes";

    if (!ALLOWED_CATEGORIES.has(rawCategory as UploadCategory)) {
      return fail("Invalid upload category", 400);
    }
    const category = rawCategory as UploadCategory;

    const user =
      category === "avatars"
        ? await requireAuth()
        : await requireRole(STAFF_ROLES);

    if (!user.organizationId) {
      return fail("No active organization selected for upload", 403);
    }

    if (!(file instanceof File)) {
      return fail("No file provided", 400);
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const kind =
      category === "notes" || category === "books" ? "pdf" : "image";
    validateUploadedFile(file, buffer, kind);

    const stored = await saveUploadedFile(buffer, {
      category,
      originalName: file.name,
      mimeType: file.type,
      organizationSlug: user.organizationSlug || user.organizationId,
    });

    return created(stored, "File uploaded successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
