import crypto from "node:crypto";
import { env } from "@/config/env";
import { connectDB } from "@/lib/db/connect";
import { AICache } from "@/models/AICache";
import { clampAiInput } from "@/lib/ai/guardrails";

export interface WebResearchSource {
  title: string;
  url: string;
  snippet: string;
  provider: "wikipedia" | "duckduckgo" | "gemini-grounding" | "openlibrary";
}

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchWikipediaSources(
  query: string
): Promise<WebResearchSource[]> {
  const results: WebResearchSource[] = [];
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const searchUrl = new URL("https://en.wikipedia.org/w/api.php");
    searchUrl.searchParams.set("action", "query");
    searchUrl.searchParams.set("list", "search");
    searchUrl.searchParams.set("srsearch", query);
    searchUrl.searchParams.set("srlimit", "3");
    searchUrl.searchParams.set("format", "json");
    searchUrl.searchParams.set("utf8", "1");

    const res = await fetch(searchUrl.toString(), {
      signal: controller.signal,
      headers: { "User-Agent": "EduPulseLMS/1.0 (Educational Research)" },
    });
    if (!res.ok) return results;

    const json = (await res.json()) as {
      query?: {
        search?: Array<{ pageid?: number; title?: string; snippet?: string }>;
      };
    };

    const hits = json.query?.search || [];
    for (const hit of hits.slice(0, 3)) {
      if (!hit.title) continue;
      // Fetch full plain summary for top 2 hits cleanly
      let extractText = stripHtmlTags(hit.snippet || "");
      let pageUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(
        hit.title.replace(/\s+/g, "_")
      )}`;

      try {
        const sumRes = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
            hit.title.replace(/\s+/g, "_")
          )}`,
          {
            signal: controller.signal,
            headers: { "User-Agent": "EduPulseLMS/1.0 (Educational Research)" },
          }
        );
        if (sumRes.ok) {
          const sumJson = (await sumRes.json()) as {
            extract?: string;
            content_urls?: { desktop?: { page?: string } };
          };
          if (sumJson.extract) extractText = sumJson.extract.slice(0, 1200);
          if (sumJson.content_urls?.desktop?.page) {
            pageUrl = sumJson.content_urls.desktop.page;
          }
        }
      } catch {
        // Keep search snippet if REST summary fails
      }

      if (extractText) {
        results.push({
          title: `Wikipedia: ${hit.title}`,
          url: pageUrl,
          snippet: extractText.slice(0, 1000),
          provider: "wikipedia",
        });
      }
    }
  } catch {
    // Non-fatal internet timeout
  } finally {
    clearTimeout(timeout);
  }

  return results;
}

async function fetchDuckDuckGoSources(
  query: string
): Promise<WebResearchSource[]> {
  const results: WebResearchSource[] = [];
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);

  try {
    const url = new URL("https://api.duckduckgo.com/");
    url.searchParams.set("q", query);
    url.searchParams.set("format", "json");
    url.searchParams.set("no_html", "1");
    url.searchParams.set("skip_disambig", "1");

    const res = await fetch(url.toString(), {
      signal: controller.signal,
      headers: { "User-Agent": "EduPulseLMS/1.0 (Educational Research)" },
    });
    if (!res.ok) return results;

    const json = (await res.json()) as {
      Heading?: string;
      AbstractText?: string;
      AbstractURL?: string;
      RelatedTopics?: Array<{ Text?: string; FirstURL?: string }>;
    };

    if (json.AbstractText && json.AbstractURL) {
      results.push({
        title: json.Heading || "DuckDuckGo Encyclopedia Reference",
        url: json.AbstractURL,
        snippet: json.AbstractText.slice(0, 900),
        provider: "duckduckgo",
      });
    }

    for (const rel of (json.RelatedTopics || []).slice(0, 2)) {
      if (rel.Text && rel.FirstURL) {
        results.push({
          title: rel.Text.slice(0, 90),
          url: rel.FirstURL,
          snippet: rel.Text.slice(0, 500),
          provider: "duckduckgo",
        });
      }
    }
  } catch {
    // Non-fatal
  } finally {
    clearTimeout(timeout);
  }

  return results;
}

async function fetchGeminiGroundedBoardResearch(
  query: string
): Promise<WebResearchSource[]> {
  if (!env.GEMINI_API_KEY) return [];
  const models = [
    env.GEMINI_MODEL,
    "gemini-3.5-flash-lite",
    "gemini-flash-lite-latest",
    "gemini-3.5-flash",
  ].filter(Boolean);

  for (const model of models) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 14000);

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            tools: [{ google_search: {} }],
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Search authoritative Indian school curriculum sources (NCERT, CBSE, JCERT, Diksha, State Board syllabi) and summarize key curriculum facts, chapter outline, definitions, and formulas for:\n${query}`,
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.2, maxOutputTokens: 1600 },
          }),
        }
      );

      if (!res.ok) {
        if (res.status === 404 || res.status === 400) continue;
        return [];
      }
      const json = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string; thought?: boolean }> };
          groundingMetadata?: {
            groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
          };
        }>;
      };

      const cand = json.candidates?.[0];
      const summary = (cand?.content?.parts || [])
        .filter((p) => !p.thought && typeof p.text === "string")
        .map((p) => p.text || "")
        .join("")
        .trim();
      const chunks = cand?.groundingMetadata?.groundingChunks || [];
      const out: WebResearchSource[] = [];

      if (summary) {
        const firstWeb = chunks.find((c) => c.web?.uri)?.web;
        out.push({
          title: firstWeb?.title || "Grounded Web Curriculum Research",
          url: firstWeb?.uri || "https://ncert.nic.in/",
          snippet: summary.slice(0, 1400),
          provider: "gemini-grounding",
        });
      }

      for (const chunk of chunks.slice(0, 4)) {
        if (chunk.web?.uri && chunk.web.title && out.every((o) => o.url !== chunk.web?.uri)) {
          out.push({
            title: chunk.web.title.slice(0, 120),
            url: chunk.web.uri,
            snippet: summary.slice(0, 400),
            provider: "gemini-grounding",
          });
        }
      }

      if (out.length > 0) return out;
    } catch {
      return [];
    } finally {
      clearTimeout(timeout);
    }
  }
  return [];
}

async function fetchOpenLibraryReferences(
  query: string
): Promise<WebResearchSource[]> {
  const results: WebResearchSource[] = [];
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const url = new URL("https://openlibrary.org/search.json");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", "3");
    url.searchParams.set("fields", "key,title,author_name,first_publish_year,subject");

    const res = await fetch(url.toString(), {
      signal: controller.signal,
      headers: { "User-Agent": "EduPulseLMS/1.0 (Educational Research)" },
    });
    if (!res.ok) return results;

    const json = (await res.json()) as {
      docs?: Array<{
        key?: string;
        title?: string;
        author_name?: string[];
        first_publish_year?: number;
        subject?: string[];
      }>;
    };

    for (const doc of (json.docs || []).slice(0, 2)) {
      if (!doc.key || !doc.title) continue;
      const authors = doc.author_name?.slice(0, 2).join(", ") || "Open Library Reference";
      const subjects = doc.subject?.slice(0, 4).join(", ") || "";
      results.push({
        title: `Book Ref: ${doc.title}`,
        url: `https://openlibrary.org${doc.key}`,
        snippet: `By ${authors}${doc.first_publish_year ? ` (${doc.first_publish_year})` : ""}${
          subjects ? `. Topics: ${subjects}` : ""
        }`,
        provider: "openlibrary",
      });
    }
  } catch {
    // Non-fatal
  } finally {
    clearTimeout(timeout);
  }

  return results;
}

/**
 * Gathers free-tier internet curriculum sources across Wikimedia, DuckDuckGo,
 * Open Library, and optional Gemini Google Search Grounding (cached 7 days in MongoDB).
 */
export async function researchCurriculumFromWeb(params: {
  board: string;
  className: string;
  subjectName: string;
  topic: string;
  language?: string;
  allowAiGrounding?: boolean;
}): Promise<{
  sources: WebResearchSource[];
  combinedContext: string;
}> {
  const safeTopic = clampAiInput(params.topic, 160);
  const fullQuery = `${params.board} ${params.className} ${params.subjectName} ${safeTopic} ${params.language || ""}`.trim();
  const wikiQuery = `${safeTopic} ${params.subjectName}`.trim();

  await connectDB();

  const cacheKey = crypto
    .createHash("sha256")
    .update(`web:research:v2:${fullQuery.toLowerCase()}`)
    .digest("hex");

  const hit = await AICache.findOne({
    cacheKey,
    expiresAt: { $gt: new Date() },
  }).lean();

  if (hit && Array.isArray(hit.payload)) {
    const sources = hit.payload as WebResearchSource[];
    const combinedContext = sources
      .map((s, idx) => `[Source ${idx + 1}: ${s.title} (${s.url})]\n${s.snippet}`)
      .join("\n\n");
    return { sources, combinedContext };
  }

  // Query strictly zero-quota public internet APIs first so free LLM quotas are preserved for actual generation.
  const [wikiWeb, ddgWeb, bookWeb] = await Promise.all([
    fetchWikipediaSources(wikiQuery),
    fetchDuckDuckGoSources(wikiQuery),
    fetchOpenLibraryReferences(`${params.subjectName} ${safeTopic}`),
  ]);

  let geminiWeb: WebResearchSource[] = [];
  if (params.allowAiGrounding && wikiWeb.length + ddgWeb.length === 0) {
    geminiWeb = await fetchGeminiGroundedBoardResearch(fullQuery);
  }

  const seenUrls = new Set<string>();
  const combined: WebResearchSource[] = [];
  for (const item of [...wikiWeb, ...ddgWeb, ...bookWeb, ...geminiWeb]) {
    if (!item.url || seenUrls.has(item.url)) continue;
    seenUrls.add(item.url);
    combined.push(item);
    if (combined.length >= 6) break;
  }

  if (combined.length > 0) {
    await AICache.findOneAndUpdate(
      { cacheKey },
      {
        cacheKey,
        task: "web-research",
        provider: "internet",
        model: "free-search",
        payload: combined,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
      { upsert: true }
    ).catch(() => {});
  }

  const combinedContext = combined
    .map((s, idx) => `[Source ${idx + 1}: ${s.title} (${s.url})]\n${s.snippet}`)
    .join("\n\n");

  return { sources: combined, combinedContext };
}
