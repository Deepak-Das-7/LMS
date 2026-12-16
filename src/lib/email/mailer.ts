export interface MailDeliveryResult {
  sent: boolean;
  provider: "resend" | "smtp-pending" | "none";
  detail: string;
}

export function isTransactionalEmailConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      (process.env.EMAIL_FROM?.trim() || process.env.SMTP_USER?.trim())
  );
}

/**
 * Env-gated transactional email dispatcher supporting Resend HTTPS API cleanly
 * without extra npm runtime bloat. Falls back gracefully with diagnostic logging
 * when RESEND_API_KEY / EMAIL_FROM are not yet set.
 */
export async function sendTransactionalEmail(params: {
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<MailDeliveryResult> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.EMAIL_FROM?.trim() ||
    process.env.SMTP_USER?.trim() ||
    "EduPulse LMS <no-reply@edupulse-lms.local>";

  if (resendKey) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [params.to],
          subject: params.subject,
          html: params.html,
          text: params.text,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (res.ok) {
        return { sent: true, provider: "resend", detail: "Delivered via Resend" };
      }
      const errBody = await res.text().catch(() => "");
      console.warn("[email] Resend returned non-200:", res.status, errBody.slice(0, 200));
      return {
        sent: false,
        provider: "resend",
        detail: `Resend HTTP ${res.status}`,
      };
    } catch (error) {
      return {
        sent: false,
        provider: "resend",
        detail: error instanceof Error ? error.message : "Email network error",
      };
    }
  }

  if (process.env.SMTP_HOST?.trim()) {
    console.info(
      `[email:smtp-pending] SMTP_HOST detected for "${params.subject}" -> configure RESEND_API_KEY or install nodemailer to dispatch via SMTP.`
    );
    return {
      sent: false,
      provider: "smtp-pending",
      detail: "SMTP_HOST detected; set RESEND_API_KEY or wire nodemailer transport",
    };
  }

  console.info(
    `[email:dry-run] Transactional email skipped (set RESEND_API_KEY + EMAIL_FROM): ${params.subject}`
  );
  return {
    sent: false,
    provider: "none",
    detail: "Transactional email provider env vars not configured",
  };
}

export async function sendVerificationEmail(params: {
  to: string;
  name: string;
  orgName: string;
  verifyUrl: string;
}): Promise<MailDeliveryResult> {
  return sendTransactionalEmail({
    to: params.to,
    subject: `Verify your email for ${params.orgName}`,
    text: `Hello ${params.name},\n\nConfirm your email address for ${params.orgName} by visiting:\n${params.verifyUrl}\n\nThis link expires in 24 hours.`,
    html: `<div style="font-family:sans-serif;max-width:540px;margin:0 auto;padding:20px;">
      <h2>Verify your ${params.orgName} email</h2>
      <p>Hello ${params.name},</p>
      <p>Click below to verify your email address for your ${params.orgName} LMS account:</p>
      <p><a href="${params.verifyUrl}" style="display:inline-block;padding:10px 18px;background:#2563eb;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;">Verify Email</a></p>
      <p style="font-size:12px;color:#64748b;">This link expires in 24 hours.</p>
    </div>`,
  });
}

export async function sendPasswordResetEmail(params: {
  to: string;
  name: string;
  orgName: string;
  resetUrl: string;
}): Promise<MailDeliveryResult> {
  return sendTransactionalEmail({
    to: params.to,
    subject: `Reset your ${params.orgName} LMS password`,
    text: `Hello ${params.name},\n\nReset your password for ${params.orgName} by opening:\n${params.resetUrl}\n\nThis link expires in 1 hour.`,
    html: `<div style="font-family:sans-serif;max-width:540px;margin:0 auto;padding:20px;">
      <h2>Reset your password</h2>
      <p>Hello ${params.name},</p>
      <p>Use the link below to set a new password for ${params.orgName}:</p>
      <p><a href="${params.resetUrl}" style="display:inline-block;padding:10px 18px;background:#2563eb;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;">Reset Password</a></p>
      <p style="font-size:12px;color:#64748b;">If you did not request this, you can safely ignore this message. Link expires in 1 hour.</p>
    </div>`,
  });
}

export async function sendTestReminderEmail(params: {
  to: string;
  name: string;
  orgName: string;
  testTitle: string;
  testUrl: string;
  expiresAt?: string;
}): Promise<MailDeliveryResult> {
  return sendTransactionalEmail({
    to: params.to,
    subject: `Test Reminder: ${params.testTitle} (${params.orgName})`,
    text: `Hello ${params.name},\n\n"${params.testTitle}" is open on ${params.orgName}.${params.expiresAt ? ` Closes: ${params.expiresAt}.` : ""}\nOpen test: ${params.testUrl}`,
    html: `<div style="font-family:sans-serif;max-width:540px;margin:0 auto;padding:20px;">
      <h2>Upcoming Test Reminder</h2>
      <p>Hello ${params.name},</p>
      <p><strong>${params.testTitle}</strong> is active on ${params.orgName}.</p>
      ${params.expiresAt ? `<p>Submission deadline: <strong>${params.expiresAt}</strong></p>` : ""}
      <p><a href="${params.testUrl}" style="display:inline-block;padding:10px 18px;background:#2563eb;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;">Open Test Series</a></p>
    </div>`,
  });
}
