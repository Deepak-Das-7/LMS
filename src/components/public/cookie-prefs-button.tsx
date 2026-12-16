"use client";

import { OPEN_COOKIE_PREFS_EVENT } from "@/lib/consent/cookie-consent";

export function CookiePrefsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_PREFS_EVENT))}
      className="hover:text-foreground cursor-pointer text-left"
    >
      Cookie Preferences
    </button>
  );
}
