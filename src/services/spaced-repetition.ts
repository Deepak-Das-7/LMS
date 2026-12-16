export type Sm2Rating = "AGAIN" | "HARD" | "GOOD" | "EASY";

export interface Sm2State {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
}

export interface Sm2Result extends Sm2State {
  nextReviewAt: Date;
}

const RATING_QUALITY: Record<Sm2Rating, number> = {
  AGAIN: 1,
  HARD: 3,
  GOOD: 4,
  EASY: 5,
};

/** SuperMemo SM-2 spaced repetition interval scheduler. */
export function computeSm2Schedule(
  prev: Sm2State,
  rating: Sm2Rating,
  now = new Date()
): Sm2Result {
  const q = RATING_QUALITY[rating];
  let repetitions = prev.repetitions || 0;
  let intervalDays = prev.intervalDays || 0;
  let lapses = prev.lapses || 0;

  // SM-2 ease factor update
  const efDelta = 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02);
  const easeFactor = Math.max(1.3, Number(((prev.easeFactor || 2.5) + efDelta).toFixed(2)));

  if (q < 3) {
    repetitions = 0;
    intervalDays = 1;
    lapses += 1;
  } else {
    if (repetitions === 0) {
      intervalDays = rating === "EASY" ? 4 : 1;
    } else if (repetitions === 1) {
      intervalDays = rating === "EASY" ? 8 : 6;
    } else {
      const bonus = rating === "EASY" ? 1.3 : rating === "HARD" ? 0.8 : 1;
      intervalDays = Math.max(1, Math.round(intervalDays * easeFactor * bonus));
    }
    repetitions += 1;
  }

  const nextReviewAt = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
  return { easeFactor, intervalDays, repetitions, lapses, nextReviewAt };
}

function cleanText(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export interface ExtractedCardDraft {
  front: string;
  back: string;
}

/** Extracts Q/A study flashcards deterministically from Note HTML headings & key-value list items. */
export function extractFlashcardsFromHtml(
  noteTitle: string,
  htmlContent = "",
  limit = 8
): ExtractedCardDraft[] {
  const drafts: ExtractedCardDraft[] = [];
  const seen = new Set<string>();

  // 1) Heading + immediately following paragraph/list content
  const sectionRegex = /<(h[23])[^>]*>([\s\S]*?)<\/\1>\s*<(p|ul|ol|div)[^>]*>([\s\S]*?)<\/\3>/gi;
  let match: RegExpExecArray | null;
  while ((match = sectionRegex.exec(htmlContent)) !== null && drafts.length < limit) {
    const heading = cleanText(match[2] || "");
    const body = cleanText(match[4] || "");
    if (heading.length >= 4 && body.length >= 16) {
      const front = heading.endsWith("?") ? heading : `${noteTitle}: Explain ${heading}`;
      const key = front.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        drafts.push({ front: front.slice(0, 500), back: body.slice(0, 1200) });
      }
    }
  }

  // 2) Bold term definitions inside list items / paragraphs ("<strong>Term:</strong> definition")
  const termRegex = /<(?:li|p)[^>]*>\s*<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>\s*[:\-–]?\s*([\s\S]*?)<\/(?:li|p)>/gi;
  while ((match = termRegex.exec(htmlContent)) !== null && drafts.length < limit) {
    const term = cleanText(match[1] || "");
    const def = cleanText(match[2] || "");
    if (term.length >= 3 && def.length >= 12) {
      const front = `What is ${term.replace(/[:\-–]+$/, "")}?`;
      const key = front.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        drafts.push({ front: front.slice(0, 500), back: def.slice(0, 1200) });
      }
    }
  }

  return drafts;
}
