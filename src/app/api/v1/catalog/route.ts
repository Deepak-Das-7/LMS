import crypto from "crypto";
import { connectDB } from "@/lib/db/connect";
import { OrgApiKey } from "@/models/OrgApiKey";
import { Organization } from "@/models/Organization";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { ENTITY_STATUS, ORG_STATUSES } from "@/constants/roles";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";

/**
 * Tenant-scoped REST API endpoint authenticated via OrgApiKey (Bearer ep_live_...)
 * allowing external SIS/ERP systems to read public catalog structures.
 */
export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";

    if (!token || !token.startsWith("ep_live_")) {
      return fail("Valid Bearer API key required", 401);
    }

    await connectDB();
    const keyHash = crypto.createHash("sha256").update(token).digest("hex");
    const apiKey = await OrgApiKey.findOne({ keyHash, isActive: true });
    if (!apiKey || !apiKey.scopes.includes("catalog:read")) {
      return fail("Invalid or insufficient API key permissions", 403);
    }

    const org = await Organization.findOne({
      _id: apiKey.organizationId,
      status: ORG_STATUSES.ACTIVE,
    })
      .select("name slug plan")
      .lean();
    if (!org) {
      return fail("Organization is inactive", 403);
    }

    apiKey.lastUsedAt = new Date();
    await apiKey.save().catch(() => {});

    const [classes, subjects] = await Promise.all([
      ClassModel.find({
        organizationId: org._id,
        status: ENTITY_STATUS.ACTIVE,
      })
        .sort({ order: 1, name: 1 })
        .select("_id name slug description")
        .lean(),
      Subject.find({
        organizationId: org._id,
        status: ENTITY_STATUS.ACTIVE,
      })
        .sort({ order: 1, name: 1 })
        .select("_id name slug classId")
        .lean(),
    ]);

    return ok(
      {
        organization: {
          id: org._id.toString(),
          name: org.name,
          slug: org.slug,
          plan: org.plan,
        },
        classes: classes.map((c) => ({
          id: c._id.toString(),
          name: c.name,
          slug: c.slug,
          description: c.description,
          subjects: subjects
            .filter((s) => s.classId.toString() === c._id.toString())
            .map((s) => ({
              id: s._id.toString(),
              name: s.name,
              slug: s.slug,
            })),
        })),
      },
      "Organization catalog fetched via REST API"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
