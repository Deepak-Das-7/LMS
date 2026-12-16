import type { Metadata } from "next";
import mongoose from "mongoose";
import Link from "next/link";
import { Building2, GraduationCap, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  PublicCoursesCatalog,
  type PublicClassItem,
} from "@/components/public/public-courses-catalog";
import { getActiveSessionUser } from "@/lib/auth/rbac";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Book } from "@/models/Book";
import { Test } from "@/models/Test";
import { ENTITY_STATUS, TEST_STATUS } from "@/constants/roles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Courses & Classes",
  description:
    "Browse active classes, subjects, published study chapters, notes, video lectures, books, and online test series across organizations.",
  alternates: { canonical: "/courses" },
  openGraph: {
    type: "website",
    url: "/courses",
    title: "Courses & Classes | EduPulse LMS",
    description:
      "Explore organized curriculum catalogs by class and subject with digital notes, videos, and assessments.",
  },
};

export default async function CoursesPage() {
  let classesData: PublicClassItem[] = [];
  let orgName = "";
  let orgSlug = "";
  let allowSelfRegistration = true;
  const sessionUser = await getActiveSessionUser().catch(() => null);

  try {
    await connectDB();
    const org = await resolvePublicOrganization();
    if (org) {
      orgName = org.name;
      orgSlug = org.slug;
      allowSelfRegistration = org.settings.allowSelfRegistration;
      const orgObjectId = new mongoose.Types.ObjectId(org.id);

      const [
        classes,
        subjects,
        chapterBySubAgg,
        noteByClassAgg,
        videoByClassAgg,
        bookByClassAgg,
        testByClassAgg,
      ] = await Promise.all([
        ClassModel.find({
          organizationId: org.id,
          status: ENTITY_STATUS.ACTIVE,
        })
          .sort({ order: 1, createdAt: -1 })
          .lean(),
        Subject.find({
          organizationId: org.id,
          status: ENTITY_STATUS.ACTIVE,
        })
          .sort({ order: 1, name: 1 })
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

      classesData = classes.map((c) => {
        const cid = c._id.toString();
        const clsSubjects = byClass.get(cid) ?? [];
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
        };
      });
    }
  } catch {
    classesData = [];
  }

  return (
    <div className="mx-auto max-w-7xl xl:max-w-[1400px] px-3 py-5 md:px-6 md:py-12 lg:px-8 space-y-4 md:space-y-8">
      <div className="flex items-start justify-between gap-2 md:items-end">
        <div className="min-w-0 space-y-1">
          {orgName ? (
            <Badge variant="outline" className="gap-1">
              <Building2 className="h-3 w-3 text-primary" />
              {orgName}
            </Badge>
          ) : null}
          <h1 className="text-xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
            <GraduationCap className="h-5 w-5 md:hidden text-primary shrink-0" />
            <span className="truncate">Courses &amp; Curriculum Catalog</span>
          </h1>
          <p className="text-xs md:text-base line-clamp-1 md:line-clamp-none text-muted-foreground">
            Explore all active academic classes, syllabus subjects, chapters, and study resources.
          </p>
        </div>
        {allowSelfRegistration && !sessionUser ? (
          <Button asChild className="shrink-0">
            <Link href={orgSlug ? `/register?org=${encodeURIComponent(orgSlug)}` : "/register"}>
              <UserPlus className="h-4 w-4 md:hidden" />
              <span className="md:hidden">Register</span>
              <span className="hidden md:inline">Register as Student</span>
            </Link>
          </Button>
        ) : null}
      </div>

      <PublicCoursesCatalog
        classesData={classesData}
        orgSlug={orgSlug}
        allowSelfRegistration={allowSelfRegistration}
        isSignedIn={Boolean(sessionUser)}
      />
    </div>
  );
}
