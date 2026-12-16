import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import { created, fail, handleApiError } from "@/lib/utils/api-response";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  name: z.string().trim().max(100).optional().or(z.literal("")),
  sourcePage: z.string().trim().max(120).optional().or(z.literal("")),
  orgSlug: z.string().trim().toLowerCase().max(64).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`newsletter:${ip}`, 8, 15 * 60 * 1000);
    if (!rl.allowed) {
      return fail("Too many signup attempts. Please try again later.", 429);
    }

    const body = await request.json();
    const parsed = newsletterSchema.parse(body);

    await connectDB();
    const org = await resolvePublicOrganization({
      orgSlug: parsed.orgSlug || undefined,
      request,
    });
    if (!org) {
      return fail("Active organization workspace not found", 404);
    }

    await NewsletterSubscriber.findOneAndUpdate(
      { organizationId: org.id, email: parsed.email },
      {
        $set: {
          status: "ACTIVE",
          ...(parsed.name?.trim() ? { name: parsed.name.trim() } : {}),
          ...(parsed.sourcePage?.trim()
            ? { sourcePage: parsed.sourcePage.trim() }
            : {}),
        },
      },
      { upsert: true, returnDocument: "after" }
    );

    return created(
      { subscribed: true, organizationSlug: org.slug },
      `Subscribed to ${org.name} updates!`
    );
  } catch (error) {
    return handleApiError(error);
  }
}
