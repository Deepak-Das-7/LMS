export function sanitizeDialNumber(phone?: string | null): string {
  if (!phone) return "";
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned.length >= 6 ? cleaned : "";
}

export function formatTelHref(phone?: string | null): string | null {
  const dial = sanitizeDialNumber(phone);
  return dial ? `tel:${dial}` : null;
}

export function formatSmsHref(
  phone?: string | null,
  body?: string
): string | null {
  const dial = sanitizeDialNumber(phone);
  if (!dial) return null;
  if (!body?.trim()) return `sms:${dial}`;
  return `sms:${dial}?body=${encodeURIComponent(body.trim())}`;
}

export function formatWhatsAppInquiryHref(
  phone?: string | null,
  message?: string
): string {
  let digits = sanitizeDialNumber(phone).replace(/^\+/, "");
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    digits = `91${digits}`;
  }
  const text = encodeURIComponent(
    message?.trim() || "Hello! I have an admission / course inquiry."
  );
  if (digits.length >= 8) {
    return `https://wa.me/${digits}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}
