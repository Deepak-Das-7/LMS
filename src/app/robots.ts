import type { MetadataRoute } from "next";
import { getSiteBaseUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteBaseUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/courses",
          "/blog",
          "/updates",
          "/about",
          "/contact",
          "/privacy",
          "/terms",
          "/accessibility",
          "/org/",
        ],
        disallow: [
          "/teacher/",
          "/student/",
          "/guardian/",
          "/api/",
          "/login",
          "/register",
          "/forgot-password",
          "/reset-password",
          "/verify-email",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
