import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Rss } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { PublicBreadcrumbs } from "@/components/public/public-breadcrumbs";
import { SyllabusUpdatesSection } from "@/components/public/syllabus-updates-section";
import { getSiteBaseUrl } from "@/config/site";
import { connectDB } from "@/lib/db/connect";
import {
  fetchPublicSyllabusUpdates,
  type PublicSyllabusUpdateItem,
} from "@/lib/public/updates";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Syllabus Updates & Changelog",
  description:
    "Track newly published chapters, study notes, video lectures, books, and online tests across active classes.",
  alternates: {
    canonical: "/updates",
    types: {
      "application/rss+xml": [
        { url: "/api/updates/rss", title: "Syllabus Updates RSS Feed" },
      ],
    },
  },
  openGraph: {
    type: "website",
    url: "/updates",
    title: "Syllabus Updates & Changelog | EduPulse LMS",
    description: "Real-time curriculum additions and published learning releases.",
  },
};

export default async function PublicUpdatesPage(props: {
  searchParams?: Promise<{ org?: string }>;
}) {
  const searchParams = (await props.searchParams) ?? {};
  const baseUrl = getSiteBaseUrl();

  let updates: PublicSyllabusUpdateItem[] = [];
  let orgName: string | null = null;
  let orgSlug: string | null = null;

  try {
    await connectDB();
    const org = await resolvePublicOrganization({
      orgSlug: typeof searchParams.org === "string" ? searchParams.org : undefined,
    });
    if (org) {
      orgName = org.name;
      orgSlug = org.slug;
      updates = await fetchPublicSyllabusUpdates(org.id, 30);
    }
  } catch {
    updates = [];
  }

  return (
    <div className="mx-auto max-w-6xl px-3 py-5 md:px-6 md:py-12 lg:px-8 space-y-5 md:space-y-8">
      <div className="space-y-2">
        <PublicBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Syllabus Updates" },
          ]}
          currentPath="/updates"
          baseUrl={baseUrl}
        />
        {orgName ? (
          <Badge variant="outline" className="gap-1">
            <Building2 className="h-3 w-3 text-primary" />
            {orgName}
          </Badge>
        ) : null}
      </div>

      {updates.length === 0 ? (
        <EmptyState
          icon={Rss}
          title="No published syllabus updates yet"
          description="As teachers publish new chapters, study notes, video lectures, and tests, updates will appear here."
          action={
            <Button asChild>
              <Link href="/courses">Explore Courses</Link>
            </Button>
          }
        />
      ) : (
        <SyllabusUpdatesSection
          updates={updates}
          orgName={orgName}
          orgSlug={orgSlug}
          headingAs="h1"
          showViewAll={false}
        />
      )}
    </div>
  );
}
