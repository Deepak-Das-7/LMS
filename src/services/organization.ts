import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db/connect";
import { Organization, ORG_DEFAULT_SETTINGS } from "@/models/Organization";
import { User } from "@/models/User";
import { ClassModel } from "@/models/Class";
import {
  ENTITY_STATUS,
  ORG_PLANS,
  ORG_STATUSES,
  ROLES,
  USER_STATUS,
  type OrgPlan,
} from "@/constants/roles";
import { ApiHttpError } from "@/lib/utils/api-response";
import { slugify } from "@/lib/utils/slug";
import { getPlanCapabilities } from "@/lib/tenant/plan-limits";
import type { CreateOrgInput, UpdateOrgInput } from "@/lib/validations/organization";

export async function generateUniqueOrgSlug(
  desiredSlugOrName: string
): Promise<string> {
  await connectDB();
  const base = slugify(desiredSlugOrName) || "org";
  let candidate = base.slice(0, 56);
  let suffix = 1;
  while (await Organization.exists({ slug: candidate })) {
    candidate = `${base.slice(0, 50)}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

export async function createOrganizationWithAdmin(
  input: CreateOrgInput,
  createdByUserId?: string
) {
  await connectDB();

  const desiredSlug = input.slug?.trim()
    ? slugify(input.slug)
    : await generateUniqueOrgSlug(input.name);

  if (!desiredSlug || desiredSlug.length < 2) {
    throw new ApiHttpError("Valid organization slug is required", 400);
  }

  const slugTaken = await Organization.findOne({ slug: desiredSlug })
    .select("_id")
    .lean();
  if (slugTaken) {
    throw new ApiHttpError(
      `Organization code "${desiredSlug}" is already taken`,
      409
    );
  }

  if (input.customDomain?.trim()) {
    const domainTaken = await Organization.findOne({
      customDomain: input.customDomain.trim().toLowerCase(),
    })
      .select("_id")
      .lean();
    if (domainTaken) {
      throw new ApiHttpError("Custom domain is already registered", 409);
    }
  }

  const orgPlan = (input.plan as OrgPlan) || ORG_PLANS.FREE;
  const planCaps = getPlanCapabilities(orgPlan);

  const org = await Organization.create({
    name: input.name.trim(),
    slug: desiredSlug,
    ...(input.customDomain?.trim()
      ? { customDomain: input.customDomain.trim().toLowerCase() }
      : {}),
    ...(input.logo?.trim() ? { logo: input.logo.trim() } : {}),
    ...(input.favicon?.trim() ? { favicon: input.favicon.trim() } : {}),
    primaryColor: input.primaryColor?.trim() || "#2563eb",
    secondaryColor: input.secondaryColor?.trim() || "#1e40af",
    contactEmail: input.contactEmail?.trim() || input.adminEmail,
    ...(input.phone?.trim() ? { phone: input.phone.trim() } : {}),
    ...(input.address?.trim() ? { address: input.address.trim() } : {}),
    plan: orgPlan,
    status: ORG_STATUSES.ACTIVE,
    settings: {
      ...ORG_DEFAULT_SETTINGS,
      maxStudents: planCaps.maxStudents,
      maxTeachers: planCaps.maxTeachers,
    },
    ...(createdByUserId ? { createdBy: createdByUserId } : {}),
  });

  try {
    const passwordHash = await bcrypt.hash(input.adminPassword, 12);
    const admin = await User.create({
      organizationId: org._id,
      name: input.adminName.trim(),
      email: input.adminEmail,
      passwordHash,
      role: ROLES.ADMIN,
      status: USER_STATUS.ACTIVE,
    });

    org.ownerId = admin._id;
    if (!org.createdBy) {
      org.createdBy = admin._id;
    }
    await org.save();

    return { org, admin };
  } catch (err) {
    await Organization.findByIdAndDelete(org._id).catch(() => {});
    throw err;
  }
}

export async function getOrganizationUsage(organizationId: string) {
  await connectDB();
  const [studentCount, teacherCount, classCount] = await Promise.all([
    User.countDocuments({ organizationId, role: ROLES.STUDENT }),
    User.countDocuments({
      organizationId,
      role: { $in: [ROLES.ADMIN, ROLES.TEACHER] },
    }),
    ClassModel.countDocuments({
      organizationId,
      status: ENTITY_STATUS.ACTIVE,
    }),
  ]);
  return { studentCount, teacherCount, classCount };
}

export async function updateOrganizationById(
  organizationId: string,
  parsed: UpdateOrgInput,
  allowPlanAndStatus: boolean
) {
  await connectDB();

  const existing = await Organization.findById(organizationId);
  if (!existing) {
    throw new ApiHttpError("Organization not found", 404);
  }

  if (parsed.slug && parsed.slug !== existing.slug) {
    const collision = await Organization.findOne({
      slug: parsed.slug,
      _id: { $ne: organizationId },
    })
      .select("_id")
      .lean();
    if (collision) {
      throw new ApiHttpError("Organization slug already in use", 409);
    }
    existing.slug = parsed.slug;
  }

  if (parsed.customDomain !== undefined) {
    const cleanDomain = parsed.customDomain.trim().toLowerCase();
    if (!cleanDomain) {
      existing.customDomain = undefined;
    } else {
      const collision = await Organization.findOne({
        customDomain: cleanDomain,
        _id: { $ne: organizationId },
      })
        .select("_id")
        .lean();
      if (collision) {
        throw new ApiHttpError("Custom domain already in use", 409);
      }
      existing.customDomain = cleanDomain;
    }
  }

  if (parsed.name !== undefined) existing.name = parsed.name;
  if (parsed.logo !== undefined) existing.logo = parsed.logo || undefined;
  if (parsed.favicon !== undefined) existing.favicon = parsed.favicon || undefined;
  if (parsed.primaryColor !== undefined && parsed.primaryColor) {
    existing.primaryColor = parsed.primaryColor;
  }
  if (parsed.secondaryColor !== undefined && parsed.secondaryColor) {
    existing.secondaryColor = parsed.secondaryColor;
  }
  if (parsed.contactEmail !== undefined) {
    existing.contactEmail = parsed.contactEmail || undefined;
  }
  if (parsed.phone !== undefined) existing.phone = parsed.phone || undefined;
  if (parsed.address !== undefined) existing.address = parsed.address || undefined;

  if (allowPlanAndStatus) {
    if (parsed.plan) existing.plan = parsed.plan as OrgPlan;
    if (parsed.status) existing.status = parsed.status as typeof existing.status;
  }

  if (parsed.settings) {
    existing.settings = {
      ...existing.settings,
      ...parsed.settings,
    };
  }

  if (parsed.testimonials !== undefined) {
    existing.testimonials = parsed.testimonials.map((t) => ({
      name: t.name,
      subtitle: t.subtitle,
      ...(t.achievement?.trim() ? { achievement: t.achievement.trim() } : {}),
      quote: t.quote,
      rating: t.rating ?? 5,
    }));
  }

  if (parsed.trustMetrics !== undefined) {
    existing.trustMetrics = {
      ratingValue: parsed.trustMetrics.ratingValue,
      reviewCount: parsed.trustMetrics.reviewCount,
      ratingSource: parsed.trustMetrics.ratingSource?.trim() || undefined,
      reviewUrl: parsed.trustMetrics.reviewUrl?.trim() || undefined,
      accreditationText:
        parsed.trustMetrics.accreditationText?.trim() || undefined,
      verifiedBadgeLabel:
        parsed.trustMetrics.verifiedBadgeLabel?.trim() || undefined,
    };
  }

  await existing.save();
  return existing.toObject();
}
