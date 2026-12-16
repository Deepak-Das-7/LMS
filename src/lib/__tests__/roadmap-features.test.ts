import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";
import { buildCertificatePdf } from "@/lib/certificates/pdf-generator";
import {
  parseCookieConsent,
  serializeCookieConsent,
} from "@/lib/consent/cookie-consent";
import {
  normalizeLocale,
  translateNavGroup,
  translateNavTitle,
  translatePortalMessage,
  translateStatus,
  UI_TRANSLATIONS,
} from "@/lib/i18n/translations";
import { extractClassGradeNumber, matchesGradeBand } from "@/lib/public/grade-bands";
import {
  buildCourseItemListJsonLd,
  buildEducationalOrganizationJsonLd,
} from "@/lib/public/json-ld-builders";
import { getPlanCapabilities } from "@/lib/tenant/plan-limits";
import {
  formatSmsHref,
  formatTelHref,
  formatWhatsAppInquiryHref,
} from "@/lib/utils/contact-links";
import {
  buildChapterConfidenceMap,
  isValidRevisionConfidence,
} from "@/lib/student/confidence";
import {
  decryptWebhookSecret,
  encryptWebhookSecret,
  signWebhookPayload,
  validateSafeWebhookUrl,
} from "@/lib/webhooks/dispatcher";

test("EducationalOrganization JSON-LD avoids invented ratings unless real trustMetrics exist", () => {
  const withoutMetrics = buildEducationalOrganizationJsonLd({
    baseUrl: "https://lms.example.com",
    orgName: "Apex Academy",
    orgSlug: "apex-academy",
  });
  assert.equal(withoutMetrics["@type"], "EducationalOrganization");
  assert.equal(withoutMetrics.name, "Apex Academy");
  assert.equal(withoutMetrics.url, "https://lms.example.com/org/apex-academy");
  assert.equal(withoutMetrics.aggregateRating, undefined);

  const withMetrics = buildEducationalOrganizationJsonLd({
    baseUrl: "https://lms.example.com",
    orgName: "Apex Academy",
    orgSlug: "apex-academy",
    trustMetrics: { ratingValue: 4.9, reviewCount: 120 },
  });
  assert.deepEqual(withMetrics.aggregateRating, {
    "@type": "AggregateRating",
    ratingValue: 4.9,
    reviewCount: 120,
    bestRating: 5,
    worstRating: 1,
  });
});

test("Course ItemList JSON-LD maps catalog classes cleanly without fabricated offers", () => {
  const schema = buildCourseItemListJsonLd({
    baseUrl: "https://lms.example.com",
    orgName: "Summit Institute",
    orgSlug: "summit-institute",
    courses: [
      {
        _id: "cls1",
        name: "Class 10 CBSE",
        description: "Complete board curriculum",
        subjects: [{ name: "Mathematics" }, { name: "Science" }],
      },
    ],
  });
  assert.equal(schema["@type"], "ItemList");
  const list = schema.itemListElement as Array<{ item: Record<string, unknown> }>;
  assert.equal(list.length, 1);
  assert.equal(list[0].item["@type"], "Course");
  assert.equal(list[0].item.name, "Class 10 CBSE");
  assert.equal(list[0].item.offers, undefined);
});

test("Grade-band filters classify Class 1-12 courses accurately", () => {
  assert.equal(extractClassGradeNumber("Class 4 Foundation"), 4);
  assert.equal(extractClassGradeNumber("Class 10 Board Batch"), 10);
  assert.equal(extractClassGradeNumber("Grade 12 Physics"), 12);
  assert.equal(matchesGradeBand("Class 3", "1-5"), true);
  assert.equal(matchesGradeBand("Class 7", "6-8"), true);
  assert.equal(matchesGradeBand("Class 9", "9-10"), true);
  assert.equal(matchesGradeBand("Class 12", "11-12"), true);
  assert.equal(matchesGradeBand("Class 12", "1-5"), false);
  assert.equal(matchesGradeBand("Competitive Olympiad", "ALL"), true);
});

test("Webhook URL SSRF validator, secret encryption, and HMAC signatures work", () => {
  assert.equal(
    validateSafeWebhookUrl("https://hooks.example.com/edupulse").valid,
    true
  );
  assert.equal(
    validateSafeWebhookUrl("https://127.0.0.1/hook", { allowLocalhost: false }).valid,
    false
  );
  assert.equal(
    validateSafeWebhookUrl("https://169.254.169.254/latest/meta-data", {
      allowLocalhost: false,
    }).valid,
    false
  );
  assert.equal(
    validateSafeWebhookUrl("https://192.168.1.10/webhook", {
      allowLocalhost: false,
    }).valid,
    false
  );
  assert.equal(
    validateSafeWebhookUrl("http://hooks.example.com/hook", {
      allowLocalhost: false,
    }).valid,
    false
  );

  const secret = "whsec_test_secret_123";
  const encrypted = encryptWebhookSecret(secret);
  assert.notEqual(encrypted, secret);
  assert.equal(decryptWebhookSecret(encrypted), secret);

  const body = JSON.stringify({ event: "test.submitted", score: 92 });
  const sig = signWebhookPayload(secret, 1700000000, body);
  const expectedHex = crypto
    .createHmac("sha256", secret)
    .update(`1700000000.${body}`)
    .digest("hex");
  assert.equal(sig, `t=1700000000,v1=${expectedHex}`);
});

test("PDF certificate generator returns valid PDF-1.4 payload", () => {
  const buf = buildCertificatePdf({
    organizationName: "Apex Academy",
    studentName: "Aarav Mehta",
    enrollmentNumber: "STU261001",
    achievementTitle: "Completed Course: Class 10 CBSE",
    subtitle: "Completed all published study materials",
    scoreSummary: "100% Completion",
    issuedDate: "Dec 16, 2026",
    verificationCode: "CLS-1001",
  });
  const text = buf.toString("utf8");
  assert.equal(text.startsWith("%PDF-1.4\n"), true);
  assert.equal(text.endsWith("%%EOF\n"), true);
  assert.equal(text.includes("Aarav Mehta"), true);
  assert.equal(text.includes("APEX ACADEMY"), true);
  assert.equal(text.includes("CLS-1001"), true);
});

test("Cookie consent serialization, SaaS plan limits, i18n, and contact links", () => {
  const serialized = serializeCookieConsent({
    essential: true,
    analytics: false,
    updatedAt: "2026-12-16T00:00:00.000Z",
  });
  const parsed = parseCookieConsent(serialized);
  assert.equal(parsed?.essential, true);
  assert.equal(parsed?.analytics, false);
  assert.equal(parseCookieConsent("not-json"), null);

  assert.equal(getPlanCapabilities("FREE").maxStudents, 500);
  assert.equal(getPlanCapabilities("PRO").maxStudents, 2000);
  assert.equal(getPlanCapabilities("ENTERPRISE").dailyAiRequests, 2500);

  assert.equal(normalizeLocale("hi"), "hi");
  assert.equal(normalizeLocale("unknown"), "en");
  assert.ok(UI_TRANSLATIONS.hi.courses.length > 0);

  assert.equal(translateNavTitle("hi", "Overview"), "अवलोकन");
  assert.equal(translateNavTitle("hi", "AI Content Studio"), "एआई सामग्री स्टूडियो");
  assert.equal(translateNavTitle("hi", "UnknownRoute"), "UnknownRoute");
  assert.equal(translateNavGroup("hi", "Academics"), "अकादमिक");
  assert.equal(translateStatus("hi", "ACTIVE"), "सक्रिय");
  assert.equal(translateStatus("hi", "Needs Review"), "समीक्षा आवश्यक");
  assert.equal(
    translatePortalMessage("hi", "welcomeBackName", { name: "Aarav" }),
    "वापसी पर स्वागत है, Aarav"
  );
  assert.equal(
    translatePortalMessage("hi", "missing.key", undefined, "Fallback English"),
    "Fallback English"
  );

  assert.equal(formatTelHref("+91 98111-22233"), "tel:+919811122233");
  assert.ok(
    formatSmsHref("+91 98111-22233", "Hello")?.startsWith("sms:+919811122233?body=")
  );
  assert.ok(
    formatWhatsAppInquiryHref("+91 98111 22233", "Test")?.startsWith(
      "https://wa.me/919811122233?text="
    )
  );
  assert.equal(formatTelHref("9128753899"), "tel:9128753899");
  assert.ok(
    formatWhatsAppInquiryHref("9128753899", "Hi")?.startsWith(
      "https://wa.me/919128753899?text="
    )
  );
});

test("Chapter revision confidence validator & enrollment map handle mixed entries safely", () => {
  assert.equal(isValidRevisionConfidence("NEEDS_REVISION"), true);
  assert.equal(isValidRevisionConfidence("PRACTICED"), true);
  assert.equal(isValidRevisionConfidence("MASTERED"), true);
  assert.equal(isValidRevisionConfidence("INVALID"), false);

  const map = buildChapterConfidenceMap([
    { chapterId: "ch-1", status: "MASTERED" },
    { chapterId: "ch-2", status: "NEEDS_REVISION" },
    { chapterId: "ch-3", status: "UNKNOWN" },
    { chapterId: null, status: "PRACTICED" },
  ]);
  assert.deepEqual(map, {
    "ch-1": "MASTERED",
    "ch-2": "NEEDS_REVISION",
  });
});
