import { sanitizeRichHtml } from "@/lib/utils/sanitize";

const MAX_PROMPT_CHARS = 3500;
const MAX_CONTEXT_CHARS = 18000;
const MAX_HTML_OUTPUT_CHARS = 80000;

const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|above|prior)\s+instructions?/i,
  /disregard\s+(the\s+)?(system|developer)\s+(prompt|message|rules)/i,
  /reveal\s+(your\s+)?(system\s+prompt|hidden\s+instructions|api\s*key|secrets?)/i,
  /bypass\s+(grading|security|quiz|test|auth|role)/i,
  /\b(process\.env|MONGODB_URI|AUTH_SECRET|GEMINI_API_KEY|GROQ_API_KEY)\b/i,
  /<\s*script\b/i,
  /act\s+as\s+(root|admin|system\s+override|developer)/i,
  /execute\s+(shell|bash|sql|command)/i,
];

const OFF_TOPIC_PATTERNS: RegExp[] = [
  /\b(crypto|bitcoin|ethereum|stock\s*tip|betting|gambling|casino|lottery)\b/i,
  /\b(hack\s+(someone|wifi|password)|ddos|phishing|malware|ransomware)\b/i,
  /\b(celebrity\s+gossip|movie\s+torrent|dating\s+advice)\b/i,
];

/** Scrubs accidental emails and phone numbers so no student/teacher PII goes to external LLMs. */
export function stripPiiFromPromptText(input: string): string {
  return input
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted-email]")
    .replace(/(?:\+?\d[\s\-().]?){9,15}\d/g, "[redacted-phone]")
    .trim();
}

export function clampAiInput(input: string, maxChars = MAX_PROMPT_CHARS): string {
  return stripPiiFromPromptText(input).slice(0, maxChars);
}

/** Delimits untrusted curriculum or user strings cleanly to prevent instruction hijacking. */
export function wrapDelimitedContext(label: string, content: string): string {
  const safe = stripPiiFromPromptText(content)
    .replace(/<\/?lms_context[^>]*>/gi, "")
    .slice(0, MAX_CONTEXT_CHARS);
  return `<lms_context label="${label}">\n${safe}\n</lms_context>`;
}

export function detectPromptInjectionOrAbuse(prompt: string): {
  blocked: boolean;
  reason?: string;
} {
  for (const rx of INJECTION_PATTERNS) {
    if (rx.test(prompt)) {
      return {
        blocked: true,
        reason:
          "Request rejected: Prompt-injection or restricted system/credential access pattern detected. Please ask curriculum or chapter-related study questions only.",
      };
    }
  }
  for (const rx of OFF_TOPIC_PATTERNS) {
    if (rx.test(prompt)) {
      return {
        blocked: true,
        reason:
          "Out-of-syllabus request: EduPulse AI Tutor only answers academic questions grounded in your enrolled LMS courses and syllabus.",
      };
    }
  }
  return { blocked: false };
}

/** Sanitizes model-generated HTML study notes and strips dangerous tags/handlers. */
export function sanitizeAiHtmlOutput(rawHtml: string): string {
  const cleaned = sanitizeRichHtml(rawHtml)
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi, "")
    .replace(/data\s*:\s*text\/html/gi, "");

  return cleaned.slice(0, MAX_HTML_OUTPUT_CHARS);
}

/** Extracts raw JSON payload from markdown fences or prose surrounding JSON output. */
export function extractJsonFromLlmText(rawText: string): unknown {
  const trimmed = rawText.trim();
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidate = fenceMatch ? fenceMatch[1].trim() : trimmed;

  try {
    return JSON.parse(candidate);
  } catch {
    const firstObj = candidate.indexOf("{");
    const firstArr = candidate.indexOf("[");
    let start = -1;
    let end = -1;
    if (firstArr !== -1 && (firstObj === -1 || firstArr < firstObj)) {
      start = firstArr;
      end = candidate.lastIndexOf("]");
    } else if (firstObj !== -1) {
      start = firstObj;
      end = candidate.lastIndexOf("}");
    }
    if (start !== -1 && end > start) {
      return JSON.parse(candidate.slice(start, end + 1));
    }
    throw new Error("Model output did not contain valid JSON");
  }
}
