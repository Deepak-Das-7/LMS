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

async function verifyVideoViaOembed(videoId: string): Promise<{
  title: string;
  authorName: string;
  thumbnailUrl: string;
} | null> {
  if (!YOUTUBE_ID_REGEX.test(videoId)) return null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      `https://www.youtube.com/watch?v=${videoId}`
    )}&format=json`;
    const res = await fetch(oembedUrl, { signal: controller.signal });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      title?: string;
      author_name?: string;
      thumbnail_url?: string;
    };
    if (!json.title) return null;
    return {
      title: json.title.slice(0, 180),
      authorName: (json.author_name || "YouTube Educator").slice(0, 80),
      thumbnailUrl:
        json.thumbnail_url || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Keyless YouTube search fallback using public search HTML + official YouTube oEmbed verification
 * so real, embeddable educational lectures attach automatically even without YOUTUBE_API_KEY.
 */
async function searchYouTubeKeylessWithOembed(
  query: string,
  maxItems = 3
): Promise<YouTubeSearchVideoResult[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
      query
    )}`;
    const res = await fetch(searchUrl, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    if (!res.ok) return [];

    const html = await res.text();
    const idMatches = html.match(/"videoId":"([a-zA-Z0-9_-]{11})"/g) || [];
    const candidateIds: string[] = [];
    const seen = new Set<string>();
    for (const m of idMatches) {
      const id = m.slice(11, 22);
      if (YOUTUBE_ID_REGEX.test(id) && !seen.has(id)) {
        seen.add(id);
        candidateIds.push(id);
        if (candidateIds.length >= maxItems + 3) break;
      }
    }

    const verified: YouTubeSearchVideoResult[] = [];
    for (const vid of candidateIds) {
      if (verified.length >= maxItems) break;
      const meta = await verifyVideoViaOembed(vid);
      if (!meta) continue;
      verified.push({
        title: meta.title,
        description: `Video lesson by ${meta.authorName} matching "${query}".`,
        youtubeUrl: `https://www.youtube.com/watch?v=${vid}`,
        youtubeVideoId: vid,
        thumbnail: meta.thumbnailUrl,
      });
    }
    return verified;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Searches real YouTube videos using YouTube Data API v3 when YOUTUBE_API_KEY is available,
 * and falls back seamlessly to keyless YouTube public search + official oEmbed verification.
 * Results are cached for 7 days in MongoDB AICache.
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

    // 1) Official YouTube Data API v3 when configured cleanly
    if (env.YOUTUBE_API_KEY) {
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
        if (res.ok) {
          usedOfficialApi = true;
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

          for (const entry of json.items || []) {
            const videoId = entry.id?.videoId?.trim() || "";
            if (!YOUTUBE_ID_REGEX.test(videoId)) continue;
            queryVideos.push({
              title: (entry.snippet?.title || query).slice(0, 180),
              description: (entry.snippet?.description || "").slice(0, 500),
              youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
              youtubeVideoId: videoId,
              thumbnail:
                entry.snippet?.thumbnails?.high?.url ||
                entry.snippet?.thumbnails?.medium?.url ||
                `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
            });
          }
        }
      } catch {
        // Fall through to keyless oEmbed discovery below
      } finally {
        clearTimeout(timeout);
      }
    }

    // 2) Keyless YouTube search + official oEmbed check when API key missing or exhausted
    if (queryVideos.length === 0) {
      queryVideos = await searchYouTubeKeylessWithOembed(query, maxResults);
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
