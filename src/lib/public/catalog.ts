import mongoose from "mongoose";
import { unstable_cache } from "next/cache";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { Test } from "@/models/Test";
import { ENTITY_STATUS, NOTE_TYPES, TEST_STATUS } from "@/constants/roles";
import { sanitizeRichHtml } from "@/lib/utils/sanitize";
import type {
  PublicClassItem,
  PublicClassSamplePreview,
} from "@/types/public-catalog";

function stripStylesAndSanitize(html: string): string {
  return sanitizeRichHtml(html)
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .trim();
}

function buildSafeHtmlExcerpt(
  rawHtml: string,
  maxChars = 1800
): { html: string; isExcerpt: boolean } {
  const cleaned = stripStylesAndSanitize(rawHtml);
  if (!cleaned) {
    return { html: "", isExcerpt: false };
  }
  if (cleaned.length <= maxChars) {
    return { html: cleaned, isExcerpt: false };
  }

  const slice = cleaned.slice(0, maxChars);
  const blockEnds = Array.from(
    slice.matchAll(/<\/(p|ul|ol|h2|h3|h4|table|blockquote)>/gi)
  );
  const lastEnd = blockEnds[blockEnds.length - 1];

  if (lastEnd && typeof lastEnd.index === "number" && lastEnd.index > 160) {
    const candidate = slice.slice(0, lastEnd.index + lastEnd[0].length).trim();
    const openDivs = (candidate.match(/<div\b/gi) || []).length;
    const closeDivs = (candidate.match(/<\/div>/gi) || []).length;
    const closingSuffix =
      openDivs > closeDivs ? "</div>".repeat(openDivs - closeDivs) : "";
    return { html: `${candidate}${closingSuffix}`, isExcerpt: true };
  }

  const plainText = cleaned
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const shortText =
    plainText.length > 650
      ? `${plainText.slice(0, 650).trimEnd()}...`
      : plainText;
  const escaped = shortText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return { html: `<p>${escaped}</p>`, isExcerpt: true };
}

export interface PublicOrgCatalogResult {
  classesData: PublicClassItem[];
  subjectCount: number;
}

/**
 * Loads public class catalog metrics plus 1 safe free sample preview per class
 * (strictly scoped to organizationId + isPublished: true, without exposing
 * full PDFs, file keys, or unpublished resources).
 */
async function queryPublicOrgCatalogUncached(
  organizationId: string
): Promise<PublicOrgCatalogResult> {
  const orgObjectId = new mongoose.Types.ObjectId(organizationId);

  const [
    classes,
    subjects,
    publishedChapters,
    publishedNotesMeta,
    publishedVideosMeta,
    chapterBySubAgg,
    noteByClassAgg,
    videoByClassAgg,
    bookByClassAgg,
    testByClassAgg,
  ] = await Promise.all([
    ClassModel.find({
      organizationId,
      status: ENTITY_STATUS.ACTIVE,
    })
      .sort({ order: 1, createdAt: -1 })
      .lean(),
    Subject.find({
      organizationId,
      status: ENTITY_STATUS.ACTIVE,
    })
      .sort({ order: 1, name: 1 })
      .lean(),
    Chapter.find({
      organizationId,
      isPublished: true,
    })
      .select("_id title description order classId subjectId")
      .sort({ order: 1, createdAt: 1 })
      .lean(),
    Note.find({
      organizationId,
      isPublished: true,
    })
      .select("_id title description type classId subjectId chapterId createdAt")
      .sort({ type: 1, createdAt: 1 })
      .lean(),
    Video.find({
      organizationId,
      isPublished: true,
    })
      .select(
        "_id title description youtubeVideoId duration classId subjectId chapterId sequence"
      )
      .sort({ sequence: 1, createdAt: 1 })
      .lean(),
    Chapter.aggregate<{ _id: string; count: number }>([
      { $match: { organizationId: orgObjectId, isPublished: true } },
      { $group: { _id: "$subjectId", count: { $sum: 1 } } },
    ]),
    Note.aggregate<{ _id: string; count: number }>([
      { $match: { organizationId: orgObjectId, isPublished: true } },
      { $group: { _id: "$classId", count: { $sum: 1 } } },
    ]),
    Video.aggregate<{ _id: string; count: number }>([
      { $match: { organizationId: orgObjectId, isPublished: true } },
      { $group: { _id: "$classId", count: { $sum: 1 } } },
    ]),
    Book.aggregate<{ _id: string; count: number }>([
      { $match: { organizationId: orgObjectId, isPublished: true } },
      { $group: { _id: "$classId", count: { $sum: 1 } } },
    ]),
    Test.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: orgObjectId,
          status: TEST_STATUS.PUBLISHED,
        },
      },
      { $group: { _id: "$classId", count: { $sum: 1 } } },
    ]),
  ]);

  const subChapterMap = new Map(
    chapterBySubAgg.map((r) => [r._id.toString(), r.count])
  );
  const noteMap = new Map(
    noteByClassAgg.map((r) => [r._id.toString(), r.count])
  );
  const videoMap = new Map(
    videoByClassAgg.map((r) => [r._id.toString(), r.count])
  );
  const bookMap = new Map(
    bookByClassAgg.map((r) => [r._id.toString(), r.count])
  );
  const testMap = new Map(
    testByClassAgg.map((r) => [r._id.toString(), r.count])
  );

  const subjectNameMap = new Map(
    subjects.map((s) => [s._id.toString(), s.name])
  );
  const chapterMap = new Map(
    publishedChapters.map((ch) => [ch._id.toString(), ch])
  );

  const firstChapterByClass = new Map<
    string,
    (typeof publishedChapters)[number]
  >();
  for (const ch of publishedChapters) {
    const cid = ch.classId.toString();
    if (!firstChapterByClass.has(cid)) {
      firstChapterByClass.set(cid, ch);
    }
  }

  const notesByClass = new Map<string, (typeof publishedNotesMeta)>();
  for (const note of publishedNotesMeta) {
    const cid = note.classId.toString();
    const list = notesByClass.get(cid) ?? [];
    list.push(note);
    notesByClass.set(cid, list);
  }

  const videosByClass = new Map<string, (typeof publishedVideosMeta)>();
  for (const video of publishedVideosMeta) {
    const cid = video.classId.toString();
    const list = videosByClass.get(cid) ?? [];
    list.push(video);
    videosByClass.set(cid, list);
  }

  // Pick 1 best sample note & 1 sample video per class
  const chosenPerClass = new Map<
    string,
    {
      note?: (typeof publishedNotesMeta)[number];
      video?: (typeof publishedVideosMeta)[number];
      chapter?: (typeof publishedChapters)[number];
    }
  >();
  const sampleHtmlNoteIds: mongoose.Types.ObjectId[] = [];

  for (const cls of classes) {
    const cid = cls._id.toString();
    const clsNotes = notesByClass.get(cid) ?? [];
    const clsVideos = videosByClass.get(cid) ?? [];

    // Prefer an HTML note whose chapter is published; fall back to first HTML note or PDF metadata
    const sampleNote =
      clsNotes.find(
        (n) =>
          n.type === NOTE_TYPES.HTML && chapterMap.has(n.chapterId.toString())
      ) ||
      clsNotes.find((n) => n.type === NOTE_TYPES.HTML) ||
      clsNotes[0];

    const sampleVideo =
      (sampleNote
        ? clsVideos.find(
            (v) => v.chapterId.toString() === sampleNote.chapterId.toString()
          )
        : undefined) || clsVideos[0];

    const sampleChapter =
      (sampleNote ? chapterMap.get(sampleNote.chapterId.toString()) : undefined) ||
      (sampleVideo
        ? chapterMap.get(sampleVideo.chapterId.toString())
        : undefined) ||
      firstChapterByClass.get(cid);

    if (sampleNote && sampleNote.type === NOTE_TYPES.HTML) {
      sampleHtmlNoteIds.push(new mongoose.Types.ObjectId(sampleNote._id));
    }

    if (sampleNote || sampleVideo || sampleChapter) {
      chosenPerClass.set(cid, {
        note: sampleNote,
        video: sampleVideo,
        chapter: sampleChapter,
      });
    }
  }

  const htmlExcerptMap = new Map<
    string,
    { html: string; isExcerpt: boolean }
  >();
  if (sampleHtmlNoteIds.length > 0) {
    const noteSlices = await Note.aggregate<{
      _id: mongoose.Types.ObjectId;
      htmlPreview: string;
      totalLength: number;
    }>([
      {
        $match: {
          _id: { $in: sampleHtmlNoteIds },
          organizationId: orgObjectId,
          isPublished: true,
        },
      },
      {
        $project: {
          _id: 1,
          htmlPreview: { $substrCP: [{ $ifNull: ["$htmlContent", ""] }, 0, 3200] },
          totalLength: { $strLenCP: { $ifNull: ["$htmlContent", ""] } },
        },
      },
    ]);

    for (const row of noteSlices) {
      const built = buildSafeHtmlExcerpt(row.htmlPreview || "", 1800);
      htmlExcerptMap.set(row._id.toString(), {
        html: built.html,
        isExcerpt: built.isExcerpt || row.totalLength > built.html.length,
      });
    }
  }

  const byClass = new Map<
    string,
    Array<{ _id: string; name: string; chapterCount: number }>
  >();
  for (const s of subjects) {
    const cid = s.classId.toString();
    const sid = s._id.toString();
    const arr = byClass.get(cid) ?? [];
    arr.push({
      _id: sid,
      name: s.name,
      chapterCount: subChapterMap.get(sid) ?? 0,
    });
    byClass.set(cid, arr);
  }

  const classesData: PublicClassItem[] = classes.map((c) => {
    const cid = c._id.toString();
    const clsSubjects = byClass.get(cid) ?? [];
    const chosen = chosenPerClass.get(cid);

    let samplePreview: PublicClassSamplePreview | undefined;
    if (chosen) {
      const chapter = chosen.chapter;
      const subjectIdStr =
        chosen.note?.subjectId.toString() ||
        chosen.video?.subjectId.toString() ||
        chapter?.subjectId.toString();
      const subjectName = subjectIdStr
        ? subjectNameMap.get(subjectIdStr)
        : undefined;

      const htmlPreview = chosen.note
        ? htmlExcerptMap.get(chosen.note._id.toString())
        : undefined;

      samplePreview = {
        chapterTitle: chapter?.title || `${c.name} Sample Module`,
        chapterDescription: chapter?.description || undefined,
        subjectName,
        note: chosen.note
          ? {
              title: chosen.note.title,
              description: chosen.note.description || "",
              type: chosen.note.type === NOTE_TYPES.PDF ? "PDF" : "HTML",
              excerptHtml: htmlPreview?.html,
              isExcerpt:
                chosen.note.type === NOTE_TYPES.PDF
                  ? true
                  : (htmlPreview?.isExcerpt ?? true),
            }
          : undefined,
        video: chosen.video
          ? {
              title: chosen.video.title,
              description: chosen.video.description || "",
              youtubeVideoId: chosen.video.youtubeVideoId,
              duration: chosen.video.duration || undefined,
            }
          : undefined,
      };
    }

    return {
      _id: cid,
      name: c.name,
      description: c.description,
      thumbnail: (c as { thumbnail?: string }).thumbnail,
      subjects: clsSubjects,
      chapterCount: clsSubjects.reduce((acc, s) => acc + s.chapterCount, 0),
      noteCount: noteMap.get(cid) ?? 0,
      videoCount: videoMap.get(cid) ?? 0,
      bookCount: bookMap.get(cid) ?? 0,
      testCount: testMap.get(cid) ?? 0,
      samplePreview,
    };
  });

  return {
    classesData,
    subjectCount: subjects.length,
  };
}

/**
 * Loads public class catalog metrics + safe sample preview per class with strict
 * per-organization cache isolation (60s TTL) and graceful script fallback.
 */
export async function fetchPublicOrgCatalog(
  organizationId: string
): Promise<PublicOrgCatalogResult> {
  try {
    const cached = unstable_cache(
      async (orgId: string) => queryPublicOrgCatalogUncached(orgId),
      ["public-org-catalog", organizationId],
      {
        revalidate: 60,
        tags: ["public-catalog", `org-catalog:${organizationId}`],
      }
    );
    return await cached(organizationId);
  } catch {
    return queryPublicOrgCatalogUncached(organizationId);
  }
}
