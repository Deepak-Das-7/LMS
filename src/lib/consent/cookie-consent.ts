export const COOKIE_CONSENT_STORAGE_KEY = "edupulse_cookie_consent_v1";
export const OPEN_COOKIE_PREFS_EVENT = "edupulse:open-cookie-prefs";

export interface CookieConsentState {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

export function serializeCookieConsent(state: CookieConsentState): string {
  return JSON.stringify({
    essential: true,
    analytics: Boolean(state.analytics),
    updatedAt: state.updatedAt || new Date().toISOString(),
  });
}

export function parseCookieConsent(raw: string | null | undefined): CookieConsentState | null {
  if (!raw || typeof raw !== "string") return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed.analytics !== "boolean") return null;
    return {
      essential: true,
      analytics: parsed.analytics,
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function readCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    return parseCookieConsent(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeCookieConsent(analytics: boolean): CookieConsentState {
  const next: CookieConsentState = {
    essential: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_STORAGE_KEY,
        serializeCookieConsent(next)
      );
      window.dispatchEvent(
        new CustomEvent("edupulse:consent-updated", { detail: next })
      );
    } catch {
      // Ignore storage quota / privacy browser restrictions cleanly
    }
  }
  return next;
}
