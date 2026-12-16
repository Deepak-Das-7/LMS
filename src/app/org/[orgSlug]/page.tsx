import type { Metadata } from "next";
import mongoose from "mongoose";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ClipboardCheck,
  GraduationCap,
  Layers,
  LogIn,
  Mail,
  MapPin,
  UserPlus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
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
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ orgSlug: string }>;
}): Promise<Metadata> {
  const { orgSlug } = await props.params;
  const fallbackCanonical = `/org/${encodeURIComponent(orgSlug)}`;

  try {
    const org = await resolvePublicOrganization({
      orgSlug,
      fallbackToFirstActive: false,
    });
    if (!org) {
      return {
        title: "Organization Not Found",
        alternates: { canonical: fallbackCanonical },
      };
    }

    const title = `${org.name} Learning Portal`;
    const description = `Explore structured classes, chapter notes, video lectures, books, and online test series at ${org.name} on ${siteConfig.name}.`;
    const canonical = `/org/${encodeURIComponent(org.slug)}`;

    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        type: "website",
        url: canonical,
        title,
        description,
        siteName: org.name,
        ...(org.logo ? { images: [{ url: org.logo, alt: org.name }] } : {}),
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        ...(org.logo ? { images: [org.logo] } : {}),
      },
    };
  } catch {
    return {
      title: `Organization Portal`,
      alternates: { canonical: fallbackCanonical },
    };
  }
}

export default async function OrganizationPortalPage(props: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = await props.params;
  await connectDB();

  const [org, sessionUser] = await Promise.all([
    resolvePublicOrganization({
      orgSlug,
      fallbackToFirstActive: false,
    }),
    getActiveSessionUser().catch(() => null),
  ]);

  if (!org) {
    notFound();
  }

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
    ClassModel.find({ organizationId: org.id, status: ENTITY_STATUS.ACTIVE })
      .sort({ order: 1, name: 1 })
      .lean(),
    Subject.find({ organizationId: org.id, status: ENTITY_STATUS.ACTIVE })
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
  const noteMap = new Map(noteByClassAgg.map((r) => [r._id.toString(), r.count]));
  const videoMap = new Map(
    videoByClassAgg.map((r) => [r._id.toString(), r.count])
  );
  const bookMap = new Map(bookByClassAgg.map((r) => [r._id.toString(), r.count]));
  const testMap = new Map(testByClassAgg.map((r) => [r._id.toString(), r.count]));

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

  const totalChapters = classesData.reduce((acc, c) => acc + c.chapterCount, 0);
  const totalMaterials = classesData.reduce(
    (acc, c) => acc + c.noteCount + c.videoCount + c.bookCount,
    0
  );
  const totalTests = classesData.reduce((acc, c) => acc + c.testCount, 0);

  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1 mx-auto w-full max-w-6xl px-3 py-4 md:px-6 md:py-12 lg:px-8 space-y-5 md:space-y-10">
        <section className="overflow-hidden rounded-xl md:rounded-2xl border border-border bg-card shadow-sm">
          <div
            className="h-2 w-full"
            style={{
              background: `linear-gradient(90deg, ${org.primaryColor || "#2563eb"}, ${org.secondaryColor || "#1e40af"})`,
            }}
          />
          <div className="p-3.5 md:p-10 space-y-4 md:space-y-6">
            <div className="flex flex-col gap-3 md:gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3 md:gap-4 min-w-0">
                {org.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={org.logo}
                    alt={org.name}
                    className="h-12 w-12 md:h-16 md:w-16 rounded-xl object-cover border border-border shrink-0"
                  />
                ) : (
                  <div
                    className="flex h-12 w-12 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-xl text-primary-foreground shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${org.primaryColor || "#2563eb"}, ${org.secondaryColor || "#1e40af"})`,
                    }}
                  >
                    <GraduationCap className="h-6 w-6 md:h-8 md:w-8" />
                  </div>
                )}
                <div className="space-y-1 md:space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                    <Badge variant="outline" className="font-mono gap-1">
                      <Building2 className="h-3 w-3 text-primary" />@{org.slug}
                    </Badge>
                    <Badge variant="secondary">{org.plan} Plan</Badge>
                    {!org.settings.allowSelfRegistration ? (
                      <Badge variant="warning">Invite / Teacher Enrollment</Badge>
                    ) : null}
                  </div>
                  <h1 className="text-xl md:text-4xl font-extrabold tracking-tight">
                    {org.name} Learning Portal
                  </h1>
                  <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground max-w-2xl">
                    Access structured classes, chapter-wise study notes, recorded video
                    lectures, digital books, and online test series for {org.name}.
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] md:text-xs text-muted-foreground">
                    {org.contactEmail ? (
                      <span className="inline-flex items-center gap-1 truncate">
                        <Mail className="h-3 w-3 shrink-0 text-primary" />
                        {org.contactEmail}
                        {org.phone ? ` · ${org.phone}` : ""}
                      </span>
                    ) : null}
                    {org.address ? (
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 shrink-0 text-primary" />
                        {org.address}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:flex gap-2 md:gap-3 shrink-0">
                <Button size="lg" variant="outline" asChild>
                  <Link href={`/login?org=${encodeURIComponent(org.slug)}`}>
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </Link>
                </Button>
                {org.settings.allowSelfRegistration ? (
                  <Button size="lg" asChild>
                    <Link href={`/register?org=${encodeURIComponent(org.slug)}`}>
                      <UserPlus className="h-4 w-4" />
                      <span className="md:hidden">Join Now</span>
                      <span className="hidden md:inline">Join as Student</span>
                    </Link>
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3 pt-1">
              {[
                { label: "Active Classes", value: classesData.length, icon: GraduationCap },
                { label: "Subjects", value: subjects.length, icon: BookOpen },
                { label: "Chapters & Items", value: `${totalChapters} / ${totalMaterials}`, icon: Layers },
                { label: "Published Tests", value: totalTests, icon: ClipboardCheck },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <Card key={stat.label} className="bg-muted/30">
                    <CardContent className="p-2.5 md:p-3.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-medium truncate">
                          {stat.label}
                        </p>
                        <p className="text-base md:text-xl font-bold mt-0.5">{stat.value}</p>
                      </div>
                      <Icon className="h-4 w-4 md:h-5 md:w-5 text-primary shrink-0" />
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="space-y-2.5 md:space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base md:text-xl font-bold tracking-tight flex items-center gap-2">
              <GraduationCap className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              Curriculum &amp; Available Classes ({classesData.length})
            </h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/courses?org=${encodeURIComponent(org.slug)}`}>
                <span className="md:hidden">All</span>
                <span className="hidden md:inline">Full Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <PublicCoursesCatalog
            classesData={classesData}
            orgSlug={org.slug}
            allowSelfRegistration={org.settings.allowSelfRegistration}
            isSignedIn={Boolean(sessionUser)}
          />
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
