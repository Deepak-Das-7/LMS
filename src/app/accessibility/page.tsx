import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  CheckCircle2,
  Eye,
  Keyboard,
  Mail,
  MonitorSmartphone,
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
  title: "Accessibility Statement",
  description:
    "EduPulse LMS accessibility commitment aligned with WCAG 2.2 AA standards across public pages, study notes, video playlists, and online assessments.",
  alternates: { canonical: "/accessibility" },
  openGraph: {
    type: "website",
    url: "/accessibility",
    title: "Accessibility Statement | EduPulse LMS",
    description:
      "WCAG 2.2 AA usability standards, keyboard navigation, high-contrast themes, and assistive support channels.",
  },
};

export default async function AccessibilityStatementPage() {
  let org: Awaited<ReturnType<typeof resolvePublicOrganization>> = null;
  try {
    await connectDB();
    org = await resolvePublicOrganization();
  } catch {
    org = null;
  }

  const orgDisplay = org?.name || siteConfig.name;
  const supportEmail = org?.contactEmail || siteConfig.contactEmail;

  const pillars = [
    {
      icon: Keyboard,
      title: "Keyboard & Focus Support",
      items: [
        "All primary navigation links, FAQ accordions, preview drawers, dialogs, and quick jump (⌘K / Ctrl+K) menus operate cleanly via keyboard Tab, Enter, Space, and Escape keys.",
        "Visible focus rings (`focus-visible:ring-2`) highlight interactive controls across cards, forms, and action bars.",
      ],
    },
    {
      icon: Eye,
      title: "Color Contrast & Themes",
      items: [
        "Full Light and Dark theme modes (`next-themes`) maintain readable contrast across reading notes (`.lms-note-prose`), exam question palettes, and status badges.",
        "Interactive HTML notes include quick font-size adjustments (`SM / MD / LG`) and distraction-free Focus View.",
      ],
    },
    {
      icon: MonitorSmartphone,
      title: "Mobile Touch & Screen Readers",
      items: [
        "Mobile layouts prioritize `44px+` touch targets on action buttons, social sharing links, and navigation controls without horizontal overflow down to `360px` viewports.",
        "Semantic landmarks (`<nav>`, `<main>`, `aria-label`, `aria-current=\"page\"`, `aria-expanded`) support screen-reader navigation.",
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1 mx-auto w-full max-w-4xl px-3 py-6 md:px-6 md:py-12 lg:px-8 space-y-5 md:space-y-8">
        <div className="space-y-2 border-b border-border pb-4 md:pb-6">
          <Badge variant="outline" className="gap-1.5">
            <Accessibility className="h-3.5 w-3.5 text-primary" />
            WCAG 2.2 AA Target · {orgDisplay}
          </Badge>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
            <MonitorSmartphone className="mr-2 inline-block h-5 w-5 align-[-0.12em] text-cyan-500" aria-hidden="true" />
            Accessibility Statement
          </h1>
          <p className="text-xs md:text-base text-muted-foreground leading-relaxed">
            {siteConfig.name} and {orgDisplay} are committed to providing an inclusive learning environment so every student, parent, and educator can study, review notes, and complete assessments comfortably.
          </p>
        </div>

        <div className="grid gap-3 md:gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title}>
                <CardHeader className="pb-2">
                  <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-sm md:text-base">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs md:text-sm text-muted-foreground">
                  {pillar.items.map((item) => (
                    <p key={item} className="leading-relaxed">
                      {item}
                    </p>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Known Third-Party Limitations &amp; Feedback
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs md:text-sm text-muted-foreground leading-relaxed">
            <p>
              While all core platform screens are built against WCAG 2.2 Level AA principles, embedded YouTube video lectures and certain teacher-uploaded PDFs depend on external player controls or source document formatting. Where available, teachers provide structured HTML study notes alongside PDFs.
            </p>
            <div className="rounded-xl border border-border bg-muted/30 p-3 md:p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>
                  Report an accessibility issue:{" "}
                  <a
                    href={`mailto:${supportEmail}`}
                    className="text-primary hover:underline break-all"
                  >
                    {supportEmail}
                  </a>
                </span>
              </div>
              <Link
                href={org?.slug ? `/contact?org=${encodeURIComponent(org.slug)}` : "/contact"}
                className="text-primary font-semibold hover:underline shrink-0"
              >
                Open Contact Form →
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
      <PublicFooter
        orgSlug={org?.slug}
        contactEmail={supportEmail}
        contactPhone={org?.phone || siteConfig.contactPhone}
      />
    </div>
  );
}
