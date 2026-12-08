import crypto from "node:crypto";
import path from "node:path";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { env } from "@/config/env";
import { ApiHttpError } from "@/lib/utils/api-response";
import type { UploadedCloudFile } from "@/lib/storage/cloudinary";

let s3Client: S3Client | null = null;

function getFilebaseClient(): S3Client {
  if (!s3Client) {
    s3Client = new S3Client({
      endpoint: env.FILEBASE_ENDPOINT,
      region: "auto",
      forcePathStyle: true,
      requestChecksumCalculation: "WHEN_REQUIRED",
      responseChecksumValidation: "WHEN_REQUIRED",
      credentials: {
        accessKeyId: env.FILEBASE_ACCESS_KEY,
        secretAccessKey: env.FILEBASE_SECRET_KEY,
      },
    });
  }
  return s3Client;
}

const SAFE_FILENAME_REGEX = /[^a-zA-Z0-9._-]/g;

function normalizeFileKey(fileKey: string): string {
  const normalized = fileKey.replace(/\\/g, "/").replace(/^\/+/, "");
  if (!normalized || normalized.includes("..")) {
    throw new ApiHttpError("Invalid file key", 400);
  }
  return normalized;
}

export async function uploadPdfToFilebase(
  buffer: Buffer,
  options: {
    category: "notes" | "books";
    originalName: string;
    mimeType: string;
    organizationSlug?: string;
  }
): Promise<UploadedCloudFile> {
  const client = getFilebaseClient();
  const safeName = path
    .basename(options.originalName)
    .replace(SAFE_FILENAME_REGEX, "_");
  const prefix = options.organizationSlug
    ? `orgs/${options.organizationSlug}/${options.category}`
    : options.category;
  const fileKey = `${prefix}/${crypto.randomUUID()}-${safeName}`;

  await client.send(
    new PutObjectCommand({
      Bucket: env.FILEBASE_BUCKET,
      Key: fileKey,
      Body: buffer,
      ContentType: options.mimeType || "application/pdf",
    })
  );

  return {
    fileKey,
    fileName: options.originalName,
    fileSize: buffer.byteLength,
    mimeType: options.mimeType || "application/pdf",
  };
}

export async function readPdfFromFilebase(fileKey: string): Promise<Buffer> {
  const client = getFilebaseClient();
  const key = normalizeFileKey(fileKey);

  const response = await client.send(
    new GetObjectCommand({
      Bucket: env.FILEBASE_BUCKET,
      Key: key,
    })
  );

  if (!response.Body) {
    throw new ApiHttpError("PDF content is empty in Filebase", 404);
  }

  const bytes = await response.Body.transformToByteArray();
  return Buffer.from(bytes);
}

export async function pdfExistsInFilebase(fileKey: string): Promise<boolean> {
  try {
    const client = getFilebaseClient();
    const key = normalizeFileKey(fileKey);
    await client.send(
      new HeadObjectCommand({
        Bucket: env.FILEBASE_BUCKET,
        Key: key,
      })
    );
    return true;
  } catch {
    return false;
  }
}

export async function deletePdfFromFilebase(fileKey: string): Promise<void> {
  if (!fileKey) return;
  const client = getFilebaseClient();
  const key = normalizeFileKey(fileKey);
  await client.send(
    new DeleteObjectCommand({
      Bucket: env.FILEBASE_BUCKET,
      Key: key,
    })
  );
}
