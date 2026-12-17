import type { Metadata } from "next";
import {
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/forms/contact-form";
import { LocalizedText } from "@/components/common/localized-text";
import { siteConfig } from "@/config/site";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import {
  formatSmsHref,
  formatTelHref,
  formatWhatsAppInquiryHref,
} from "@/lib/utils/contact-links";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact EduPulse LMS or your institution support desk for enrollment assistance, study resources, and account help.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact Support | EduPulse LMS",
    description:
      "Reach your organization's student and teacher support desk for course access and enrollment questions.",
  },
};

export default async function ContactPage() {
  let org: Awaited<ReturnType<typeof resolvePublicOrganization>> = null;
  try {
    await connectDB();
    org = await resolvePublicOrganization();
  } catch {
    org = null;
  }

  const email = org?.contactEmail || siteConfig.contactEmail;
  const phone = org?.phone || siteConfig.contactPhone;
  const locationOrHours = org?.address || "Monday – Saturday, 9:00 AM – 6:00 PM";
  const dialHref = formatTelHref(phone);
  const smsHref = formatSmsHref(
    phone,
    `Hi ${org?.name || siteConfig.shortName}, I need information about classes and enrollment.`
  );
  const waHref = formatWhatsAppInquiryHref(
    phone,
    `Hello ${org?.name || siteConfig.shortName} team, I have an inquiry regarding courses and enrollment.`
  );

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 md:px-6 md:py-14 lg:px-8 space-y-4 md:space-y-10">
      <div className="space-y-1 md:space-y-2">
        {org?.name ? (
          <Badge variant="outline" className="gap-1">
            <Building2 className="h-3 w-3 text-primary" />
            <LocalizedText id="contactSupportDesk" vars={{ org: org.name }} />
          </Badge>
        ) : null}
        <h1 className="text-xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
          <Mail className="h-5 w-5 md:hidden text-primary shrink-0" />
          <Mail className="hidden md:inline-block h-5 w-5 text-amber-500 shrink-0" aria-hidden="true" />
          <LocalizedText id="contactTitle" />
        </h1>
        <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
          <LocalizedText
            id="contactSubtitle"
            vars={{ target: org?.name ? org.name : "" }}
          />
        </p>
      </div>

      <div className="grid gap-2.5 md:gap-6 md:grid-cols-3">
        <Card>
          <div className="flex items-center gap-3 p-2.5 md:hidden">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold">Email Support</p>
              <a
                href={`mailto:${email}`}
                className="block truncate text-xs text-primary hover:underline"
              >
                {email}
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <CardHeader>
              <Mail className="h-5 w-5 text-primary mb-2" />
              <CardTitle>Email Support</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground break-all">
              <a href={`mailto:${email}`} className="text-primary hover:underline">
                {email}
              </a>
            </CardContent>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 p-2.5 md:hidden">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Phone className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold">Phone</p>
              {dialHref ? (
                <a
                  href={dialHref}
                  className="block truncate text-xs text-primary hover:underline"
                >
                  {phone}
                </a>
              ) : (
                <p className="truncate text-xs text-muted-foreground">{phone}</p>
              )}
            </div>
          </div>
          <div className="hidden md:block">
            <CardHeader>
              <Phone className="h-5 w-5 text-primary mb-2" />
              <CardTitle>Phone</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {dialHref ? (
                <a href={dialHref} className="text-primary hover:underline">
                  {phone}
                </a>
              ) : (
                phone
              )}
            </CardContent>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 p-2.5 md:hidden">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold">{org?.address ? "Campus Address" : "Office Hours"}</p>
              <p className="truncate text-xs text-muted-foreground">{locationOrHours}</p>
            </div>
          </div>
          <div className="hidden md:block">
            <CardHeader>
              <MapPin className="h-5 w-5 text-primary mb-2" />
              <CardTitle>{org?.address ? "Campus Address" : "Office Hours"}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {locationOrHours}
            </CardContent>
          </div>
        </Card>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-3 md:p-4">
        <span className="text-xs md:text-sm font-medium text-foreground mr-1">
          Instant Direct Support:
        </span>
        {dialHref ? (
          <Button variant="outline" size="sm" asChild className="min-h-[44px] md:min-h-9">
            <a href={dialHref}>
              <Phone className="h-4 w-4 text-primary" />
              Call Now
            </a>
          </Button>
        ) : null}
        <Button variant="outline" size="sm" asChild className="min-h-[44px] md:min-h-9 border-emerald-500/30 hover:bg-emerald-500/10">
          <a href={waHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            WhatsApp Chat
          </a>
        </Button>
        {smsHref ? (
          <Button variant="outline" size="sm" asChild className="min-h-[44px] md:min-h-9">
            <a href={smsHref}>
              <MessageSquare className="h-4 w-4 text-primary" />
              Send SMS
            </a>
          </Button>
        ) : null}
      </div>

      <ContactForm orgSlug={org?.slug} orgName={org?.name} />
    </div>
  );
}
