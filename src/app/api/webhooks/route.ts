import crypto from "crypto";
import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { WebhookEndpoint, WEBHOOK_EVENTS } from "@/models/WebhookEndpoint";
import { requireOrgAdmin } from "@/lib/auth/rbac";
import {
  encryptWebhookSecret,
  validateSafeWebhookUrl,
} from "@/lib/webhooks/dispatcher";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";

const createWebhookSchema = z.object({
  name: z.string().trim().min(2).max(100),
  url: z.string().trim().url().max(500),
  events: z.array(z.enum(WEBHOOK_EVENTS)).min(1),
});

export async function GET() {
  try {
    const user = await requireOrgAdmin();
    await connectDB();

    const list = await WebhookEndpoint.find({
      organizationId: user.organizationId,
    })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return ok(
      list.map((w) => ({
        ...w,
        _id: w._id.toString(),
        organizationId: w.organizationId.toString(),
        createdBy: w.createdBy.toString(),
      })),
      "Webhook endpoints fetched"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireOrgAdmin();
    const body = await request.json();
    const parsed = createWebhookSchema.parse(body);

    const urlCheck = validateSafeWebhookUrl(parsed.url);
    if (!urlCheck.valid || !urlCheck.normalized) {
      return fail(urlCheck.reason || "Invalid webhook URL", 400);
    }

    await connectDB();
    const existingCount = await WebhookEndpoint.countDocuments({
      organizationId: user.organizationId,
    });
    if (existingCount >= 10) {
      return fail("Maximum of 10 webhook endpoints per organization reached", 400);
    }

    const rawSecret = `whsec_${crypto.randomBytes(24).toString("hex")}`;
    const doc = await WebhookEndpoint.create({
      organizationId: user.organizationId,
      name: parsed.name,
      url: urlCheck.normalized,
      events: Array.from(new Set(parsed.events)),
      encryptedSecret: encryptWebhookSecret(rawSecret),
      secretPreview: `${rawSecret.slice(0, 12)}...`,
      isActive: true,
      createdBy: user.id,
    });

    return created(
      {
        _id: doc._id.toString(),
        name: doc.name,
        url: doc.url,
        events: doc.events,
        secretPreview: doc.secretPreview,
        isActive: doc.isActive,
        signingSecret: rawSecret,
      },
      "Webhook endpoint registered (save your signing secret now)"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
