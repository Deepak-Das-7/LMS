import type { MetadataRoute } from "next";
import { getSiteBaseUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteBaseUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/courses", "/about", "/contact", "/privacy", "/terms", "/org/"],
        disallow: ["/teacher/", "/student/", "/api/", "/login", "/register"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
