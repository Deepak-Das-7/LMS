"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Languages } from "lucide-react";
import {
  LOCALE_STORAGE_KEY,
  normalizeLocale,
  UI_TRANSLATIONS,
  type UiLocale,
} from "@/lib/i18n/translations";

interface LocaleContextValue {
  locale: UiLocale;
  setLocale: (next: UiLocale) => void;
  t: (typeof UI_TRANSLATIONS)[UiLocale];
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  t: UI_TRANSLATIONS.en,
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
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useUiLocale() {
  return useContext(LocaleContext);
}

export function LocaleToggle() {
  const { locale, setLocale } = useUiLocale();
  const nextLocale: UiLocale = locale === "en" ? "hi" : "en";

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale)}
      aria-label={`Switch interface language to ${nextLocale === "hi" ? "Hindi" : "English"}`}
      title={locale === "en" ? "Switch to Hindi (हिन्दी)" : "Switch to English"}
      className="inline-flex h-9 md:h-9 items-center gap-1 rounded-xl border border-border bg-card px-2 md:px-2.5 text-[11px] md:text-xs font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer shrink-0"
    >
      <Languages className="h-3.5 w-3.5 text-primary shrink-0" />
      <span>{locale === "en" ? "EN" : "हिं"}</span>
    </button>
  );
}
