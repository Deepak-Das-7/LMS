import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/forms/register-form";
import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
import { ClassModel } from "@/models/Class";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { getActiveSessionUser, getDashboardPathForRole } from "@/lib/auth/rbac";
import { ENTITY_STATUS, ORG_STATUSES } from "@/constants/roles";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Student Registration & Organization Onboarding",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ classId?: string; org?: string; mode?: string }>;
}) {
  const activeUser = await getActiveSessionUser();
  if (activeUser) {
    redirect(getDashboardPathForRole(activeUser.role));
  }

  const { classId, org: orgParam, mode } = await searchParams;
  let organizations: Array<{
    _id: string;
    name: string;
    slug: string;
    allowSelfRegistration: boolean;
  }> = [];
  let initialClasses: Array<{ _id: string; name: string }> = [];
  let initialOrgSlug = "";

  try {
    await connectDB();
    const [orgDocs, activeOrg] = await Promise.all([
      Organization.find({ status: ORG_STATUSES.ACTIVE })
        .sort({ name: 1 })
        .select("name slug settings.allowSelfRegistration")
        .lean(),
      resolvePublicOrganization({ orgSlug: orgParam }),
    ]);

    organizations = orgDocs.map((o) => ({
      _id: o._id.toString(),
      name: o.name,
      slug: o.slug,
      allowSelfRegistration: o.settings?.allowSelfRegistration ?? true,
    }));

    const selectedOrgId = activeOrg?.id || organizations[0]?._id;
    initialOrgSlug = activeOrg?.slug || organizations[0]?.slug || "";

    if (selectedOrgId) {
      const classDocs = await ClassModel.find({
        organizationId: selectedOrgId,
        status: ENTITY_STATUS.ACTIVE,
      })
        .sort({ order: 1, name: 1 })
        .select("name")
        .lean();
      initialClasses = classDocs.map((d) => ({
        _id: d._id.toString(),
        name: d.name,
      }));
    }
  } catch {
    organizations = [];
    initialClasses = [];
  }

  return (
    <RegisterForm
      organizations={organizations}
      initialOrgSlug={initialOrgSlug}
      initialClasses={initialClasses}
      initialClassId={classId || ""}
      initialTab={mode === "create-org" ? "org" : "student"}
    />
  );
}
