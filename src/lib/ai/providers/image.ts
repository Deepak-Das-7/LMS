import crypto from "node:crypto";
import { env } from "@/config/env";
import { saveUploadedFile } from "@/lib/storage";
import { clampAiInput } from "@/lib/ai/guardrails";

export interface GeneratedDiagramAsset {
  url: string;
  provider: "pollinations" | "huggingface";
  model: string;
  watermarked: boolean;
}

function detectImageMime(buf: Buffer): "image/png" | "image/jpeg" | "image/webp" | null {
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "image/png";
  }
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

async function persistDiagramIfCloudinaryConfigured(
  buffer: Buffer,
  mime: "image/png" | "image/jpeg" | "image/webp",
  organizationSlug: string,
  label: string
): Promise<string | null> {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    return null;
  }

  try {
    const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
    const uploaded = await saveUploadedFile(buffer, {
      category: "thumbnails",
      originalName: `ai-diagram-${label.slice(0, 24).replace(/[^a-z0-9]/gi, "-")}.${ext}`,
      mimeType: mime,
      organizationSlug,
    });
    return uploaded.fileKey;
  } catch {
    return null;
  }
}

/**
 * Generates an educational diagram via keyless Pollinations Flux/SD (primary)
 * or optional Hugging Face free inference space (fallback).
 */
export async function generateEducationalDiagram(params: {
  prompt: string;
  label: string;
  organizationSlug: string;
}): Promise<GeneratedDiagramAsset | null> {
  const safePrompt = clampAiInput(
    `Clean flat educational textbook diagram illustration on white background, clearly structured scientific schematic: ${params.prompt}`,
    360
  );
  const seed = crypto.randomInt(1000, 999999);

  // 1. Primary: Pollinations (keyless / free tier)
  if (env.AI_IMAGE_PROVIDER === "pollinations" || env.AI_IMAGE_PROVIDER !== "huggingface") {
    const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      safePrompt
    )}?width=1024&height=576&model=flux&seed=${seed}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetch(pollinationsUrl, { signal: controller.signal });
      if (res.ok) {
        const arr = await res.arrayBuffer();
        const buf = Buffer.from(arr);
        const mime = detectImageMime(buf);
        if (mime) {
          const cloudinaryUrl = await persistDiagramIfCloudinaryConfigured(
            buf,
            mime,
            params.organizationSlug,
            params.label
          );
          return {
            url: cloudinaryUrl || pollinationsUrl,
            provider: "pollinations",
            model: "flux",
            watermarked: true,
          };
        }
      }
    } catch {
      // Fall through to Hugging Face fallback if configured
    } finally {
      clearTimeout(timeout);
    }
  }

  // 2. Optional Fallback: Hugging Face ZeroGPU / free Inference API
  if (env.HF_TOKEN) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const hfRes = await fetch(
        "https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-schnell",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.HF_TOKEN}`,
            "Content-Type": "application/json",
          },
          signal: controller.signal,
          body: JSON.stringify({ inputs: safePrompt }),
        }
      );
      if (hfRes.ok) {
        const arr = await hfRes.arrayBuffer();
        const buf = Buffer.from(arr);
        const mime = detectImageMime(buf);
        if (mime) {
          const cloudinaryUrl = await persistDiagramIfCloudinaryConfigured(
            buf,
            mime,
            params.organizationSlug,
            params.label
          );
          if (cloudinaryUrl) {
            return {
              url: cloudinaryUrl,
              provider: "huggingface",
              model: "FLUX.1-schnell",
              watermarked: false,
            };
          }
        }
      }
    } catch {
      // Optional fallback failed silently
    } finally {
      clearTimeout(timeout);
    }
  }

  return null;
}
