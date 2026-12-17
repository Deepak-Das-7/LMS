import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  GraduationCap,
  MessageCircle,
  MessageSquare,
  Phone,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/public/json-ld";
import { PublicBreadcrumbs } from "@/components/public/public-breadcrumbs";
import { PublicCoursesCatalog } from "@/components/public/public-courses-catalog";
import { SocialShareBar } from "@/components/public/social-share-bar";
import { SyllabusUpdatesSection } from "@/components/public/syllabus-updates-section";
import { FaqSection } from "@/components/public/faq-section";
import { LocalizedText } from "@/components/common/localized-text";
import { getPublicFaqs } from "@/lib/public/faqs";
import { getSiteBaseUrl, siteConfig } from "@/config/site";
import { getActiveSessionUser } from "@/lib/auth/rbac";
import { connectDB } from "@/lib/db/connect";
import { fetchPublicOrgCatalog } from "@/lib/public/catalog";
import {
  buildCourseItemListJsonLd,
  buildEducationalOrganizationJsonLd,
} from "@/lib/public/json-ld-builders";
import {
  fetchPublicSyllabusUpdates,
  type PublicSyllabusUpdateItem,
} from "@/lib/public/updates";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import {
  formatSmsHref,
  formatTelHref,
  formatWhatsAppInquiryHref,
} from "@/lib/utils/contact-links";
import type { PublicClassItem } from "@/types/public-catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Courses & Classes",
  description:
    "Browse active classes, subjects, published study chapters, notes, video lectures, books, and online test series across organizations.",
  alternates: {
    canonical: "/courses",
    types: {
      "application/rss+xml": [
        { url: "/api/updates/rss", title: "Courses & Syllabus Updates RSS" },
      ],
    },
  },
  openGraph: {
    type: "website",
    url: "/courses",
    title: "Courses & Classes | EduPulse LMS",
    description:
      "Explore organized curriculum catalogs by class and subject with digital notes, videos, and assessments.",
  },
};

export default async function CoursesPage(props: {
  searchParams?: Promise<{ course?: string; org?: string }>;
}) {
  const searchParams = (await props.searchParams) ?? {};
  const initialPreviewCourseId =
    typeof searchParams.course === "string" ? searchParams.course : undefined;

  let classesData: PublicClassItem[] = [];
  let recentUpdates: PublicSyllabusUpdateItem[] = [];
  let orgName = "";
  let orgSlug = "";
  let orgLogo: string | undefined;
  let orgEmail: string | undefined;
  let orgPhone: string | undefined;
  let orgAddress: string | undefined;
  let allowSelfRegistration = true;
  const sessionUser = await getActiveSessionUser().catch(() => null);

  try {
    await connectDB();
    const org = await resolvePublicOrganization({
      orgSlug: typeof searchParams.org === "string" ? searchParams.org : undefined,
    });
    if (org) {
      orgName = org.name;
      orgSlug = org.slug;
      orgLogo = org.logo;
      orgEmail = org.contactEmail;
      orgPhone = org.phone;
      orgAddress = org.address;
      allowSelfRegistration = org.settings.allowSelfRegistration;
      const [catalog, updates] = await Promise.all([
        fetchPublicOrgCatalog(org.id),
        fetchPublicSyllabusUpdates(org.id, 6),
      ]);
      classesData = catalog.classesData;
      recentUpdates = updates;
    }
  } catch {
    classesData = [];
  }

  const baseUrl = getSiteBaseUrl();
  const catalogShareUrl = `${baseUrl}/courses${
    orgSlug ? `?org=${encodeURIComponent(orgSlug)}` : ""
  }`;
  const catalogShareTitle = orgName
    ? `${orgName} — Courses & Curriculum Catalog | EduPulse LMS`
    : "Courses & Curriculum Catalog | EduPulse LMS";

  const orgJsonLd = buildEducationalOrganizationJsonLd({
    baseUrl,
    orgName: orgName || null,
    orgSlug: orgSlug || null,
    logo: orgLogo,
    contactEmail: orgEmail || siteConfig.contactEmail,
    phone: orgPhone || siteConfig.contactPhone,
    address: orgAddress,
  });
  const courseListJsonLd = buildCourseItemListJsonLd({
    baseUrl,
    orgName: orgName || null,
    orgSlug: orgSlug || null,
    courses: classesData,
  });

  const phone = orgPhone || siteConfig.contactPhone;
  const dialHref = formatTelHref(phone);
  const smsHref = formatSmsHref(
    phone,
    `Hi ${orgName || siteConfig.shortName}, I have a question about course enrollment.`
  );
  const waHref = formatWhatsAppInquiryHref(
    phone,
    `Hello ${orgName || siteConfig.shortName}, I am browsing your Courses catalog and want batch details.`
  );

  return (
    <div className="mx-auto max-w-7xl xl:max-w-[1400px] px-3 py-5 md:px-6 md:py-12 lg:px-8 space-y-4 md:space-y-8">
      <JsonLd data={orgJsonLd} />
      {classesData.length > 0 ? <JsonLd data={courseListJsonLd} /> : null}

      <div className="space-y-2 md:space-y-3">
        <PublicBreadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Courses" }]}
          currentPath="/courses"
          baseUrl={baseUrl}
        />

        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 space-y-1">
            {orgName ? (
              <Badge variant="outline" className="gap-1">
                <Building2 className="h-3 w-3 text-primary" />
                {orgName}
              </Badge>
            ) : null}
            <h1 className="text-xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
              <GraduationCap className="h-5 w-5 md:hidden text-primary shrink-0" />
              <GraduationCap className="hidden md:inline-block h-5 w-5 text-emerald-500 shrink-0" aria-hidden="true" />
              <span className="truncate">
                <LocalizedText id="coursesPageTitle" />
              </span>
            </h1>
            <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
              <LocalizedText id="coursesPageSub" />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <SocialShareBar
              url={catalogShareUrl}
              title={catalogShareTitle}
              variant="full"
              label="Share Catalog"
              showCopy
            />
            {allowSelfRegistration && !sessionUser ? (
              <Button asChild className="shrink-0">
                <Link href={orgSlug ? `/register?org=${encodeURIComponent(orgSlug)}` : "/register"}>
                  <UserPlus className="h-4 w-4 md:hidden" />
                  <span className="md:hidden">
                    <LocalizedText id="coursesRegisterShort" />
                  </span>
                  <span className="hidden md:inline">
                    <LocalizedText id="coursesRegisterStudent" />
                  </span>
                </Link>
              </Button>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card/80 px-3 py-2 text-xs">
          <span className="font-medium text-muted-foreground mr-1">
            Need admissions guidance?
          </span>
          {dialHref ? (
            <a
              href={dialHref}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border px-2.5 font-medium text-foreground hover:bg-secondary"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              Call Counseling
            </a>
          ) : null}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Inquiry
          </a>
          {smsHref ? (
            <a
              href={smsHref}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border px-2.5 font-medium text-foreground hover:bg-secondary"
            >
              <MessageSquare className="h-3.5 w-3.5 text-primary" />
              SMS Support
            </a>
          ) : null}
        </div>
      </div>

      <PublicCoursesCatalog
        classesData={classesData}
        orgSlug={orgSlug}
        allowSelfRegistration={allowSelfRegistration}
        isSignedIn={Boolean(sessionUser)}
        baseUrl={baseUrl}
        sharePathPrefix="/courses"
        initialPreviewCourseId={initialPreviewCourseId}
      />

      {recentUpdates.length > 0 ? (
        <SyllabusUpdatesSection
          updates={recentUpdates}
          orgName={orgName || null}
          orgSlug={orgSlug || null}
          compact
          className="border-t border-border pt-6 md:pt-10 mt-2"
        />
      ) : null}

      <FaqSection
        items={getPublicFaqs(orgName || null)}
        contained={false}
        className="border-t border-border pt-6 md:pt-12 mt-4"
      />
    </div>
  );
}
