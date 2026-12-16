import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { env } from "@/config/env";
import { clampAiInput } from "@/lib/ai/guardrails";

export interface SynthesizedSpeechResult {
  buffer: Buffer;
  mimeType: string;
  provider: "edge_tts" | "heygen";
  experimental: boolean;
}

const DEFAULT_EDGE_VOICE = "en-US-AriaNeural";

function sanitizeForSpeech(text: string): string {
  return clampAiInput(
    text
      .replace(/[#*_`~>\[\]]/g, " ")
      .replace(/https?:\/\/\S+/g, " ")
      .replace(/\s+/g, " "),
    1400
  );
}

/**
 * Experimental Free-Tier Speech Adapter:
 * Primary: Microsoft Edge TTS (free, zero API key required).
 * Optional fallback: HeyGen Voice Turbo free tier if HEYGEN_API_KEY is present.
 */
export async function synthesizeFreeTierSpeech(params: {
  text: string;
  voice?: string;
}): Promise<SynthesizedSpeechResult> {
  const cleanText = sanitizeForSpeech(params.text);
  if (cleanText.length < 2) {
    throw new Error("Text too short for speech synthesis");
  }

  const voice = params.voice?.trim() || DEFAULT_EDGE_VOICE;

  // Primary: Edge TTS
  if (env.AI_TTS_PROVIDER === "edge_tts" || !env.HEYGEN_API_KEY) {
    const tts = new MsEdgeTTS({
      connectionTimeoutMs: 10000,
      synthesisTimeoutMs: 18000,
    });
    try {
      await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(cleanText);

      const buffer = await new Promise<Buffer>((resolve, reject) => {
        const chunks: Buffer[] = [];
        const timer = setTimeout(() => {
          reject(new Error("Edge TTS stream timed out"));
        }, 18000);

        audioStream.on("data", (chunk: Buffer | Uint8Array) => {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        });
        audioStream.on("end", () => {
          clearTimeout(timer);
          resolve(Buffer.concat(chunks));
        });
        audioStream.on("error", (err) => {
          clearTimeout(timer);
          reject(err);
        });
      });

      if (buffer.byteLength > 0) {
        return {
          buffer,
          mimeType: "audio/mpeg",
          provider: "edge_tts",
          experimental: true,
        };
      }
    } catch {
      // Fall through to optional HeyGen Voice Turbo if configured
    } finally {
      try {
        tts.close();
      } catch {
        // Already closed
      }
    }
  }

  // Optional Free-Tier HeyGen Voice fallback if HEYGEN_API_KEY is provided
  if (env.HEYGEN_API_KEY) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch("https://api.heygen.com/v1/audio/text_to_speech", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Api-Key": env.HEYGEN_API_KEY,
        },
        signal: controller.signal,
        body: JSON.stringify({
          text: cleanText,
          speed: 1.0,
        }),
      });

      if (res.ok) {
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("audio/")) {
          const arr = await res.arrayBuffer();
          return {
            buffer: Buffer.from(arr),
            mimeType: contentType,
            provider: "heygen",
            experimental: true,
          };
        }
        const json = (await res.json()) as { data?: { audio_url?: string } };
        if (json.data?.audio_url) {
          const audioRes = await fetch(json.data.audio_url);
          if (audioRes.ok) {
            const arr = await audioRes.arrayBuffer();
            return {
              buffer: Buffer.from(arr),
              mimeType: "audio/mpeg",
              provider: "heygen",
              experimental: true,
            };
          }
        }
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  throw new Error(
    "Experimental Edge TTS audio is currently unavailable upstream. You can use your browser's built-in Read Aloud toggle as backup."
  );
}
