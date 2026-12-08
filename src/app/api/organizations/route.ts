import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
import {
  getActiveSessionUser,
  requireOrgAdmin,
} from "@/lib/auth/rbac";
import { createOrgSchema } from "@/lib/validations/organization";
import {
  ORG_PLANS,
  ORG_SLUG_COOKIE,
  ORG_STATUSES,
  ROLES,
} from "@/constants/roles";
import {
  createOrganizationWithAdmin,
  getOrganizationUsage,
} from "@/services/organization";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    await connectDB();
    const user = await getActiveSessionUser();
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug")?.trim().toLowerCase();

    if (user?.role === ROLES.SUPER_ADMIN) {
      const orgs = await Organization.find(slug ? { slug } : {})
        .sort({ createdAt: 1 })
        .lean();
      const enriched = await Promise.all(
        orgs.map(async (org) => ({
          ...org,
          _id: org._id.toString(),
          usage: await getOrganizationUsage(org._id.toString()),
        }))
      );
      return ok(enriched, "Organizations fetched successfully");
    }

    if (user) {
      const org = await Organization.findById(user.organizationId).lean();
      if (!org) return fail("Organization not found", 404);
      const usage = await getOrganizationUsage(org._id.toString());
      return ok(
        [{ ...org, _id: org._id.toString(), usage }],
        "Organization fetched successfully"
      );
    }

    // Public safe directory for org selection during login/register
    const filter: Record<string, unknown> = { status: ORG_STATUSES.ACTIVE };
    if (slug) filter.slug = slug;

    const orgs = await Organization.find(filter)
      .select("name slug logo primaryColor secondaryColor settings.allowSelfRegistration")
      .sort({ name: 1 })
      .lean();

    return ok(
      orgs.map((o) => ({
        _id: o._id.toString(),
        name: o.name,
        slug: o.slug,
        logo: o.logo,
        primaryColor: o.primaryColor,
        secondaryColor: o.secondaryColor,
        allowSelfRegistration: o.settings?.allowSelfRegistration ?? true,
      })),
      "Active organizations fetched"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await getActiveSessionUser();
    const isSuperAdmin = user?.role === ROLES.SUPER_ADMIN;

    // Self-serve organization onboarding or Super Admin provisioning
    if (!isSuperAdmin) {
      if (user) {
        await requireOrgAdmin();
        return fail("Only platform administrators or new accounts can create a new organization", 403);
      }
      const ip = getClientIp(request);
      const rl = checkRateLimit(`org-create:${ip}`, 5, 15 * 60 * 1000);
      if (!rl.allowed) {
        return fail("Too many organization creation attempts. Please try again later.", 429);
      }
    }

    const body = await request.json();
    const parsed = createOrgSchema.parse(body);

    const { org, admin } = await createOrganizationWithAdmin(
      {
        ...parsed,
        plan: isSuperAdmin ? parsed.plan : ORG_PLANS.FREE,
      },
      user?.id
    );

    const response = NextResponse.json(
      {
        success: true,
        message: "Organization workspace created successfully",
        data: {
          organization: {
            _id: org._id.toString(),
            name: org.name,
            slug: org.slug,
            plan: org.plan,
            status: org.status,
            primaryColor: org.primaryColor,
          },
          admin: {
            _id: admin._id.toString(),
            name: admin.name,
            email: admin.email,
            role: admin.role,
          },
        },
      },
      { status: 201 }
    );

    response.cookies.set(ORG_SLUG_COOKIE, org.slug, {
      path: "/",
      sameSite: "lax",
      httpOnly: false,
    });

    return response;
  } catch (error) {
    void created;
    return handleApiError(error);
  }
}
