import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHelpWidget } from "@/components/public/public-help-widget";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let orgName: string | null = null;
  let orgSlug: string | undefined;
  let orgPhone: string | undefined;
  let orgEmail: string | undefined;

  try {
    await connectDB();
    const org = await resolvePublicOrganization();
    if (org) {
      orgName = org.name;
      orgSlug = org.slug;
      orgPhone = org.phone;
      orgEmail = org.contactEmail;
    }
  } catch {
    orgName = null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">{children}</main>
      <PublicFooter
        orgSlug={orgSlug}
        contactEmail={orgEmail}
        contactPhone={orgPhone}
      />
      <PublicHelpWidget
        orgName={orgName}
        orgSlug={orgSlug}
        phone={orgPhone}
        email={orgEmail}
      />
    </div>
  );
}
