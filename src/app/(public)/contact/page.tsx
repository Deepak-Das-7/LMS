import { Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-3 py-5 md:px-6 md:py-14 lg:px-8 space-y-4 md:space-y-10">
      <div className="space-y-1 md:space-y-2">
        <h1 className="text-xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
          <Mail className="h-5 w-5 md:hidden text-primary shrink-0" />
          Contact Us
        </h1>
        <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
          Need help with enrollment, course materials, or account access? Reach
          out to our support team.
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
              <p className="truncate text-xs text-muted-foreground">{siteConfig.contactEmail}</p>
            </div>
          </div>
          <div className="hidden md:block">
            <CardHeader>
              <Mail className="h-5 w-5 text-primary mb-2" />
              <CardTitle>Email Support</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {siteConfig.contactEmail}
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
              <p className="truncate text-xs text-muted-foreground">{siteConfig.contactPhone}</p>
            </div>
          </div>
          <div className="hidden md:block">
            <CardHeader>
              <Phone className="h-5 w-5 text-primary mb-2" />
              <CardTitle>Phone</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {siteConfig.contactPhone}
            </CardContent>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 p-2.5 md:hidden">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold">Office Hours</p>
              <p className="truncate text-xs text-muted-foreground">Mon – Sat, 9 AM – 6 PM</p>
            </div>
          </div>
          <div className="hidden md:block">
            <CardHeader>
              <MapPin className="h-5 w-5 text-primary mb-2" />
              <CardTitle>Office Hours</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Monday – Saturday, 9:00 AM – 6:00 PM
            </CardContent>
          </div>
        </Card>
      </div>

      <ContactForm />
    </div>
  );
}
