export interface AnalyticsEnvConfig {
  gaMeasurementId: string | null;
  posthogKey: string | null;
  posthogHost: string;
  sentryDsn: string | null;
}

export function getAnalyticsEnvConfig(): AnalyticsEnvConfig {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_ID?.trim() || null;
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim() || null;
  const posthogHost =
    process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com";
  const sentryDsn =
    process.env.NEXT_PUBLIC_SENTRY_DSN?.trim() ||
    process.env.SENTRY_DSN?.trim() ||
    null;

  return { gaMeasurementId, posthogKey, posthogHost, sentryDsn };
}

function parseSentryDsn(dsn: string): { storeUrl: string; publicKey: string } | null {
  try {
    const parsed = new URL(dsn);
    const publicKey = parsed.username;
    const projectId = parsed.pathname.replace(/^\/+/, "");
    if (!publicKey || !projectId) return null;
    const storeUrl = `${parsed.protocol}//${parsed.host}/api/${projectId}/store/`;
    return { storeUrl, publicKey };
  } catch {
    return null;
  }
}

/**
 * Env-gated error telemetry hook. Logs cleanly in all environments and forwards
 * sanitized non-PII exception payloads to Sentry when SENTRY_DSN / NEXT_PUBLIC_SENTRY_DSN is set.
 */
export async function reportError(
  error: unknown,
  context?: { route?: string; digest?: string; tags?: Record<string, string> }
): Promise<void> {
  const errObj = error instanceof Error ? error : new Error(String(error));
  const payload = {
    name: errObj.name,
    message: errObj.message.slice(0, 500),
    route: context?.route,
    digest: context?.digest,
  };

  console.error("[telemetry:error]", JSON.stringify(payload));

  const dsnRaw =
    process.env.NEXT_PUBLIC_SENTRY_DSN?.trim() ||
    process.env.SENTRY_DSN?.trim();
  if (!dsnRaw) return;

  const parsed = parseSentryDsn(dsnRaw);
  if (!parsed) return;

  try {
    await fetch(parsed.storeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Sentry-Auth": `Sentry sentry_version=7, sentry_key=${parsed.publicKey}, sentry_client=edupulse-lms/1.0`,
      },
      body: JSON.stringify({
        platform: "javascript",
        level: "error",
        message: `${payload.name}: ${payload.message}`,
        tags: {
          ...(context?.tags || {}),
          ...(context?.route ? { route: context.route } : {}),
        },
        extra: { digest: context?.digest },
      }),
    });
  } catch {
    // Telemetry failures must never break app flow
  }
}
