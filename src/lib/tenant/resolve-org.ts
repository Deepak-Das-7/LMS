import { cookies, headers } from "next/headers";
import { connectDB } from "@/lib/db/connect";
import { Organization, type IOrganization } from "@/models/Organization";
import {
  ORG_SLUG_COOKIE,
  ORG_SLUG_HEADER,
  ORG_STATUSES,
  type EnrollmentStatus,
  type OrgPlan,
  type OrgStatus,
} from "@/constants/roles";

export interface OrganizationTestimonialSummary {
  name: string;
  subtitle: string;
  achievement?: string;
  quote: string;
  rating: number;
}

export interface OrganizationTrustMetricsSummary {
  ratingValue?: number;
  reviewCount?: number;
  ratingSource?: string;
  reviewUrl?: string;
  accreditationText?: string;
  verifiedBadgeLabel?: string;
}

export interface OrganizationSummary {
  id: string;
  name: string;
  slug: string;
  customDomain?: string;
  logo?: string;
  favicon?: string;
  primaryColor: string;
  secondaryColor: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
  plan: OrgPlan;
  status: OrgStatus;
  settings: {
    allowSelfRegistration: boolean;
    defaultEnrollmentStatus: EnrollmentStatus;
    maxStudents: number;
    maxTeachers: number;
  };
  testimonials: OrganizationTestimonialSummary[];
  trustMetrics?: OrganizationTrustMetricsSummary;
}

export function toOrgSummary(org: IOrganization | Record<string, unknown>): OrganizationSummary {
  const doc = org as IOrganization;
  const testimonials: OrganizationTestimonialSummary[] = Array.isArray(doc.testimonials)
    ? doc.testimonials
        .filter((t) => t && typeof t.name === "string" && typeof t.quote === "string")
        .map((t) => ({
          name: t.name,
          subtitle: t.subtitle || "",
          achievement: t.achievement || undefined,
          quote: t.quote,
          rating: typeof t.rating === "number" ? Math.min(5, Math.max(1, t.rating)) : 5,
        }))
    : [];

  return {
    id: doc._id.toString(),
    name: doc.name,
    slug: doc.slug,
    customDomain: doc.customDomain,
    logo: doc.logo,
    favicon: doc.favicon,
    primaryColor: doc.primaryColor || "#2563eb",
    secondaryColor: doc.secondaryColor || "#1e40af",
    contactEmail: doc.contactEmail,
    phone: doc.phone,
    address: doc.address,
    plan: doc.plan,
    status: doc.status,
    settings: {
      allowSelfRegistration: doc.settings?.allowSelfRegistration ?? true,
      defaultEnrollmentStatus: doc.settings?.defaultEnrollmentStatus ?? "ACTIVE",
      maxStudents: doc.settings?.maxStudents ?? 500,
      maxTeachers: doc.settings?.maxTeachers ?? 25,
    },
    testimonials,
    trustMetrics: doc.trustMetrics
      ? {
          ratingValue: doc.trustMetrics.ratingValue,
          reviewCount: doc.trustMetrics.reviewCount,
          ratingSource: doc.trustMetrics.ratingSource,
          reviewUrl: doc.trustMetrics.reviewUrl,
          accreditationText: doc.trustMetrics.accreditationText,
          verifiedBadgeLabel: doc.trustMetrics.verifiedBadgeLabel,
        }
      : undefined,
  };
}

function parseCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    const k = part.slice(0, eq).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(eq + 1).trim()).toLowerCase() || null;
    }
  }
  return null;
}

/**
 * Extracts requested organization slug from explicit overrides, request headers/query/cookies,
 * or Next.js Server Component headers()/cookies().
 */
export async function readRequestedOrgSlug(options?: {
  orgSlug?: string | null;
  request?: Request;
}): Promise<{ slug: string | null; host: string | null; isExplicit: boolean }> {
  if (options?.orgSlug && options.orgSlug.trim()) {
    return { slug: options.orgSlug.trim().toLowerCase(), host: null, isExplicit: true };
  }

  if (options?.request) {
    const url = new URL(options.request.url);
    const querySlug = url.searchParams.get("org")?.trim().toLowerCase() || url.searchParams.get("orgSlug")?.trim().toLowerCase();
    if (querySlug) {
      return { slug: querySlug, host: null, isExplicit: true };
    }

    const headerSlug = options.request.headers.get(ORG_SLUG_HEADER)?.trim().toLowerCase();
    if (headerSlug) {
      return { slug: headerSlug, host: null, isExplicit: true };
    }

    const cookieSlug = parseCookieValue(options.request.headers.get("cookie"), ORG_SLUG_COOKIE);
    const hostHeader = options.request.headers.get("host")?.split(":")[0]?.toLowerCase() || null;
    return { slug: cookieSlug, host: hostHeader, isExplicit: Boolean(cookieSlug) };
  }

  try {
    const hdrs = await headers();
    const headerSlug = hdrs.get(ORG_SLUG_HEADER)?.trim().toLowerCase();
    const hostHeader = hdrs.get("host")?.split(":")[0]?.toLowerCase() || null;
    if (headerSlug) {
      return { slug: headerSlug, host: hostHeader, isExplicit: true };
    }
    const cookieStore = await cookies();
    const cookieSlug = cookieStore.get(ORG_SLUG_COOKIE)?.value?.trim().toLowerCase() || null;
    return { slug: cookieSlug, host: hostHeader, isExplicit: Boolean(cookieSlug) };
  } catch {
    return { slug: null, host: null, isExplicit: false };
  }
}

/**
 * Resolves the active Organization for public pages, login/registration, and unauthenticated browsing.
 * If an explicit orgSlug was requested and does not exist / is not ACTIVE, returns null instead of falling back.
 */
export async function resolvePublicOrganization(options?: {
  orgSlug?: string | null;
  request?: Request;
  fallbackToFirstActive?: boolean;
}): Promise<OrganizationSummary | null> {
  await connectDB();
  const { slug, host, isExplicit } = await readRequestedOrgSlug(options);

  if (slug) {
    const org = await Organization.findOne({
      slug,
      status: ORG_STATUSES.ACTIVE,
    }).lean();
    if (org) return toOrgSummary(org);
    if (isExplicit && options?.orgSlug) {
      return null;
    }
  }

  if (host && host !== "localhost" && !host.endsWith(".onrender.com")) {
    const domainOrg = await Organization.findOne({
      customDomain: host,
      status: ORG_STATUSES.ACTIVE,
    }).lean();
    if (domainOrg) return toOrgSummary(domainOrg);
  }

  if (options?.fallbackToFirstActive === false) {
    return null;
  }

  const fallback = await Organization.findOne({ status: ORG_STATUSES.ACTIVE })
    .sort({ createdAt: 1 })
    .lean();
  return fallback ? toOrgSummary(fallback) : null;
}
