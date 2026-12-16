import { getSiteBaseUrl, siteConfig } from "@/config/site";
import { connectDB } from "@/lib/db/connect";
import { fetchPublicSyllabusUpdates } from "@/lib/public/updates";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(request: Request) {
  const baseUrl = getSiteBaseUrl().replace(/\/+$/, "");

  try {
    await connectDB();
    const org = await resolvePublicOrganization({ request });
    const updates = org ? await fetchPublicSyllabusUpdates(org.id, 20) : [];
    const feedTitle = org
      ? `${org.name} — Syllabus Updates (${siteConfig.name})`
      : `${siteConfig.name} — Syllabus Updates`;
    const feedLink = org
      ? `${baseUrl}/org/${encodeURIComponent(org.slug)}`
      : `${baseUrl}/courses`;

    const itemsXml = updates
      .map((item) => {
        const link = item.classId
          ? `${baseUrl}/courses?${org ? `org=${encodeURIComponent(org.slug)}&` : ""}course=${encodeURIComponent(item.classId)}`
          : feedLink;
        return `
    <item>
      <guid isPermaLink="false">${escapeXml(item.id)}</guid>
      <title>${escapeXml(item.title)}</title>
      <description>${escapeXml(item.subtitle)}</description>
      <link>${escapeXml(link)}</link>
      <pubDate>${new Date(item.updatedAt).toUTCString()}</pubDate>
    </item>`;
      })
      .join("");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(feedTitle)}</title>
    <link>${escapeXml(feedLink)}</link>
    <description>${escapeXml("Published chapters, study notes, video lectures, books, and online tests.")}</description>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${itemsXml}
  </channel>
</rss>`;

    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch {
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(siteConfig.name)}</title></channel></rss>`,
      {
        status: 200,
        headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
      }
    );
  }
}
