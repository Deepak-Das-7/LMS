export type GradeBandKey = "ALL" | "1-5" | "6-8" | "9-10" | "11-12";

export const GRADE_BAND_OPTIONS: Array<{
  key: GradeBandKey;
  label: string;
}> = [
  { key: "ALL", label: "All Classes" },
  { key: "1-5", label: "Class 1–5" },
  { key: "6-8", label: "Class 6–8" },
  { key: "9-10", label: "Class 9–10" },
  { key: "11-12", label: "Class 11–12" },
];

export function extractClassGradeNumber(className: string): number | null {
  const match = className.match(/\b(?:class|grade|std)\s*[-:]?\s*(\d{1,2})\b/i);
  if (match) {
    const n = Number(match[1]);
    return Number.isFinite(n) && n >= 1 && n <= 12 ? n : null;
  }
  const fallback = className.match(/\b(\d{1,2})\b/);
  if (fallback) {
    const n = Number(fallback[1]);
    return Number.isFinite(n) && n >= 1 && n <= 12 ? n : null;
  }
  return null;
}

export function matchesGradeBand(className: string, band: GradeBandKey): boolean {
  if (band === "ALL") return true;
  const num = extractClassGradeNumber(className);
  if (num === null) return false;
  if (band === "1-5") return num >= 1 && num <= 5;
  if (band === "6-8") return num >= 6 && num <= 8;
  if (band === "9-10") return num >= 9 && num <= 10;
  if (band === "11-12") return num >= 11 && num <= 12;
  return true;
}
