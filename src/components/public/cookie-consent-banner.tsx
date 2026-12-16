"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  OPEN_COOKIE_PREFS_EVENT,
  readCookieConsent,
  writeCookieConsent,
} from "@/lib/consent/cookie-consent";

export function CookieConsentBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    const init = () => {
      const existing = readCookieConsent();
      if (!existing) {
        setVisible(true);
      } else {
        setAnalyticsEnabled(existing.analytics);
      }
    };
    const timer = setTimeout(init, 250);

    const onOpenPrefs = () => {
      const existing = readCookieConsent();
      setAnalyticsEnabled(Boolean(existing?.analytics));
      setManaging(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_PREFS_EVENT, onOpenPrefs);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(OPEN_COOKIE_PREFS_EVENT, onOpenPrefs);
    };
  }, []);

  if (!visible || pathname?.includes("/attempt")) return null;

  function saveChoice(analytics: boolean) {
    writeCookieConsent(analytics);
    setAnalyticsEnabled(analytics);
    setVisible(false);
    setManaging(false);
  }

  return (
    <aside
      aria-label="Cookie Consent Preferences"
      className="print:hidden fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-3xl rounded-2xl border border-border bg-card/95 p-3.5 md:p-4 text-card-foreground shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Cookie className="h-4 w-4" />
          </span>
          <div className="space-y-1 min-w-0">
            <p className="text-xs md:text-sm font-semibold">
              Cookies &amp; Privacy Notice (DPDP / GDPR)
            </p>
            <p className="text-[11px] md:text-xs text-muted-foreground leading-relaxed">
              Essential cookies are always active for secure login sessions and tenant workspace routing (
              <code className="text-[10px]">lms_org_slug</code>). Optional analytics scripts stay off unless you opt in. Read our{" "}
              <Link href="/privacy" className="text-primary underline hover:text-primary/80">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => saveChoice(analyticsEnabled)}
          aria-label="Dismiss cookie banner"
          className="h-9 w-9 shrink-0 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {managing ? (
        <div className="mt-3 space-y-2 rounded-xl border border-border bg-muted/30 p-2.5 md:p-3 text-xs">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-medium flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                Essential Session &amp; Tenant Cookies
              </p>
              <p className="text-[11px] text-muted-foreground">
                Always required for Auth.js sessions, CSRF security, and multi-org switching.
              </p>
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
              Always Active
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-2">
            <div>
              <p className="font-medium">Optional Analytics (GA4 / PostHog)</p>
              <p className="text-[11px] text-muted-foreground">
                Helps measure course discovery and page performance when enabled by host env keys.
              </p>
            </div>
            <Switch
              checked={analyticsEnabled}
              onCheckedChange={setAnalyticsEnabled}
              aria-label="Toggle optional analytics cookies"
            />
          </div>
        </div>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setManaging((prev) => !prev)}
          className="min-h-[40px] text-xs"
        >
          <Settings2 className="h-3.5 w-3.5" />
          {managing ? "Hide Options" : "Manage"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => saveChoice(false)}
          className="min-h-[40px] text-xs"
        >
          Essential Only
        </Button>
        {managing ? (
          <Button
            type="button"
            size="sm"
            onClick={() => saveChoice(analyticsEnabled)}
            className="min-h-[40px] text-xs"
          >
            Save Preferences
          </Button>
        ) : (
          <Button
            type="button"
            size="sm"
            onClick={() => saveChoice(true)}
            className="min-h-[40px] text-xs"
          >
            Accept All
          </Button>
        )}
      </div>
    </aside>
  );
}
