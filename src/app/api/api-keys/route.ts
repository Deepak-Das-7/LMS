import crypto from "crypto";
import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { API_KEY_SCOPES, OrgApiKey } from "@/models/OrgApiKey";
import { requireOrgAdmin } from "@/lib/auth/rbac";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";

const createApiKeySchema = z.object({
  name: z.string().trim().min(2).max(100),
  scopes: z.array(z.enum(API_KEY_SCOPES)).min(1),
});

export async function GET() {
  try {
    const user = await requireOrgAdmin();
    await connectDB();

    const keys = await OrgApiKey.find({
      organizationId: user.organizationId,
    })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return ok(
      keys.map((k) => ({
        ...k,
        _id: k._id.toString(),
        organizationId: k.organizationId.toString(),
        createdBy: k.createdBy.toString(),
      })),
      "API keys fetched"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireOrgAdmin();
    const body = await request.json();
    const parsed = createApiKeySchema.parse(body);

    await connectDB();
    const existingCount = await OrgApiKey.countDocuments({
      organizationId: user.organizationId,
      isActive: true,
    });
    if (existingCount >= 10) {
      return fail("Maximum of 10 active API keys allowed per organization", 400);
    }

    const rawKey = `ep_live_${crypto.randomBytes(24).toString("hex")}`;
    const keyHash = crypto.createHash("sha256").update(rawKey).digest("hex");
    const doc = await OrgApiKey.create({
      organizationId: user.organizationId,
      name: parsed.name,
      keyPrefix: rawKey.slice(0, 16),
      keyHash,
      scopes: Array.from(new Set(parsed.scopes)),
      isActive: true,
      createdBy: user.id,
    });

    return created(
      {
        _id: doc._id.toString(),
        name: doc.name,
        keyPrefix: doc.keyPrefix,
        scopes: doc.scopes,
        isActive: doc.isActive,
        plainKey: rawKey,
      },
      "API key generated (copy it now; it cannot be viewed again)"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
