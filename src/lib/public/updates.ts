import { unstable_cache } from "next/cache";
import { ensureModelsRegistered } from "@/models";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { Test } from "@/models/Test";
import { TEST_STATUS } from "@/constants/roles";

export interface PublicSyllabusUpdateItem {
  id: string;
  kind: "CHAPTER" | "NOTE" | "VIDEO" | "BOOK" | "TEST";
  title: string;
  subtitle: string;
  classId?: string;
  className?: string;
  subjectName?: string;
  updatedAt: string;
}

async function querySyllabusUpdatesUncached(
  organizationId: string,
  limit: number
): Promise<PublicSyllabusUpdateItem[]> {
  ensureModelsRegistered();
  const perKindLimit = Math.max(3, Math.ceil(limit / 2));

  const [chapters, notes, videos, books, tests] = await Promise.all([
    Chapter.find({ organizationId, isPublished: true })
      .sort({ updatedAt: -1 })
      .limit(perKindLimit)
      .populate("classId", "name")
      .populate("subjectId", "name")
      .select("_id title classId subjectId updatedAt")
      .lean(),
    Note.find({ organizationId, isPublished: true })
      .sort({ updatedAt: -1 })
      .limit(perKindLimit)
      .populate("classId", "name")
      .populate("subjectId", "name")
      .select("_id title type classId subjectId updatedAt")
      .lean(),
    Video.find({ organizationId, isPublished: true })
      .sort({ updatedAt: -1 })
      .limit(perKindLimit)
      .populate("classId", "name")
      .populate("subjectId", "name")
      .select("_id title duration classId subjectId updatedAt")
      .lean(),
    Book.find({ organizationId, isPublished: true })
      .sort({ updatedAt: -1 })
      .limit(perKindLimit)
      .populate("classId", "name")
      .populate("subjectId", "name")
      .select("_id title author classId subjectId updatedAt")
      .lean(),
    Test.find({ organizationId, status: TEST_STATUS.PUBLISHED })
      .sort({ updatedAt: -1 })
      .limit(perKindLimit)
      .populate("classId", "name")
      .populate("subjectId", "name")
      .select("_id title durationMinutes classId subjectId updatedAt")
      .lean(),
  ]);

  const extractRef = (
    ref: unknown
  ): { id?: string; name?: string } => {
    if (!ref || typeof ref !== "object") return {};
    const obj = ref as { _id?: { toString(): string }; name?: string };
    return {
      id: obj._id?.toString(),
      name: obj.name,
    };
  };

  const items: PublicSyllabusUpdateItem[] = [];

  for (const ch of chapters) {
    const cls = extractRef(ch.classId);
    const sub = extractRef(ch.subjectId);
    items.push({
      id: `ch-${ch._id.toString()}`,
      kind: "CHAPTER",
      title: ch.title,
      subtitle: [cls.name, sub.name, "Chapter Published"].filter(Boolean).join(" · "),
      classId: cls.id,
      className: cls.name,
      subjectName: sub.name,
      updatedAt: new Date(ch.updatedAt).toISOString(),
    });
  }

  for (const n of notes) {
    const cls = extractRef(n.classId);
    const sub = extractRef(n.subjectId);
    items.push({
      id: `note-${n._id.toString()}`,
      kind: "NOTE",
      title: n.title,
      subtitle: [cls.name, sub.name, `${n.type} Study Note`].filter(Boolean).join(" · "),
      classId: cls.id,
      className: cls.name,
      subjectName: sub.name,
      updatedAt: new Date(n.updatedAt).toISOString(),
    });
  }

  for (const v of videos) {
    const cls = extractRef(v.classId);
    const sub = extractRef(v.subjectId);
    items.push({
      id: `vid-${v._id.toString()}`,
      kind: "VIDEO",
      title: v.title,
      subtitle: [cls.name, sub.name, v.duration ? `Video (${v.duration})` : "Video Lecture"]
        .filter(Boolean)
        .join(" · "),
      classId: cls.id,
      className: cls.name,
      subjectName: sub.name,
      updatedAt: new Date(v.updatedAt).toISOString(),
    });
  }

  for (const b of books) {
    const cls = extractRef(b.classId);
    const sub = extractRef(b.subjectId);
    items.push({
      id: `book-${b._id.toString()}`,
      kind: "BOOK",
      title: b.title,
      subtitle: [cls.name, sub.name, b.author ? `Book · ${b.author}` : "Reference Book"]
        .filter(Boolean)
        .join(" · "),
      classId: cls.id,
      className: cls.name,
      subjectName: sub.name,
      updatedAt: new Date(b.updatedAt).toISOString(),
    });
  }

  for (const t of tests) {
    const cls = extractRef(t.classId);
    const sub = extractRef(t.subjectId);
    items.push({
      id: `test-${t._id.toString()}`,
      kind: "TEST",
      title: t.title,
      subtitle: [cls.name, sub.name, `Timed Test (${t.durationMinutes}m)`]
        .filter(Boolean)
        .join(" · "),
      classId: cls.id,
      className: cls.name,
      subjectName: sub.name,
      updatedAt: new Date(t.updatedAt).toISOString(),
    });
  }

  items.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  return items.slice(0, limit);
}

export async function fetchPublicSyllabusUpdates(
  organizationId: string,
  limit = 8
): Promise<PublicSyllabusUpdateItem[]> {
  try {
    const cached = unstable_cache(
      async (orgId: string, maxItems: number) =>
        querySyllabusUpdatesUncached(orgId, maxItems),
      ["public-org-updates", organizationId, String(limit)],
      {
        revalidate: 60,
        tags: ["public-updates", `org-updates:${organizationId}`],
      }
    );
    return await cached(organizationId, limit);
  } catch {
    return querySyllabusUpdatesUncached(organizationId, limit);
  }
}
