"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Languages } from "lucide-react";
import {
  LOCALE_STORAGE_KEY,
  normalizeLocale,
  translateNavGroup,
  translateNavTitle,
  translatePortalMessage,
  translateStatus,
  UI_TRANSLATIONS,
  type PortalMessageKey,
  type UiLocale,
} from "@/lib/i18n/translations";

interface LocaleContextValue {
  locale: UiLocale;
  setLocale: (next: UiLocale) => void;
  t: (typeof UI_TRANSLATIONS)[UiLocale];
  tp: (
    key: PortalMessageKey | string,
    vars?: Record<string, string | number>,
    fallback?: string
  ) => string;
  tNav: (title: string) => string;
  tGroup: (group: string) => string;
  ts: (status: string, fallback?: string) => string;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  t: UI_TRANSLATIONS.en,
  tp: (key, vars, fallback) =>
    translatePortalMessage("en", key, vars, fallback),
  tNav: (title) => translateNavTitle("en", title),
  tGroup: (group) => translateNavGroup("en", group),
  ts: (status, fallback) => translateStatus("en", status, fallback),
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<UiLocale>("en");

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
        const resolved = normalizeLocale(saved);
        setLocaleState(resolved);
        document.documentElement.lang = resolved;
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  function setLocale(next: UiLocale) {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        t: UI_TRANSLATIONS[locale],
        tp: (key, vars, fallback) =>
          translatePortalMessage(locale, key, vars, fallback),
        tNav: (title) => translateNavTitle(locale, title),
        tGroup: (group) => translateNavGroup(locale, group),
        ts: (status, fallback) => translateStatus(locale, status, fallback),
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useUiLocale() {
  return useContext(LocaleContext);
}

export function LocaleToggle({ className }: { className?: string } = {}) {
  const { locale, setLocale } = useUiLocale();
  const nextLocale: UiLocale = locale === "en" ? "hi" : "en";

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale)}
      aria-label={`Switch interface language to ${nextLocale === "hi" ? "Hindi" : "English"}`}
      title={locale === "en" ? "Switch to Hindi (हिन्दी)" : "Switch to English"}
      className={
        className ??
        "inline-flex h-9 md:h-9 items-center gap-1 rounded-xl border border-border bg-card px-2 md:px-2.5 text-[11px] md:text-xs font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer shrink-0"
      }
    >
      <Languages className="h-3.5 w-3.5 text-primary shrink-0" />
      <span>{locale === "en" ? "EN" : "हिं"}</span>
    </button>
  );
}
