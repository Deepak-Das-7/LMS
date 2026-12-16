import crypto from "node:crypto";
import { env } from "@/config/env";
import { AICache } from "@/models/AICache";
import { connectDB } from "@/lib/db/connect";
import { aiGateway, type GatewayVideoItem } from "@/lib/ai/gateway";
import type { AiInvocationContext } from "@/lib/ai/types";

export type YouTubeSearchVideoResult = GatewayVideoItem;

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Searches real YouTube videos strictly through the centralized AI gateway (with quota limits,
 * multi-key rotation, and 7-day MongoDB AICache) plus keyless oEmbed fallback.
 */
export async function searchEducationalYouTubeVideos(params: {
  queries: string[];
  maxResults?: number;
  ctx?: AiInvocationContext;
}): Promise<{
  quotaAvailable: boolean;
  videos: YouTubeSearchVideoResult[];
  suggestedQueries: string[];
}> {
  const cleanQueries = params.queries.map((q) => q.trim()).filter(Boolean).slice(0, 4);
  const maxResults = Math.min(4, Math.max(2, params.maxResults ?? 3));

  if (cleanQueries.length === 0) {
    return {
      quotaAvailable: false,
      videos: [],
      suggestedQueries: [],
    };
  }

  await connectDB();

  const seenIds = new Set<string>();
  const collected: YouTubeSearchVideoResult[] = [];
  let usedOfficialApi = false;

  for (const query of cleanQueries) {
    if (collected.length >= maxResults) break;

    const cacheKey = crypto
      .createHash("sha256")
      .update(`yt:search:v2:${query.toLowerCase()}`)
      .digest("hex");

    const cached = await AICache.findOne({
      cacheKey,
      expiresAt: { $gt: new Date() },
    }).lean();

    if (cached && Array.isArray(cached.payload)) {
      for (const item of cached.payload as YouTubeSearchVideoResult[]) {
        if (
          YOUTUBE_ID_REGEX.test(item.youtubeVideoId) &&
          !seenIds.has(item.youtubeVideoId)
        ) {
          seenIds.add(item.youtubeVideoId);
          collected.push(item);
        }
      }
      continue;
    }

    let queryVideos: YouTubeSearchVideoResult[] = [];

    if (env.YOUTUBE_API_KEYS.length > 0) {
      try {
        const officialRes = await aiGateway.searchYouTube({
          ctx: params.ctx,
          query,
          maxResults: 3,
          forceKeylessOembed: false,
        });
        queryVideos = officialRes.videos;
        if (officialRes.usedOfficialApi) usedOfficialApi = true;
      } catch {
        // Fall through seamlessly to gateway-governed keyless oEmbed search
      }
    }

    if (queryVideos.length === 0) {
      try {
        const keylessRes = await aiGateway.searchYouTube({
          ctx: params.ctx,
          query,
          maxResults,
          forceKeylessOembed: true,
        });
        queryVideos = keylessRes.videos;
      } catch {
        queryVideos = [];
      }
    }

    for (const v of queryVideos) {
      if (!seenIds.has(v.youtubeVideoId)) {
        seenIds.add(v.youtubeVideoId);
        collected.push(v);
      }
    }

    if (queryVideos.length > 0) {
      await AICache.findOneAndUpdate(
        { cacheKey },
        {
          cacheKey,
          task: "youtube-search",
          provider: usedOfficialApi ? "youtube-v3" : "youtube-oembed",
          model: usedOfficialApi ? "data-v3" : "oembed-v1",
          payload: queryVideos,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
        { upsert: true }
      ).catch(() => {});
    }
  }

  return {
    quotaAvailable: collected.length > 0 || usedOfficialApi,
    videos: collected.slice(0, maxResults),
    suggestedQueries: cleanQueries,
  };
}
