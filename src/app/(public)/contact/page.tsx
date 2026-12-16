import type { Metadata } from "next";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/config/site";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";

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

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 md:px-6 md:py-14 lg:px-8 space-y-4 md:space-y-10">
      <div className="space-y-1 md:space-y-2">
        {org?.name ? (
          <Badge variant="outline" className="gap-1">
            <Building2 className="h-3 w-3 text-primary" />
            {org.name} Support Desk
          </Badge>
        ) : null}
        <h1 className="text-xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
          <Mail className="h-5 w-5 md:hidden text-primary shrink-0" />
          Contact Us
        </h1>
        <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
          Need help with enrollment, course materials, or account access? Reach
          out directly to {org?.name ? `${org.name}'s` : "our"} support team.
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
              <p className="truncate text-xs text-muted-foreground">{email}</p>
            </div>
          </div>
          <div className="hidden md:block">
            <CardHeader>
              <Mail className="h-5 w-5 text-primary mb-2" />
              <CardTitle>Email Support</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground break-all">
              {email}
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
              <p className="truncate text-xs text-muted-foreground">{phone}</p>
            </div>
          </div>
          <div className="hidden md:block">
            <CardHeader>
              <Phone className="h-5 w-5 text-primary mb-2" />
              <CardTitle>Phone</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {phone}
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

      <ContactForm orgSlug={org?.slug} orgName={org?.name} />
    </div>
  );
}
