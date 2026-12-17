import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  ClipboardCheck,
  FileCheck2,
  Mail,
  Scale,
  ShieldAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing student enrollment, educator curriculum publishing, digital book access, assessment integrity, and AI usage on EduPulse LMS.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    url: "/terms",
    title: "Terms of Service | EduPulse LMS",
    description:
      "Acceptable academic use, educator responsibilities, digital resource licensing, and assessment rules.",
  },
};

const LAST_UPDATED = "December 16, 2026";

export default async function TermsOfServicePage() {
  let org: Awaited<ReturnType<typeof resolvePublicOrganization>> = null;
  try {
    await connectDB();
    org = await resolvePublicOrganization();
  } catch {
    org = null;
  }

  const orgDisplay = org?.name || siteConfig.name;
  const supportEmail = org?.contactEmail || siteConfig.contactEmail;

  const sections = [
    {
      icon: FileCheck2,
      title: "1. Acceptance & Workspace Accounts",
      items: [
        `By creating or signing into an account under ${orgDisplay} on ${siteConfig.name}, you agree to abide by these Terms of Service and your institution's academic conduct policies.`,
        "You are responsible for keeping your password confidential and maintaining accurate account information inside your assigned organization workspace.",
        "Organization administrators reserve the right to activate, suspend, or manage enrollments, staff roles, and workspace access in accordance with institutional rules.",
      ],
    },
    {
      icon: ClipboardCheck,
      title: "2. Academic Honesty & Assessment Integrity",
      items: [
        "Timed online tests enforce server-validated start/end windows, attempt caps, and randomized question ordering. Attempting to bypass timing checks, extract answers during active `IN_PROGRESS` sessions, or manipulate client requests is prohibited.",
        "AI Tutor Hint Mode intentionally withholds direct test answers while an assessment attempt is in progress to preserve exam fairness.",
      ],
    },
    {
      icon: BookOpen,
      title: "3. Digital Study Materials & Intellectual Property",
      items: [
        "All notes, e-books, question banks, and curated videos uploaded or generated within a workspace belong to the respective institution or licensed copyright holders.",
        "Resources marked Read-Only (`allowDownload: false`) may only be viewed inline through authorized portal streams and must not be scraped, redistributed, or shared outside enrolled classes.",
      ],
    },
    {
      icon: ShieldAlert,
      title: "4. Educator Oversight & AI-Assisted Content",
      items: [
        "Teachers and organization admins using AI Content Studio, Quiz Generator, or Lesson Planner are responsible for reviewing `aiGenerated=true` drafts for syllabus accuracy, factual correctness, and grade appropriateness before publishing live to students.",
        "Automated generation depends on configured free-tier/third-party API availability and daily organization quotas; no guarantee of uninterrupted third-party AI uptime is implied.",
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1 mx-auto w-full max-w-4xl px-3 py-6 md:px-6 md:py-12 lg:px-8 space-y-5 md:space-y-8">
        <div className="space-y-2">
          <Badge variant="outline" className="gap-1">
            <Scale className="h-3.5 w-3.5 text-primary" />
            Platform &amp; Workspace Terms
          </Badge>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            <FileCheck2 className="mr-2 inline-block h-5 w-5 align-[-0.12em] text-violet-500" aria-hidden="true" />
            Terms of Service
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Applicable to {orgDisplay} on {siteConfig.name} · Last updated {LAST_UPDATED}
          </p>
        </div>

        <div className="grid gap-3 md:gap-5">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base md:text-lg flex items-center gap-2">
                    <Icon className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-xs md:text-sm text-muted-foreground list-disc pl-5 leading-relaxed">
                    {section.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}

          <Card className="bg-muted/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <Mail className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
                5. Questions &amp; Support Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs md:text-sm text-muted-foreground space-y-2 leading-relaxed">
              <p>
                Questions regarding institutional terms, content permissions, or workspace billing
                plans can be directed to{" "}
                <a
                  href={`mailto:${supportEmail}`}
                  className="font-medium text-primary hover:underline"
                >
                  {supportEmail}
                </a>{" "}
                or submitted via{" "}
                <Link
                  href={org?.slug ? `/contact?org=${encodeURIComponent(org.slug)}` : "/contact"}
                  className="font-medium text-primary hover:underline"
                >
                  Contact Support
                </Link>
                .
              </p>
              <p>
                See also our{" "}
                <Link
                  href={org?.slug ? `/privacy?org=${encodeURIComponent(org.slug)}` : "/privacy"}
                  className="font-medium text-primary hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <PublicFooter
        orgSlug={org?.slug}
        contactEmail={supportEmail}
        contactPhone={org?.phone || siteConfig.contactPhone}
      />
    </div>
  );
}
