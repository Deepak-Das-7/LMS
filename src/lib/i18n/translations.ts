export type UiLocale = "en" | "hi";

export const LOCALE_STORAGE_KEY = "edupulse_ui_locale";

export const UI_TRANSLATIONS = {
  en: {
    home: "Home",
    courses: "Courses",
    blog: "Blog",
    about: "About",
    contact: "Contact",
    login: "Log in",
    register: "Student Register",
    dashboard: "Go to Dashboard",
    heroBadgeSuffix: "Academic & Online Test Series Portal",
    exploreClasses: "Explore Classes",
  },
  hi: {
    home: "होम",
    courses: "कोर्स",
    blog: "लेख व समाचार",
    about: "परिचय",
    contact: "संपर्क",
    login: "लॉग इन",
    register: "छात्र पंजीकरण",
    dashboard: "डैशबोर्ड खोलें",
    heroBadgeSuffix: "अकादमिक और ऑनलाइन टेस्ट पोर्टल",
    exploreClasses: "कक्षाएं देखें",
  },
} as const;

export function normalizeLocale(raw?: string | null): UiLocale {
  return raw === "hi" ? "hi" : "en";
}
