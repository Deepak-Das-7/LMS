import crypto from "node:crypto";
import { env } from "@/config/env";
import { AICache } from "@/models/AICache";
import { connectDB } from "@/lib/db/connect";

export interface YouTubeSearchVideoResult {
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnail: string;
  duration?: string;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Searches real YouTube videos using YouTube Data API v3 with persistent 7-day Mongo caching.
 * Gracefully disables video attachment and returns suggested queries when key/quota is unavailable.
 */
export async function searchEducationalYouTubeVideos(params: {
  queries: string[];
  maxResults?: number;
}): Promise<{
  quotaAvailable: boolean;
  videos: YouTubeSearchVideoResult[];
  suggestedQueries: string[];
}> {
  const cleanQueries = params.queries.map((q) => q.trim()).filter(Boolean).slice(0, 4);
  const maxResults = Math.min(4, Math.max(2, params.maxResults ?? 3));

  if (!env.YOUTUBE_API_KEY || cleanQueries.length === 0) {
    return {
      quotaAvailable: false,
      videos: [],
      suggestedQueries: cleanQueries,
    };
  }

  await connectDB();

  const seenIds = new Set<string>();
  const collected: YouTubeSearchVideoResult[] = [];

  for (const query of cleanQueries) {
    if (collected.length >= maxResults) break;

    const cacheKey = crypto
      .createHash("sha256")
      .update(`yt:search:v1:${query.toLowerCase()}`)
      .digest("hex");

    const cached = await AICache.findOne({
      cacheKey,
      expiresAt: { $gt: new Date() },
    }).lean();

    if (cached && Array.isArray(cached.payload)) {
      for (const item of cached.payload as YouTubeSearchVideoResult[]) {
        if (YOUTUBE_ID_REGEX.test(item.youtubeVideoId) && !seenIds.has(item.youtubeVideoId)) {
          seenIds.add(item.youtubeVideoId);
          collected.push(item);
        }
      }
      continue;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const url = new URL("https://www.googleapis.com/youtube/v3/search");
      url.searchParams.set("part", "snippet");
      url.searchParams.set("type", "video");
      url.searchParams.set("videoEmbeddable", "true");
      url.searchParams.set("safeSearch", "strict");
      url.searchParams.set("maxResults", "3");
      url.searchParams.set("q", query);
      url.searchParams.set("key", env.YOUTUBE_API_KEY);

      const res = await fetch(url.toString(), { signal: controller.signal });
      if (!res.ok) {
        // Quota exhausted or key invalid -> stop querying YouTube cleanly
        return {
          quotaAvailable: false,
          videos: collected,
          suggestedQueries: cleanQueries,
        };
      }

      const json = (await res.json()) as {
        items?: Array<{
          id?: { videoId?: string };
          snippet?: {
            title?: string;
            description?: string;
            thumbnails?: { high?: { url?: string }; medium?: { url?: string } };
          };
        }>;
      };

      const parsedItems: YouTubeSearchVideoResult[] = [];
      for (const entry of json.items || []) {
        const videoId = entry.id?.videoId?.trim() || "";
        if (!YOUTUBE_ID_REGEX.test(videoId)) continue;
        const vidObj: YouTubeSearchVideoResult = {
          title: (entry.snippet?.title || query).slice(0, 180),
          description: (entry.snippet?.description || "").slice(0, 500),
          youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
          youtubeVideoId: videoId,
          thumbnail:
            entry.snippet?.thumbnails?.high?.url ||
            entry.snippet?.thumbnails?.medium?.url ||
            `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        };
        parsedItems.push(vidObj);
        if (!seenIds.has(videoId)) {
          seenIds.add(videoId);
          collected.push(vidObj);
        }
      }

      if (parsedItems.length > 0) {
        await AICache.findOneAndUpdate(
          { cacheKey },
          {
            cacheKey,
            task: "youtube-search",
            provider: "youtube",
            model: "data-v3",
            payload: parsedItems,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
          { upsert: true }
        );
      }
    } catch {
      return {
        quotaAvailable: false,
        videos: collected,
        suggestedQueries: cleanQueries,
      };
    } finally {
      clearTimeout(timeout);
    }
  }

  return {
    quotaAvailable: true,
    videos: collected.slice(0, maxResults),
    suggestedQueries: cleanQueries,
  };
}
