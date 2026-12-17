import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Database,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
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
  title: "Privacy Policy",
  description:
    "How EduPulse LMS protects multi-tenant student and educator accounts, academic records, cloud storage, and AI processing privacy.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    url: "/privacy",
    title: "Privacy Policy | EduPulse LMS",
    description:
      "Multi-tenant data isolation, academic record confidentiality, cloud storage, and AI privacy safeguards.",
  },
};

const LAST_UPDATED = "December 16, 2026";

export default async function PrivacyPolicyPage() {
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
      icon: Database,
      title: "1. Information We Collect",
      items: [
        "Account & Organization Details: Name, email address, encrypted password hash (`bcryptjs`), organization membership (`organizationId`), role (`STUDENT`, `TEACHER`, `ADMIN`), phone number, and optional enrollment number or profile photo.",
        "Academic & Learning Records: Class enrollments, completed notes and video lectures, bookmarks, study flashcards (`SM-2`), collaborative note annotations, and timed test attempts/scores.",
        "Support & Operational Logs: Messages submitted through the contact form and anonymized AI gateway usage/quota counters (tokens and request outcomes, never raw secrets).",
      ],
    },
    {
      icon: Building2,
      title: "2. Multi-Tenant Organization Isolation",
      items: [
        `Each school, coaching institute, or academy operates inside a strictly isolated tenant workspace scoped by \`organizationId\`${org?.name ? ` (currently viewing notice for ${org.name})` : ""}.`,
        "Students, teachers, classes, study notes, uploaded PDFs/images, test attempts, and notifications are segregated per organization and verified server-side on every request.",
        "Organization administrators govern self-registration settings, staff rosters, and enrollment status within their workspace.",
      ],
    },
    {
      icon: Sparkles,
      title: "3. Third-Party Media Storage & AI Processing",
      items: [
        "Media & Document Storage: Profile images, thumbnails, and diagrams are stored under organization-namespaced paths in Cloudinary, while PDF study notes and e-books are streamed securely from private S3-compatible Filebase storage only to authorized enrolled users.",
        "AI Tutor & Curriculum Tools: When teachers use AI Content Studio or students use AI Tutor / Study Planner, only relevant academic syllabus context and questions are transmitted through the centralized AI gateway (Gemini, Groq, OpenRouter, Pollinations, Edge TTS, YouTube). Student PII (emails, phone numbers, personal identifiers, and credentials) is excluded from external AI prompts.",
        "AI-generated drafts are tagged `aiGenerated=true` and remain unpublished drafts until reviewed by authorized educators.",
      ],
    },
    {
      icon: Lock,
      title: "4. Security, Cookies & Data Retention",
      items: [
        "Authentication relies on Auth.js v5 encrypted session cookies plus essential workspace preference cookies (`lms_org_slug`)—no third-party advertising trackers are loaded.",
        "Passwords are never stored or returned in plaintext, and API keys/credentials are strictly server-only.",
        "Account records, enrollments, and assessment histories remain active for the duration of your institutional participation unless updated or deactivated by your organization administrator.",
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1 mx-auto w-full max-w-4xl px-3 py-6 md:px-6 md:py-12 lg:px-8 space-y-5 md:space-y-8">
        <div className="space-y-2">
          <Badge variant="outline" className="gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            Privacy &amp; Data Protection
          </Badge>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            <Lock className="mr-2 inline-block h-5 w-5 align-[-0.12em] text-emerald-500" aria-hidden="true" />
            Privacy Policy
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Effective for {orgDisplay} on {siteConfig.name} · Last updated {LAST_UPDATED}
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
                5. Privacy Inquiries &amp; Access Requests
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs md:text-sm text-muted-foreground space-y-2 leading-relaxed">
              <p>
                To request profile corrections, account deactivation, or organization data
                assistance, contact your workspace administrator at{" "}
                <a
                  href={`mailto:${supportEmail}`}
                  className="font-medium text-primary hover:underline"
                >
                  {supportEmail}
                </a>{" "}
                or use the{" "}
                <Link
                  href={org?.slug ? `/contact?org=${encodeURIComponent(org.slug)}` : "/contact"}
                  className="font-medium text-primary hover:underline"
                >
                  Support Contact Page
                </Link>
                .
              </p>
              <p>
                Also review our{" "}
                <Link
                  href={org?.slug ? `/terms?org=${encodeURIComponent(org.slug)}` : "/terms"}
                  className="font-medium text-primary hover:underline"
                >
                  Terms of Service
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
