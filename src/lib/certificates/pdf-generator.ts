export interface CertificatePayload {
  organizationName: string;
  studentName: string;
  enrollmentNumber?: string;
  achievementTitle: string;
  subtitle: string;
  scoreSummary: string;
  issuedDate: string;
  verificationCode: string;
}

function escapePdfText(value: string): string {
  return value
    .replace(/[^\x20-\x7e]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

/**
 * Builds a framed landscape PDF-1.4 certificate buffer (792x612 pt) without
 * requiring native binaries or Puppeteer dependencies.
 */
export function buildCertificatePdf(payload: CertificatePayload): Buffer {
  const esc = escapePdfText;

  const streamCommands = [
    // Outer & inner decorative frame borders
    "0.145 0.388 0.922 RG",
    "4 w",
    "28 28 736 556 re S",
    "0.58 0.64 0.72 RG",
    "1 w",
    "40 40 712 532 re S",

    // Header organization banner
    "BT",
    "/F1 13 Tf",
    "0.145 0.388 0.922 rg",
    `64 520 Td (${esc(payload.organizationName.toUpperCase())}) Tj`,
    "ET",

    // Certificate Title
    "BT",
    "/F1 30 Tf",
    "0.06 0.09 0.16 rg",
    "64 460 Td (CERTIFICATE OF ACHIEVEMENT) Tj",
    "ET",

    // Recipient intro & Name
    "BT",
    "/F1 13 Tf",
    "0.39 0.45 0.55 rg",
    "64 405 Td (This proudly certifies that) Tj",
    "ET",

    "BT",
    "/F1 26 Tf",
    "0.145 0.388 0.922 rg",
    `64 365 Td (${esc(payload.studentName)}) Tj`,
    "ET",

    ...(payload.enrollmentNumber
      ? [
          "BT",
          "/F1 11 Tf",
          "0.39 0.45 0.55 rg",
          `64 340 Td (Enrollment ID: ${esc(payload.enrollmentNumber)}) Tj`,
          "ET",
        ]
      : []),

    // Achievement Summary
    "BT",
    "/F1 14 Tf",
    "0.06 0.09 0.16 rg",
    `64 290 Td (${esc(payload.achievementTitle)}) Tj`,
    "0 -24 Td",
    "/F1 12 Tf",
    "0.25 0.33 0.44 rg",
    `(${esc(payload.subtitle)}) Tj`,
    "0 -24 Td",
    "/F1 13 Tf",
    "0.02 0.59 0.41 rg",
    `(${esc(payload.scoreSummary)}) Tj`,
    "ET",

    // Footer metadata line
    "0.85 0.88 0.92 RG",
    "1 w",
    "64 140 m 728 140 l S",
    "BT",
    "/F1 11 Tf",
    "0.39 0.45 0.55 rg",
    `64 110 Td (Issued On: ${esc(payload.issuedDate)}) Tj`,
    `380 0 Td (Verification Code: ${esc(payload.verificationCode)}) Tj`,
    "ET",
  ];

  const streamContent = streamCommands.join("\n");
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, "utf8");
}
