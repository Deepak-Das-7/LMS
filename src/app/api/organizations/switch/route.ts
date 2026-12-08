import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Organization } from "@/models/Organization";
import { getActiveSessionUser } from "@/lib/auth/rbac";
import { switchOrgSchema } from "@/lib/validations/organization";
import { ORG_SLUG_COOKIE, ORG_STATUSES, ROLES } from "@/constants/roles";
import { fail, handleApiError } from "@/lib/utils/api-response";
import { isValidObjectId } from "@/lib/utils/sanitize";

export async function POST(request: Request) {
  try {
    const user = await getActiveSessionUser();
    const body = await request.json();
    const parsed = switchOrgSchema.parse(body);

    if (user && user.role !== ROLES.SUPER_ADMIN) {
      return fail(
        "Your account is bound to a single organization and cannot switch tenants",
        403
      );
    }

    await connectDB();

    const filter: Record<string, unknown> = { status: ORG_STATUSES.ACTIVE };
    if (parsed.organizationId) {
      if (!isValidObjectId(parsed.organizationId)) {
        return fail("Invalid organization ID", 400);
      }
      filter._id = parsed.organizationId;
    } else if (parsed.organizationSlug) {
      filter.slug = parsed.organizationSlug;
    } else {
      return fail("Specify an organization slug or ID", 400);
    }

    const org = await Organization.findOne(filter).lean();
    if (!org) {
      return fail("Organization not found or inactive", 404);
    }

    const response = NextResponse.json({
      success: true,
      message: `Switched active workspace to ${org.name}`,
      data: {
        organizationId: org._id.toString(),
        organizationSlug: org.slug,
        organizationName: org.name,
        organizationPlan: org.plan,
        organizationLogo: org.logo || null,
        organizationPrimaryColor: org.primaryColor,
      },
    });

    response.cookies.set(ORG_SLUG_COOKIE, org.slug, {
      path: "/",
      sameSite: "lax",
      httpOnly: false,
    });

    return response;
  } catch (error) {
    return handleApiError(error);
  }
}
