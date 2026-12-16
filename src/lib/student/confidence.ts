import { REVISION_CONFIDENCE, type RevisionConfidence } from "@/constants/roles";

export interface ConfidenceMeta {
  value: RevisionConfidence;
  label: string;
  shortLabel: string;
  badgeVariant: "warning" | "default" | "success";
}

export const CONFIDENCE_OPTIONS: ConfidenceMeta[] = [
  {
    value: REVISION_CONFIDENCE.NEEDS_REVISION,
    label: "Needs Revision",
    shortLabel: "Revise",
    badgeVariant: "warning",
  },
  {
    value: REVISION_CONFIDENCE.PRACTICED,
    label: "Practiced",
    shortLabel: "Practiced",
    badgeVariant: "default",
  },
  {
    value: REVISION_CONFIDENCE.MASTERED,
    label: "Mastered",
    shortLabel: "Mastered",
    badgeVariant: "success",
  },
];

export const CONFIDENCE_META: Record<RevisionConfidence, ConfidenceMeta> = {
  [REVISION_CONFIDENCE.NEEDS_REVISION]: CONFIDENCE_OPTIONS[0],
  [REVISION_CONFIDENCE.PRACTICED]: CONFIDENCE_OPTIONS[1],
  [REVISION_CONFIDENCE.MASTERED]: CONFIDENCE_OPTIONS[2],
};

export function isValidRevisionConfidence(
  value: unknown
): value is RevisionConfidence {
  return (
    value === REVISION_CONFIDENCE.NEEDS_REVISION ||
    value === REVISION_CONFIDENCE.PRACTICED ||
    value === REVISION_CONFIDENCE.MASTERED
  );
}

export function buildChapterConfidenceMap(
  entries:
    | Array<{
        chapterId?: { toString(): string } | string | null;
        status?: unknown;
      }>
    | undefined
): Record<string, RevisionConfidence> {
  const map: Record<string, RevisionConfidence> = {};
  if (!entries) return map;
  for (const entry of entries) {
    const chId = entry.chapterId ? String(entry.chapterId) : "";
    if (chId && isValidRevisionConfidence(entry.status)) {
      map[chId] = entry.status;
    }
  }
  return map;
}
