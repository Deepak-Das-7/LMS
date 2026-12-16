import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { Test } from "@/models/Test";
import { Question } from "@/models/Question";
import { User } from "@/models/User";
import { getEnrolledClassIds, requireOrgContext } from "@/lib/auth/rbac";
import {
  DIFFICULTY_LEVELS,
  ENTITY_STATUS,
  ROLES,
  STAFF_ROLES,
  TEST_STATUS,
} from "@/constants/roles";
import { handleApiError, ok } from "@/lib/utils/api-response";
import { escapeRegex } from "@/lib/utils/sanitize";

export interface GlobalSearchResultItem {
  id: string;
  type:
    | "CLASS"
    | "SUBJECT"
    | "CHAPTER"
    | "NOTE"
    | "VIDEO"
    | "BOOK"
    | "TEST"
    | "QUESTION"
    | "STUDENT";
  title: string;
  subtitle: string;
  href: string;
  badge: string;
  score: number;
}

function rankMatch(title: string, queryLower: string): number {
  const t = title.toLowerCase();
  if (t === queryLower) return 100;
  if (t.startsWith(queryLower)) return 75;
  if (t.includes(queryLower)) return 50;
  return 25;
}

export async function GET(request: Request) {
  try {
    const user = await requireOrgContext();
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() || "";
    const typeFilter = (searchParams.get("type")?.trim() || "ALL").toUpperCase();
    const difficultyFilter = (searchParams.get("difficulty")?.trim() || "").toUpperCase();
    const boardFilter = searchParams.get("board")?.trim() || "";
    const limit = Math.min(25, Math.max(5, Number(searchParams.get("limit") || 18)));

    if (q.length < 2) {
      return ok({ items: [] }, "Enter at least 2 characters to search");
    }

    await connectDB();

    const isStaff = STAFF_ROLES.includes(user.role);
    const rx = new RegExp(escapeRegex(q), "i");
    const boardRx = boardFilter ? new RegExp(escapeRegex(boardFilter), "i") : null;
    const qLower = q.toLowerCase();
    const boardLower = boardFilter.toLowerCase();
    const validDifficulty =
      difficultyFilter === DIFFICULTY_LEVELS.EASY ||
      difficultyFilter === DIFFICULTY_LEVELS.MEDIUM ||
      difficultyFilter === DIFFICULTY_LEVELS.HARD
        ? difficultyFilter
        : null;

    const wants = (t: string) => typeFilter === "ALL" || typeFilter === t;

    const enrolledIds = !isStaff
      ? await getEnrolledClassIds(user.id, user.organizationId)
      : null;

    if (enrolledIds && enrolledIds.length === 0) {
      return ok({ items: [] }, "No enrolled classes to search");
    }

    const classScope = enrolledIds ? { _id: { $in: enrolledIds } } : {};
    const classChildScope = enrolledIds ? { classId: { $in: enrolledIds } } : {};

    const [classes, subjects, chapters, notes, videos, books, tests, questions, students] =
      await Promise.all([
        wants("CLASS")
          ? ClassModel.find({
              organizationId: user.organizationId,
              ...classScope,
              ...(!isStaff ? { status: ENTITY_STATUS.ACTIVE } : {}),
              $or: [{ name: rx }, { description: rx }],
            })
              .select("_id name description")
              .limit(5)
              .lean()
          : Promise.resolve([]),
        wants("SUBJECT")
          ? Subject.find({
              organizationId: user.organizationId,
              ...classChildScope,
              ...(!isStaff ? { status: ENTITY_STATUS.ACTIVE } : {}),
              $or: [{ name: rx }, { description: rx }],
            })
              .populate("classId", "name")
              .select("_id name classId")
              .limit(6)
              .lean()
          : Promise.resolve([]),
        wants("CHAPTER")
          ? Chapter.find({
              organizationId: user.organizationId,
              ...classChildScope,
              ...(!isStaff ? { isPublished: true } : {}),
              $or: [{ title: rx }, { description: rx }],
            })
              .populate("subjectId", "name")
              .select("_id title subjectId")
              .limit(6)
              .lean()
          : Promise.resolve([]),
        wants("NOTE")
          ? Note.find({
              organizationId: user.organizationId,
              ...classChildScope,
              ...(!isStaff ? { isPublished: true } : {}),
              $or: [{ title: rx }, { description: rx }],
            })
              .populate("subjectId", "name")
              .select("_id title description type subjectId")
              .limit(6)
              .lean()
          : Promise.resolve([]),
        wants("VIDEO")
          ? Video.find({
              organizationId: user.organizationId,
              ...classChildScope,
              ...(!isStaff ? { isPublished: true } : {}),
              $or: [{ title: rx }, { description: rx }],
            })
              .populate("subjectId", "name")
              .select("_id title duration chapterId subjectId")
              .limit(5)
              .lean()
          : Promise.resolve([]),
        wants("BOOK")
          ? Book.find({
              organizationId: user.organizationId,
              ...classChildScope,
              ...(!isStaff ? { isPublished: true } : {}),
              $or: [{ title: rx }, { author: rx }, { description: rx }],
            })
              .select("_id title author language description")
              .limit(5)
              .lean()
          : Promise.resolve([]),
        wants("TEST")
          ? Test.find({
              organizationId: user.organizationId,
              ...classChildScope,
              ...(!isStaff ? { status: TEST_STATUS.PUBLISHED } : {}),
              $or: [{ title: rx }, { description: rx }],
            })
              .populate("subjectId", "name")
              .select("_id title durationMinutes subjectId description")
              .limit(5)
              .lean()
          : Promise.resolve([]),
        isStaff && wants("QUESTION")
          ? Question.find({
              organizationId: user.organizationId,
              questionText: rx,
              ...(validDifficulty ? { difficulty: validDifficulty } : {}),
            })
              .select("_id questionText difficulty type")
              .limit(6)
              .lean()
          : Promise.resolve([]),
        isStaff && wants("STUDENT")
          ? User.find({
              organizationId: user.organizationId,
              role: ROLES.STUDENT,
              $or: [{ name: rx }, { email: rx }, { enrollmentNumber: rx }],
            })
              .select("_id name email enrollmentNumber")
              .limit(5)
              .lean()
          : Promise.resolve([]),
      ]);

    const results: GlobalSearchResultItem[] = [];

    for (const c of classes) {
      results.push({
        id: c._id.toString(),
        type: "CLASS",
        title: c.name,
        subtitle: c.description || "Academic class",
        href: isStaff
          ? `/teacher/subjects?classId=${c._id.toString()}`
          : `/student/classes/${c._id.toString()}`,
        badge: "Class",
        score: rankMatch(c.name, qLower) + 5,
      });
    }

    for (const s of subjects) {
      const cName =
        typeof s.classId === "object" && s.classId
          ? (s.classId as { name?: string }).name || ""
          : "";
      results.push({
        id: s._id.toString(),
        type: "SUBJECT",
        title: s.name,
        subtitle: cName || "Subject track",
        href: isStaff
          ? `/teacher/chapters?subjectId=${s._id.toString()}`
          : `/student/subjects/${s._id.toString()}`,
        badge: "Subject",
        score: rankMatch(s.name, qLower) + 4,
      });
    }

    for (const ch of chapters) {
      const sName =
        typeof ch.subjectId === "object" && ch.subjectId
          ? (ch.subjectId as { name?: string }).name || ""
          : "";
      results.push({
        id: ch._id.toString(),
        type: "CHAPTER",
        title: ch.title,
        subtitle: sName || "Chapter",
        href: isStaff
          ? `/teacher/notes?chapterId=${ch._id.toString()}`
          : `/student/chapters/${ch._id.toString()}`,
        badge: "Chapter",
        score: rankMatch(ch.title, qLower) + 3,
      });
    }

    for (const n of notes) {
      const sName =
        typeof n.subjectId === "object" && n.subjectId
          ? (n.subjectId as { name?: string }).name || ""
          : "";
      results.push({
        id: n._id.toString(),
        type: "NOTE",
        title: n.title,
        subtitle: `${n.type}${sName ? ` · ${sName}` : ""}`,
        href: isStaff
          ? `/teacher/notes?search=${encodeURIComponent(n.title)}`
          : `/student/notes/${n._id.toString()}`,
        badge: `${n.type} Note`,
        score: rankMatch(n.title, qLower) + 2,
      });
    }

    for (const v of videos) {
      const sName =
        typeof v.subjectId === "object" && v.subjectId
          ? (v.subjectId as { name?: string }).name || ""
          : "";
      results.push({
        id: v._id.toString(),
        type: "VIDEO",
        title: v.title,
        subtitle: [sName, v.duration].filter(Boolean).join(" · ") || "Video lecture",
        href: isStaff
          ? `/teacher/videos?search=${encodeURIComponent(v.title)}`
          : `/student/videos?${v.chapterId ? `chapterId=${v.chapterId.toString()}&` : ""}videoId=${v._id.toString()}`,
        badge: "Video",
        score: rankMatch(v.title, qLower) + 2,
      });
    }

    for (const b of books) {
      results.push({
        id: b._id.toString(),
        type: "BOOK",
        title: b.title,
        subtitle: `${b.author} · ${b.language}`,
        href: isStaff
          ? `/teacher/books?search=${encodeURIComponent(b.title)}`
          : `/student/books`,
        badge: "Book",
        score: rankMatch(b.title, qLower) + 1,
      });
    }

    for (const t of tests) {
      const sName =
        typeof t.subjectId === "object" && t.subjectId
          ? (t.subjectId as { name?: string }).name || ""
          : "";
      results.push({
        id: t._id.toString(),
        type: "TEST",
        title: t.title,
        subtitle: `${t.durationMinutes} mins${sName ? ` · ${sName}` : ""}`,
        href: isStaff
          ? `/teacher/tests?search=${encodeURIComponent(t.title)}`
          : `/student/tests/${t._id.toString()}`,
        badge: "Test",
        score: rankMatch(t.title, qLower) + 3,
      });
    }

    for (const qItem of questions) {
      results.push({
        id: qItem._id.toString(),
        type: "QUESTION",
        title: qItem.questionText.slice(0, 90),
        subtitle: `${qItem.type} · ${qItem.difficulty}`,
        href: `/teacher/questions?search=${encodeURIComponent(qItem.questionText.slice(0, 30))}`,
        badge: "Question",
        score: rankMatch(qItem.questionText, qLower),
      });
    }

    for (const stu of students) {
      results.push({
        id: stu._id.toString(),
        type: "STUDENT",
        title: stu.name,
        subtitle: stu.enrollmentNumber
          ? `${stu.email} · #${stu.enrollmentNumber}`
          : stu.email,
        href: `/teacher/students/${stu._id.toString()}`,
        badge: "Student",
        score: rankMatch(stu.name, qLower) + 4,
      });
    }

    const boosted = results.map((item) => {
      let score = item.score;
      if (boardRx && boardLower) {
        if (boardRx.test(item.title) || boardRx.test(item.subtitle)) {
          score += 20;
        }
      }
      return { ...item, score };
    });

    boosted.sort((a, b) => b.score - a.score);

    return ok(
      { items: boosted.slice(0, limit) },
      "Search completed successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
