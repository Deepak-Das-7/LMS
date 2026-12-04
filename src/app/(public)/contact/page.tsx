import { Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
        <p className="text-muted-foreground">
          Need help with enrollment, course materials, or account access? Reach
          out to our support team.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <Mail className="h-5 w-5 text-primary mb-2" />
            <CardTitle>Email Support</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {siteConfig.contactEmail}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Phone className="h-5 w-5 text-primary mb-2" />
            <CardTitle>Phone</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {siteConfig.contactPhone}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <MapPin className="h-5 w-5 text-primary mb-2" />
            <CardTitle>Office Hours</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Monday – Saturday, 9:00 AM – 6:00 PM
          </CardContent>
        </Card>
      </div>

      <ContactForm />
    </div>
  );
}
