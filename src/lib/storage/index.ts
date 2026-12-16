import path from "node:path";
import { env } from "@/config/env";
import { ApiHttpError } from "@/lib/utils/api-response";
import {
  deleteImageFromCloudinary,
  uploadImageToCloudinary,
  type UploadedCloudFile,
} from "@/lib/storage/cloudinary";
import {
  deletePdfFromFilebase,
  pdfExistsInFilebase,
  readPdfFromFilebase,
  uploadPdfToFilebase,
} from "@/lib/storage/filebase";

export type UploadCategory = "notes" | "books" | "thumbnails" | "questions" | "avatars";
export type StoredFileMeta = UploadedCloudFile;

export const ALLOWED_PDF_MIME = "application/pdf";
export const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export function validateUploadedFile(
  file: File,
  buffer: Buffer,
  kind: "pdf" | "image"
): void {
  if (kind === "pdf") {
    const ext = path.extname(file.name).toLowerCase();
    if (ext !== ".pdf" || file.type !== ALLOWED_PDF_MIME) {
      throw new ApiHttpError("Only valid PDF (.pdf) files are allowed", 400);
    }
    if (buffer.byteLength > env.MAX_PDF_SIZE_BYTES) {
      throw new ApiHttpError(
        `PDF exceeds maximum allowed size (${Math.round(
          env.MAX_PDF_SIZE_BYTES / (1024 * 1024)
        )} MB)`,
        400
      );
    }
    const header = buffer.subarray(0, 5).toString("ascii");
    if (header !== "%PDF-") {
      throw new ApiHttpError("Uploaded file is not a valid PDF document", 400);
    }
    return;
  }

  if (!ALLOWED_IMAGE_MIMES.has(file.type)) {
    throw new ApiHttpError("Only JPEG, PNG, and WebP images are allowed", 400);
  }
  if (buffer.byteLength > env.MAX_IMAGE_SIZE_BYTES) {
    throw new ApiHttpError(
      `Image exceeds maximum allowed size (${Math.round(
        env.MAX_IMAGE_SIZE_BYTES / (1024 * 1024)
      )} MB)`,
      400
    );
  }
}

export async function saveUploadedFile(
  buffer: Buffer,
  options: {
    category: UploadCategory;
    originalName: string;
    mimeType: string;
    organizationSlug?: string;
  }
): Promise<StoredFileMeta> {
  if (options.category === "notes" || options.category === "books") {
    return uploadPdfToFilebase(buffer, {
      category: options.category,
      originalName: options.originalName,
      mimeType: options.mimeType,
      organizationSlug: options.organizationSlug,
    });
  }

  return uploadImageToCloudinary(buffer, {
    category: options.category,
    originalName: options.originalName,
    mimeType: options.mimeType,
    organizationSlug: options.organizationSlug,
  });
}

export {
  readPdfFromFilebase as readPdfFile,
  pdfExistsInFilebase as pdfFileExists,
  deletePdfFromFilebase as deletePdfFile,
  deleteImageFromCloudinary as deleteImageFile,
};
