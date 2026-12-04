import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { env } from "@/config/env";
import { ApiHttpError } from "@/lib/utils/api-response";

export type UploadCategory = "notes" | "books" | "thumbnails" | "questions";

export interface StoredFileMeta {
  fileKey: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
}

export interface StorageProvider {
  saveFile(
    buffer: Buffer,
    options: {
      category: UploadCategory;
      originalName: string;
      mimeType: string;
    }
  ): Promise<StoredFileMeta>;
  readFile(fileKey: string): Promise<Buffer>;
  deleteFile(fileKey: string): Promise<void>;
  exists(fileKey: string): Promise<boolean>;
}

const SAFE_FILENAME_REGEX = /[^a-zA-Z0-9._-]/g;

class LocalStorageProvider implements StorageProvider {
  private get rootDir(): string {
    return path.resolve(/*turbopackIgnore: true*/ process.cwd(), env.UPLOAD_DIR);
  }

  private resolveSafePath(fileKey: string): string {
    const normalizedKey = fileKey.replace(/\\/g, "/").replace(/^\/+/, "");
    if (!normalizedKey || normalizedKey.includes("..")) {
      throw new ApiHttpError("Invalid file path", 400);
    }
    const target = path.resolve(this.rootDir, normalizedKey);
    if (!target.startsWith(this.rootDir + path.sep) && target !== this.rootDir) {
      throw new ApiHttpError("Invalid file path", 403);
    }
    return target;
  }

  async saveFile(
    buffer: Buffer,
    options: {
      category: UploadCategory;
      originalName: string;
      mimeType: string;
    }
  ): Promise<StoredFileMeta> {
    const safeName = path
      .basename(options.originalName)
      .replace(SAFE_FILENAME_REGEX, "_");
    const uniqueName = `${crypto.randomUUID()}-${safeName}`;
    const fileKey = `${options.category}/${uniqueName}`;
    const fullPath = this.resolveSafePath(fileKey);

    await fs.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.writeFile(fullPath, buffer);

    return {
      fileKey,
      fileName: options.originalName,
      fileSize: buffer.byteLength,
      mimeType: options.mimeType,
    };
  }

  async readFile(fileKey: string): Promise<Buffer> {
    const fullPath = this.resolveSafePath(fileKey);
    return fs.readFile(fullPath);
  }

  async deleteFile(fileKey: string): Promise<void> {
    const fullPath = this.resolveSafePath(fileKey);
    await fs.rm(fullPath, { force: true });
  }

  async exists(fileKey: string): Promise<boolean> {
    try {
      const fullPath = this.resolveSafePath(fileKey);
      await fs.access(fullPath);
      return true;
    } catch {
      return false;
    }
  }
}

export const storageProvider: StorageProvider = new LocalStorageProvider();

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
    // Check PDF magic header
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
