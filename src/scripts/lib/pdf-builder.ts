import { pdfFileExists, saveUploadedFile } from "@/lib/storage";

export interface PdfSection {
  heading: string;
  lines: string[];
}

/**
 * Normalizes UTF-8 text into safe Type1 WinAnsi/ASCII characters for standalone
 * generated PDF streams while keeping mathematical & curriculum notation legible.
 */
function sanitizePdfAscii(input: string): string {
  const replacements: Array<[RegExp, string]> = [
    [/[\u2018\u2019\u201A\u201B]/g, "'"],
    [/[\u201C\u201D\u201E\u201F]/g, '"'],
    [/[\u2013\u2014\u2212]/g, "-"],
    [/\u2026/g, "..."],
    [/\u00D7/g, "x"],
    [/\u00F7/g, "/"],
    [/\u2264/g, "<="],
    [/\u2265/g, ">="],
    [/\u2260/g, "!="],
    [/\u2248/g, "~="],
    [/\u221E/g, "infinity"],
    [/\u221A/g, "sqrt"],
    [/\u03C0/g, "pi"],
    [/\u03B8/g, "theta"],
    [/\u03B1/g, "alpha"],
    [/\u03B2/g, "beta"],
    [/\u03B3/g, "gamma"],
    [/\u0394/g, "Delta"],
    [/\u03A9/g, "Ohm"],
    [/\u00B0/g, " deg"],
    [/\u00B2/g, "^2"],
    [/\u00B3/g, "^3"],
    [/\u2070/g, "^0"],
    [/\u00B9/g, "^1"],
    [/\u2081/g, "_1"],
    [/\u2082/g, "_2"],
    [/\u2083/g, "_3"],
    [/\u2192/g, "->"],
    [/\u21D2/g, "=>"],
    [/\u20B9/g, "Rs."],
    [/\u2022/g, "-"],
  ];

  let out = input;
  for (const [pattern, target] of replacements) {
    out = out.replace(pattern, target);
  }
  return out
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapePdfLiteral(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapTextLines(text: string, maxChars: number): string[] {
  const clean = sanitizePdfAscii(text);
  if (!clean) return [""];
  if (clean.length <= maxChars) return [clean];

  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PdfTextLine {
  text: string;
  kind: "title" | "subtitle" | "heading" | "body" | "spacer";
}

/**
 * Generates a multi-page PDF 1.4 buffer with wrapped headings, body lines, and page footers.
 */
export function buildMultiPageStudyPdf(
  title: string,
  subtitle: string,
  sections: PdfSection[]
): Buffer {
  const layoutLines: PdfTextLine[] = [];

  for (const line of wrapTextLines(title, 54)) {
    layoutLines.push({ text: line, kind: "title" });
  }
  if (subtitle.trim()) {
    for (const line of wrapTextLines(subtitle, 76)) {
      layoutLines.push({ text: line, kind: "subtitle" });
    }
  }
  layoutLines.push({ text: "", kind: "spacer" });

  for (const sec of sections) {
    layoutLines.push({ text: "", kind: "spacer" });
    for (const hLine of wrapTextLines(sec.heading, 66)) {
      layoutLines.push({ text: hLine, kind: "heading" });
    }
    for (const rawLine of sec.lines) {
      for (const bLine of wrapTextLines(rawLine, 82)) {
        layoutLines.push({ text: bLine, kind: "body" });
      }
    }
  }

  // Paginate onto US Letter (612 x 792) with ~40 body-equivalent lines per page
  const pages: PdfTextLine[][] = [];
  let currentPage: PdfTextLine[] = [];
  let yCursor = 744;

  const lineAdvance = (kind: PdfTextLine["kind"]): number => {
    switch (kind) {
      case "title":
        return 22;
      case "subtitle":
        return 16;
      case "heading":
        return 18;
      case "body":
        return 15;
      case "spacer":
        return 9;
    }
  };

  for (const item of layoutLines) {
    const cost = lineAdvance(item.kind);
    if (yCursor - cost < 58 && currentPage.length > 0) {
      pages.push(currentPage);
      currentPage = [];
      yCursor = 744;
    }
    currentPage.push(item);
    yCursor -= cost;
  }
  if (currentPage.length > 0) {
    pages.push(currentPage);
  }
  if (pages.length === 0) {
    pages.push([{ text: sanitizePdfAscii(title) || "Study Guide", kind: "title" }]);
  }

  // Build PDF objects:
  // 1: Catalog, 2: Pages, 3: Helvetica Regular, 4: Helvetica-Bold
  // Then per page i (0..N-1): Page object (5 + 2*i), Content stream (6 + 2*i)
  const objects: string[] = [];
  const totalPages = pages.length;
  const pageObjectIds: number[] = [];

  for (let i = 0; i < totalPages; i++) {
    pageObjectIds.push(5 + i * 2);
  }

  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjectIds
      .map((id) => `${id} 0 R`)
      .join(" ")}] /Count ${totalPages} >>\nendobj\n`
  );
  objects.push(
    "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  );
  objects.push(
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n"
  );

  for (let i = 0; i < totalPages; i++) {
    const pageObjId = 5 + i * 2;
    const contentObjId = 6 + i * 2;
    const pageLines = pages[i];

    const cmds: string[] = [];
    let y = 744;

    for (const line of pageLines) {
      if (line.kind === "spacer") {
        y -= lineAdvance("spacer");
        continue;
      }

      const font =
        line.kind === "title" || line.kind === "heading" ? "/F2" : "/F1";
      const size =
        line.kind === "title"
          ? 16
          : line.kind === "heading"
          ? 12
          : line.kind === "subtitle"
          ? 11
          : 10.5;

      cmds.push("BT");
      cmds.push(`${font} ${size} Tf`);
      cmds.push(`50 ${y} Td`);
      cmds.push(`(${escapePdfLiteral(line.text)}) Tj`);
      cmds.push("ET");
      y -= lineAdvance(line.kind);
    }

    // Footer with page numbering
    cmds.push("BT");
    cmds.push("/F1 9 Tf");
    cmds.push("50 32 Td");
    cmds.push(
      `(${escapePdfLiteral(
        `EduPulse NCERT Study Companion | Page ${i + 1} of ${totalPages}`
      )}) Tj`
    );
    cmds.push("ET");

    const stream = cmds.join("\n");
    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentObjId} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> >>\nendobj\n`
    );
    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${Buffer.byteLength(
        stream,
        "utf8"
      )} >>\nstream\n${stream}\nendstream\nendobj\n`
    );
  }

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

/**
 * Ensures a generated study PDF exists in Filebase storage without re-uploading existing files.
 */
export async function ensureCloudPdf(options: {
  category: "notes" | "books";
  fileName: string;
  title: string;
  subtitle: string;
  sections: PdfSection[];
  existingFileKey?: string;
  organizationSlug?: string;
}) {
  if (
    options.existingFileKey &&
    (await pdfFileExists(options.existingFileKey))
  ) {
    return null;
  }

  const buffer = buildMultiPageStudyPdf(
    options.title,
    options.subtitle,
    options.sections
  );
  try {
    const meta = await saveUploadedFile(buffer, {
      category: options.category,
      originalName: options.fileName,
      mimeType: "application/pdf",
      organizationSlug: options.organizationSlug,
    });
    return { ...meta, uploaded: true };
  } catch (error) {
    console.warn(
      `[seed] Could not upload ${options.fileName} to Filebase; recording fallback metadata.`,
      error instanceof Error ? error.message : error
    );
    const prefix = options.organizationSlug
      ? `orgs/${options.organizationSlug}/${options.category}`
      : options.category;
    return {
      fileKey: `${prefix}/${options.fileName}`,
      fileName: options.fileName,
      mimeType: "application/pdf",
      fileSize: buffer.length,
      uploaded: false,
    };
  }
}
