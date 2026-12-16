import { siteConfig } from "@/config/site";
import type { PublicClassItem } from "@/types/public-catalog";

export interface EducationalOrgJsonLdParams {
  baseUrl: string;
  orgName?: string | null;
  orgSlug?: string | null;
  logo?: string | null;
  contactEmail?: string | null;
  phone?: string | null;
  address?: string | null;
  trustMetrics?: {
    ratingValue?: number;
    reviewCount?: number;
  };
}

export function buildEducationalOrganizationJsonLd(
  params: EducationalOrgJsonLdParams
): Record<string, unknown> {
  const cleanBase = params.baseUrl.replace(/\/+$/, "");
  const name = params.orgName?.trim() || siteConfig.name;
  const portalPath = params.orgSlug
    ? `/org/${encodeURIComponent(params.orgSlug)}`
    : "/";
  const url = `${cleanBase}${portalPath === "/" ? "" : portalPath}`;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name,
    url: url || cleanBase,
    description: siteConfig.description,
  };

  if (params.logo?.trim()) {
    schema.logo = params.logo.trim();
  }
  if (params.contactEmail?.trim()) {
    schema.email = params.contactEmail.trim();
  }
  if (params.phone?.trim()) {
    schema.telephone = params.phone.trim();
  }
  if (params.address?.trim()) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: params.address.trim(),
    };
  }

  // Only emit AggregateRating when real verified trust metrics exist
  if (
    params.trustMetrics?.ratingValue &&
    params.trustMetrics.reviewCount &&
    params.trustMetrics.reviewCount > 0
  ) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: params.trustMetrics.ratingValue,
      reviewCount: params.trustMetrics.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return schema;
}

export function buildCourseItemListJsonLd(params: {
  baseUrl: string;
  orgName?: string | null;
  orgSlug?: string | null;
  catalogPath?: string;
  courses: Array<
    Pick<PublicClassItem, "_id" | "name" | "description"> & {
      subjects?: Array<{ name: string }>;
    }
  >;
}): Record<string, unknown> {
  const cleanBase = params.baseUrl.replace(/\/+$/, "");
  const path = params.catalogPath || "/courses";
  const providerName = params.orgName?.trim() || siteConfig.name;
  const providerUrl = params.orgSlug
    ? `${cleanBase}/org/${encodeURIComponent(params.orgSlug)}`
    : cleanBase;

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${providerName} Courses & Classes`,
    itemListElement: params.courses.slice(0, 20).map((course, idx) => {
      const qs = new URLSearchParams();
      if (params.orgSlug && path === "/courses") {
        qs.set("org", params.orgSlug);
      }
      qs.set("course", course._id);
      const courseUrl = `${cleanBase}${path}?${qs.toString()}`;

      const subjectNames = (course.subjects || [])
        .map((s) => s.name)
        .filter(Boolean)
        .slice(0, 8);

      return {
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Course",
          name: course.name,
          description:
            course.description?.trim() ||
            `Structured study notes, video lectures, and online tests for ${course.name}.`,
          url: courseUrl,
          provider: {
            "@type": "EducationalOrganization",
            name: providerName,
            url: providerUrl,
          },
          ...(subjectNames.length > 0
            ? {
                about: subjectNames.map((subName) => ({
                  "@type": "Thing",
                  name: subName,
                })),
              }
            : {}),
        },
      };
    }),
  };
}
