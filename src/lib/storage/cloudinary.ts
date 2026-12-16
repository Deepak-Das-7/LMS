import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import path from "node:path";
import crypto from "node:crypto";
import { env } from "@/config/env";
import { ApiHttpError } from "@/lib/utils/api-response";

let configured = false;

function getCloudinaryClient() {
  if (!configured) {
    cloudinary.config({
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
      secure: true,
    });
    configured = true;
  }
  return cloudinary;
}

export interface UploadedCloudFile {
  fileKey: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
}

export async function uploadImageToCloudinary(
  buffer: Buffer,
  options: {
    category: "thumbnails" | "questions" | "avatars";
    originalName: string;
    mimeType: string;
    organizationSlug?: string;
  }
): Promise<UploadedCloudFile> {
  const client = getCloudinaryClient();
  const baseName = path
    .basename(options.originalName, path.extname(options.originalName))
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 60);
  const publicId = `${crypto.randomUUID()}-${baseName || "image"}`;
  const folder = options.organizationSlug
    ? `edupulse/orgs/${options.organizationSlug}/${options.category}`
    : `edupulse/${options.category}`;

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = client.uploader.upload_stream(
      {
        folder,
        public_id: publicId,
        resource_type: "image",
        overwrite: false,
      },
      (error, uploadResult) => {
        if (error || !uploadResult) {
          reject(
            new ApiHttpError(
              error?.message || "Cloudinary image upload failed",
              502
            )
          );
          return;
        }
        resolve(uploadResult);
      }
    );
    stream.end(buffer);
  });

  return {
    fileKey: result.secure_url,
    fileName: options.originalName,
    fileSize: buffer.byteLength,
    mimeType: options.mimeType,
  };
}

export function extractCloudinaryPublicId(imageUrl: string): string | null {
  try {
    const parsed = new URL(imageUrl);
    if (!parsed.hostname.endsWith("cloudinary.com")) {
      return null;
    }
    const marker = "/upload/";
    const idx = parsed.pathname.indexOf(marker);
    if (idx === -1) return null;

    let rest = parsed.pathname.slice(idx + marker.length);
    // Strip optional version segment e.g. v1733330000/
    rest = rest.replace(/^v\d+\//, "");
    // Strip file extension
    const dotIdx = rest.lastIndexOf(".");
    return dotIdx > 0 ? rest.slice(0, dotIdx) : rest;
  } catch {
    return null;
  }
}

export async function deleteImageFromCloudinary(
  imageUrl: string
): Promise<void> {
  if (!imageUrl) return;
  const publicId = extractCloudinaryPublicId(imageUrl);
  if (!publicId) return;

  const client = getCloudinaryClient();
  await client.uploader.destroy(publicId, { resource_type: "image" });
}
