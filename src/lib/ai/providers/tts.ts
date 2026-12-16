import { aiGateway, type GatewayTtsResult } from "@/lib/ai/gateway";
import type { AiInvocationContext } from "@/lib/ai/types";

export type SynthesizedSpeechResult = GatewayTtsResult;

/**
 * Experimental Free-Tier Speech Wrapper routing strictly through centralized AI gateway.
 */
export async function synthesizeFreeTierSpeech(params: {
  text: string;
  voice?: string;
  ctx?: AiInvocationContext;
}): Promise<SynthesizedSpeechResult> {
  try {
    return await aiGateway.synthesizeSpeech({
      ctx: params.ctx,
      text: params.text,
      voice: params.voice,
    });
  } catch {
    throw new Error(
      "Experimental TTS audio is currently unavailable upstream. You can use your browser's built-in Read Aloud toggle as backup."
    );
  }
}
