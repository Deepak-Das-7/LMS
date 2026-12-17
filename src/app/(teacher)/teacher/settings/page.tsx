import { Settings, ShieldCheck } from "lucide-react";
import { LocalizedText } from "@/components/common/localized-text";
import { ProfileSettingsPanel } from "@/components/common/profile-settings-panel";
import {
  OrganizationSettingsPanel,
  type OrganizationPanelData,
} from "@/components/teacher/organization-settings-panel";
import { OrgIntegrationsPanel } from "@/components/teacher/org-integrations-panel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";
import { Organization } from "@/models/Organization";
import { ROLES, STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { getOrganizationUsage } from "@/services/organization";
import { env } from "@/config/env";

export const metadata = {
  title: "Teacher & Organization Settings",
};

export default async function TeacherSettingsPage() {
  const sessionUser = await requirePageRole(STAFF_ROLES);
  await connectDB();

  const [dbUser, activeOrg] = await Promise.all([
    User.findById(sessionUser.id).select("-passwordHash").lean(),
    sessionUser.organizationId
      ? Organization.findById(sessionUser.organizationId).lean()
      : null,
  ]);

  if (!dbUser) {
    return null;
  }

  let orgData: OrganizationPanelData | null = null;
  if (activeOrg) {
    const usage = await getOrganizationUsage(activeOrg._id.toString());
    orgData = {
      _id: activeOrg._id.toString(),
      name: activeOrg.name,
      slug: activeOrg.slug,
      customDomain: activeOrg.customDomain,
      logo: activeOrg.logo,
      favicon: activeOrg.favicon,
      primaryColor: activeOrg.primaryColor,
      secondaryColor: activeOrg.secondaryColor,
      contactEmail: activeOrg.contactEmail,
      phone: activeOrg.phone,
      address: activeOrg.address,
      plan: activeOrg.plan,
      status: activeOrg.status,
      settings: {
        allowSelfRegistration: activeOrg.settings?.allowSelfRegistration ?? true,
        defaultEnrollmentStatus:
          activeOrg.settings?.defaultEnrollmentStatus === "SUSPENDED"
            ? "SUSPENDED"
            : "ACTIVE",
        maxStudents: activeOrg.settings?.maxStudents ?? 500,
        maxTeachers: activeOrg.settings?.maxTeachers ?? 25,
      },
      testimonials: (activeOrg.testimonials ?? []).map((t) => ({
        name: t.name,
        subtitle: t.subtitle,
        achievement: t.achievement || "",
        quote: t.quote,
        rating: t.rating ?? 5,
      })),
      trustMetrics: activeOrg.trustMetrics
        ? {
            ratingValue: activeOrg.trustMetrics.ratingValue,
            reviewCount: activeOrg.trustMetrics.reviewCount,
            ratingSource: activeOrg.trustMetrics.ratingSource,
            reviewUrl: activeOrg.trustMetrics.reviewUrl,
            accreditationText: activeOrg.trustMetrics.accreditationText,
            verifiedBadgeLabel: activeOrg.trustMetrics.verifiedBadgeLabel,
          }
        : undefined,
      usage,
    };
  }

  let allOrganizations: OrganizationPanelData[] = [];
  if (sessionUser.role === ROLES.SUPER_ADMIN) {
    const orgs = await Organization.find().sort({ createdAt: 1 }).lean();
    allOrganizations = await Promise.all(
      orgs.map(async (o) => ({
        _id: o._id.toString(),
        name: o.name,
        slug: o.slug,
        customDomain: o.customDomain,
        logo: o.logo,
        favicon: o.favicon,
        primaryColor: o.primaryColor,
        secondaryColor: o.secondaryColor,
        contactEmail: o.contactEmail,
        phone: o.phone,
        address: o.address,
        plan: o.plan,
        status: o.status,
        settings: {
          allowSelfRegistration: o.settings?.allowSelfRegistration ?? true,
          defaultEnrollmentStatus:
            o.settings?.defaultEnrollmentStatus === "SUSPENDED"
              ? "SUSPENDED"
              : "ACTIVE",
          maxStudents: o.settings?.maxStudents ?? 500,
          maxTeachers: o.settings?.maxTeachers ?? 25,
        },
        testimonials: (o.testimonials ?? []).map((t) => ({
          name: t.name,
          subtitle: t.subtitle,
          achievement: t.achievement || "",
          quote: t.quote,
          rating: t.rating ?? 5,
        })),
        trustMetrics: o.trustMetrics
          ? {
              ratingValue: o.trustMetrics.ratingValue,
              reviewCount: o.trustMetrics.reviewCount,
              ratingSource: o.trustMetrics.ratingSource,
              reviewUrl: o.trustMetrics.reviewUrl,
              accreditationText: o.trustMetrics.accreditationText,
              verifiedBadgeLabel: o.trustMetrics.verifiedBadgeLabel,
            }
          : undefined,
        usage: await getOrganizationUsage(o._id.toString()),
      }))
    );
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div>
        <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
          <Settings className="h-4 w-4 md:h-5 md:w-5 text-primary md:hidden" />
          <Settings className="hidden md:inline-block h-5 w-5 text-slate-500" aria-hidden="true" />
          <LocalizedText id="teacherSettingsHeading" />
        </h1>
        <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
          <LocalizedText id="teacherSettingsSubheading" />
        </p>
      </div>

      <ProfileSettingsPanel
        initialUser={{
          name: dbUser.name,
          email: dbUser.email,
          phone: dbUser.phone,
          avatar: dbUser.avatar,
          role: dbUser.role,
          status: dbUser.status,
          emailVerified: Boolean(dbUser.emailVerified),
        }}
      />

      {orgData ? (
        <>
          <OrganizationSettingsPanel
            organization={orgData}
            allOrganizations={allOrganizations}
            userRole={sessionUser.role}
            currentUserId={sessionUser.id}
          />
          <OrgIntegrationsPanel
            plan={orgData.plan}
            orgSlug={orgData.slug}
            canManage={
              sessionUser.role === ROLES.ADMIN ||
              sessionUser.role === ROLES.SUPER_ADMIN
            }
          />
        </>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            System &amp; Storage Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4 text-xs md:text-sm">
          <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-4">
            <p className="text-[11px] md:text-xs text-muted-foreground">Image Storage</p>
            <p className="font-semibold mt-0.5">Cloudinary</p>
          </div>
          <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-4">
            <p className="text-[11px] md:text-xs text-muted-foreground">PDF Storage</p>
            <p className="font-semibold mt-0.5">Filebase (S3)</p>
          </div>
          <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-4">
            <p className="text-[11px] md:text-xs text-muted-foreground">Max PDF Upload</p>
            <p className="font-semibold mt-0.5">
              {Math.round(env.MAX_PDF_SIZE_BYTES / (1024 * 1024))} MB
            </p>
          </div>
          <div className="rounded-xl md:rounded-2xl bg-muted/50 p-2.5 md:p-4">
            <p className="text-[11px] md:text-xs text-muted-foreground">Max Image Upload</p>
            <p className="font-semibold mt-0.5">
              {Math.round(env.MAX_IMAGE_SIZE_BYTES / (1024 * 1024))} MB
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
