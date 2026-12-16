import { z } from "zod";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { User } from "@/models/User";
import { Notification } from "@/models/Notification";
import { NOTIFICATION_TYPES, ROLES, USER_STATUS } from "@/constants/roles";
import { siteConfig } from "@/config/site";
import { sendTransactionalEmail } from "@/lib/email/mailer";
import { created, fail, handleApiError } from "@/lib/utils/api-response";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  subject: z.string().trim().max(120).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(5, "Please provide at least 5 characters")
    .max(1000),
  orgSlug: z.string().trim().toLowerCase().max(64).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);
    if (!rl.allowed) {
      return fail("Too many inquiries sent. Please wait a few minutes.", 429);
    }

    const body = await request.json();
    const parsed = contactSchema.parse(body);

    await connectDB();
    const org = await resolvePublicOrganization({
      orgSlug: parsed.orgSlug || undefined,
      request,
    });

    const subjectLine = parsed.subject?.trim() || "General Support Inquiry";

    if (org) {
      const staffUsers = await User.find({
        organizationId: org.id,
        role: { $in: [ROLES.ADMIN, ROLES.TEACHER] },
        status: USER_STATUS.ACTIVE,
      })
        .select("_id")
        .limit(10)
        .lean();

      if (staffUsers.length > 0) {
        await Notification.insertMany(
          staffUsers.map((st) => ({
            organizationId: org.id,
            recipientId: st._id,
            type: NOTIFICATION_TYPES.SYSTEM,
            title: `Inquiry: ${subjectLine}`.slice(0, 160),
            message: `${parsed.name} (${parsed.email}): ${parsed.message}`.slice(0, 500),
            link: "/teacher/notifications",
          }))
        );
      }
    }

    const notifyRecipient = org?.contactEmail?.trim() || siteConfig.contactEmail;
    await sendTransactionalEmail({
      to: notifyRecipient,
      subject: `[${org?.name || siteConfig.shortName}] ${subjectLine}`,
      text: `From: ${parsed.name} <${parsed.email}>\n\n${parsed.message}`,
      html: `<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:20px;">
        <h3>New Contact Inquiry (${escapeHtml(org?.name || siteConfig.name)})</h3>
        <p><strong>Name:</strong> ${escapeHtml(parsed.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(parsed.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subjectLine)}</p>
        <p style="white-space:pre-line;">${escapeHtml(parsed.message)}</p>
      </div>`,
    }).catch(() => undefined);

    return created(
      {
        delivered: true,
        organizationName: org?.name || siteConfig.name,
      },
      "Your inquiry has been delivered to our support team!"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
