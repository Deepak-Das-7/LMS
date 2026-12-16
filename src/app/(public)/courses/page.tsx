import type { Metadata } from "next";
import Link from "next/link";
import { Building2, GraduationCap, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PublicBreadcrumbs } from "@/components/public/public-breadcrumbs";
import { PublicCoursesCatalog } from "@/components/public/public-courses-catalog";
import { SocialShareBar } from "@/components/public/social-share-bar";
import { FaqSection, getPublicFaqs } from "@/components/public/faq-section";
import { getSiteBaseUrl } from "@/config/site";
import { getActiveSessionUser } from "@/lib/auth/rbac";
import { connectDB } from "@/lib/db/connect";
import { fetchPublicOrgCatalog } from "@/lib/public/catalog";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import type { PublicClassItem } from "@/types/public-catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Courses & Classes",
  description:
    "Browse active classes, subjects, published study chapters, notes, video lectures, books, and online test series across organizations.",
  alternates: { canonical: "/courses" },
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
  let orgName = "";
  let orgSlug = "";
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
      allowSelfRegistration = org.settings.allowSelfRegistration;
      const catalog = await fetchPublicOrgCatalog(org.id);
      classesData = catalog.classesData;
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

  return (
    <div className="mx-auto max-w-7xl xl:max-w-[1400px] px-3 py-5 md:px-6 md:py-12 lg:px-8 space-y-4 md:space-y-8">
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
              <span className="truncate">Courses &amp; Curriculum Catalog</span>
            </h1>
            <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
              Explore all active academic classes, syllabus subjects, chapters, and free sample chapter previews before enrolling.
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
                  <span className="md:hidden">Register</span>
                  <span className="hidden md:inline">Register as Student</span>
                </Link>
              </Button>
            ) : null}
          </div>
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

      <FaqSection
        items={getPublicFaqs(orgName || null)}
        contained={false}
        className="border-t border-border pt-6 md:pt-12 mt-4"
      />
    </div>
  );
}
