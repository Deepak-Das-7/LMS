import { saveUploadedFile } from "@/lib/storage";
import { clampAiInput } from "@/lib/ai/guardrails";
import { aiGateway } from "@/lib/ai/gateway";
import type { AiInvocationContext } from "@/lib/ai/types";

export interface GeneratedDiagramAsset {
  url: string;
  provider: "pollinations" | "huggingface";
  model: string;
  watermarked: boolean;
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
 * Generates an educational diagram strictly through the centralized AI gateway.
 */
export async function generateEducationalDiagram(params: {
  prompt: string;
  label: string;
  organizationSlug: string;
  ctx?: AiInvocationContext;
}): Promise<GeneratedDiagramAsset | null> {
  const safePrompt = clampAiInput(
    `Clean flat educational textbook diagram illustration on white background, clearly structured scientific schematic: ${params.prompt}`,
    360
  );

  try {
    const generated = await aiGateway.generateImage({
      ctx: params.ctx,
      prompt: safePrompt,
    });

    const cloudinaryUrl = await persistDiagramIfCloudinaryConfigured(
      generated.buffer,
      generated.mimeType,
      params.organizationSlug,
      params.label
    );

    const finalUrl = cloudinaryUrl || generated.url;
    if (!finalUrl) return null;

    return {
      url: finalUrl,
      provider: generated.provider,
      model: generated.model,
      watermarked: generated.watermarked,
    };
  } catch {
    return null;
  }
}
