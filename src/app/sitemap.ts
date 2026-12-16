import type { MetadataRoute } from "next";
import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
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
  ];

  try {
    await connectDB();
    const orgs = await Organization.find({ status: ORG_STATUSES.ACTIVE })
      .select("slug updatedAt")
      .sort({ createdAt: 1 })
      .lean();

    const orgEntries: MetadataRoute.Sitemap = orgs
      .filter((o) => Boolean(o.slug))
      .map((org) => ({
        url: `${baseUrl}/org/${encodeURIComponent(org.slug)}`,
        lastModified: org.updatedAt ? new Date(org.updatedAt) : now,
        changeFrequency: "daily",
        priority: 0.8,
      }));

    return [...staticEntries, ...orgEntries];
  } catch {
    // Gracefully return static public entries if MongoDB is unavailable during build or startup
    return staticEntries;
  }
}
