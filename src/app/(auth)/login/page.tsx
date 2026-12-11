import { redirect } from "next/navigation";
import { LoginForm } from "@/components/forms/login-form";
import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { getActiveSessionUser, getDashboardPathForRole } from "@/lib/auth/rbac";
import { ORG_STATUSES } from "@/constants/roles";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Login",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; org?: string }>;
}) {
  const activeUser = await getActiveSessionUser();
  if (activeUser) {
    redirect(getDashboardPathForRole(activeUser.role));
  }

  const { callbackUrl, org: orgParam } = await searchParams;
  let organizations: Array<{ _id: string; name: string; slug: string }> = [];
  let initialOrgSlug = "";

  try {
    await connectDB();
    const [orgDocs, resolved] = await Promise.all([
      Organization.find({ status: ORG_STATUSES.ACTIVE })
        .sort({ name: 1 })
        .select("name slug")
        .lean(),
      resolvePublicOrganization({
        orgSlug: orgParam,
        fallbackToFirstActive: false,
      }),
    ]);

    organizations = orgDocs.map((o) => ({
      _id: o._id.toString(),
      name: o.name,
      slug: o.slug,
    }));
    initialOrgSlug = orgParam?.trim().toLowerCase() || resolved?.slug || "";
  } catch {
    organizations = [];
  }

  return (
    <LoginForm
      callbackUrl={callbackUrl || ""}
      organizations={organizations}
      initialOrgSlug={initialOrgSlug}
    />
  );
}
