import type { MetadataRoute } from "next";
import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
import { BlogPost, BLOG_POST_STATUSES } from "@/models/BlogPost";
import { ORG_STATUSES } from "@/constants/roles";
import { getSiteBaseUrl } from "@/config/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteBaseUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/courses`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/updates`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/accessibility`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  try {
    await connectDB();
    const [orgs, posts] = await Promise.all([
      Organization.find({ status: ORG_STATUSES.ACTIVE })
        .select("_id slug updatedAt")
        .sort({ createdAt: 1 })
        .lean(),
      BlogPost.find({ status: BLOG_POST_STATUSES.PUBLISHED })
        .select("organizationId slug updatedAt publishedAt")
        .sort({ publishedAt: -1 })
        .limit(100)
        .lean(),
    ]);

    const orgSlugMap = new Map(orgs.map((o) => [o._id.toString(), o.slug]));

    const orgEntries: MetadataRoute.Sitemap = orgs
      .filter((o) => Boolean(o.slug))
      .map((org) => ({
        url: `${baseUrl}/org/${encodeURIComponent(org.slug)}`,
        lastModified: org.updatedAt ? new Date(org.updatedAt) : now,
        changeFrequency: "daily",
        priority: 0.8,
      }));

    const blogEntries: MetadataRoute.Sitemap = posts
      .map((post) => {
        const orgSlug = orgSlugMap.get(post.organizationId.toString());
        if (!orgSlug || !post.slug) return null;
        return {
          url: `${baseUrl}/blog/${encodeURIComponent(post.slug)}?org=${encodeURIComponent(orgSlug)}`,
          lastModified: post.updatedAt
            ? new Date(post.updatedAt)
            : post.publishedAt
              ? new Date(post.publishedAt)
              : now,
          changeFrequency: "weekly" as const,
          priority: 0.6,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

    return [...staticEntries, ...orgEntries, ...blogEntries];
  } catch {
    return staticEntries;
  }
}
