import crypto from "crypto";
import { WebhookEndpoint, type WebhookEventName } from "@/models/WebhookEndpoint";

function deriveEncryptionKey(): Buffer {
  const secret =
    process.env.AUTH_SECRET?.trim() || "edupulse-local-dev-webhook-key";
  return crypto.createHash("sha256").update(secret).digest();
}

export function encryptWebhookSecret(plain: string): string {
  const iv = crypto.randomBytes(12);
  const key = deriveEncryptionKey();
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("hex")}.${tag.toString("hex")}.${encrypted.toString("hex")}`;
}

export function decryptWebhookSecret(stored: string): string {
  const [ivHex, tagHex, dataHex] = stored.split(".");
  if (!ivHex || !tagHex || !dataHex) {
    throw new Error("Invalid encrypted webhook secret format");
  }
  const key = deriveEncryptionKey();
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    key,
    Buffer.from(ivHex, "hex")
  );
  decipher.setAuthTag(Buffer.from(tagHex, "hex"));
  const plain = Buffer.concat([
    decipher.update(Buffer.from(dataHex, "hex")),
    decipher.final(),
  ]);
  return plain.toString("utf8");
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }
  if (/^127\./.test(host) || /^10\./.test(host) || /^169\.254\./.test(host)) {
    return true;
  }
  const match172 = host.match(/^172\.(\d{1,3})\./);
  if (match172) {
    const second = Number(match172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  if (/^192\.168\./.test(host)) return true;
  if (host.startsWith("fc") || host.startsWith("fd") || host.startsWith("fe80")) {
    return true;
  }
  return false;
}

export function validateSafeWebhookUrl(
  rawUrl: string,
  options?: { allowLocalhost?: boolean }
): { valid: boolean; reason?: string; normalized?: string } {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { valid: false, reason: "Webhook URL must use https://" };
    }
    const allowLocal =
      options?.allowLocalhost ?? process.env.ALLOW_LOCAL_WEBHOOKS === "true";
    if (!allowLocal && parsed.protocol !== "https:") {
      return { valid: false, reason: "Webhook URL must use HTTPS" };
    }
    if (!allowLocal && isPrivateOrLoopbackHost(parsed.hostname)) {
      return {
        valid: false,
        reason: "Private, loopback, or link-local webhook targets are blocked",
      };
    }
    return { valid: true, normalized: parsed.toString() };
  } catch {
    return { valid: false, reason: "Invalid webhook URL" };
  }
}

export function signWebhookPayload(
  secret: string,
  timestampUnix: number,
  bodyJson: string
): string {
  const digest = crypto
    .createHmac("sha256", secret)
    .update(`${timestampUnix}.${bodyJson}`)
    .digest("hex");
  return `t=${timestampUnix},v1=${digest}`;
}

export async function dispatchOrganizationWebhook(
  organizationId: string,
  event: WebhookEventName,
  data: Record<string, unknown>
): Promise<void> {
  const endpoints = await WebhookEndpoint.find({
    organizationId,
    isActive: true,
    events: event,
  })
    .select("+encryptedSecret url events")
    .limit(5);

  if (endpoints.length === 0) return;

  const timestamp = Math.floor(Date.now() / 1000);
  const bodyJson = JSON.stringify({
    event,
    organizationId,
    timestamp: new Date(timestamp * 1000).toISOString(),
    data,
  });

  await Promise.all(
    endpoints.map(async (ep) => {
      const check = validateSafeWebhookUrl(ep.url);
      if (!check.valid || !check.normalized) {
        ep.lastDeliveredAt = new Date();
        ep.lastError = check.reason || "Blocked unsafe URL";
        await ep.save().catch(() => {});
        return;
      }

      try {
        const secret = decryptWebhookSecret(ep.encryptedSecret);
        const signature = signWebhookPayload(secret, timestamp, bodyJson);
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4000);

        const res = await fetch(check.normalized, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-EduPulse-Event": event,
            "X-EduPulse-Signature": signature,
          },
          body: bodyJson,
          signal: controller.signal,
        });
        clearTimeout(timer);

        ep.lastDeliveredAt = new Date();
        ep.lastStatusCode = res.status;
        ep.lastError = res.ok ? undefined : `HTTP ${res.status}`;
        await ep.save().catch(() => {});
      } catch (err) {
        ep.lastDeliveredAt = new Date();
        ep.lastError =
          err instanceof Error ? err.message.slice(0, 200) : "Delivery failed";
        await ep.save().catch(() => {});
      }
    })
  );
}
