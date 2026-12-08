import mongoose from "mongoose";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Layers,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Test } from "@/models/Test";
import { ENTITY_STATUS, TEST_STATUS } from "@/constants/roles";

export const dynamic = "force-dynamic";

const features = [
  {
    icon: GraduationCap,
    title: "Structured Classes & Chapters",
    description:
      "Organize learning cleanly from classes to subjects and sequenced chapters.",
  },
  {
    icon: FileText,
    title: "PDF & Interactive Notes",
    description:
      "Read PDFs right inside the portal, access rich HTML notes, and download permitted materials.",
  },
  {
    icon: PlayCircle,
    title: "Curated Video Lectures",
    description:
      "Watch chapter-wise YouTube playlists with completion tracking and progress metrics.",
  },
  {
    icon: BookOpen,
    title: "Digital Library & Books",
    description:
      "Browse subject textbooks and reference PDFs with built-in copyright access controls.",
  },
  {
    icon: ClipboardCheck,
    title: "Timed Online Test Series",
    description:
      "Attempt MCQs, True/False, and multi-select exams with autosave, review marking, and server scoring.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access Control",
    description:
      "Dedicated Teacher and Student portals with server-enforced enrollment security.",
  },
];

export default async function HomePage() {
  let activeClasses: Array<{
    _id: string;
    name: string;
    description: string;
    subjectCount: number;
  }> = [];
  let stats = { classes: 0, subjects: 0, resources: 0, tests: 0 };
  let activeOrgName: string | null = null;

  try {
    await connectDB();
    const org = await resolvePublicOrganization();
    activeOrgName = org?.name || null;

    if (org) {
      const orgObjectId = new mongoose.Types.ObjectId(org.id);
      const [classes, subjectCounts, totalSubjects, totalNotes, totalVideos, totalTests] =
        await Promise.all([
          ClassModel.find({ organizationId: org.id, status: ENTITY_STATUS.ACTIVE })
            .sort({ order: 1, createdAt: -1 })
            .limit(6)
            .lean(),
          Subject.aggregate<{ _id: string; count: number }>([
            {
              $match: {
                organizationId: orgObjectId,
                status: ENTITY_STATUS.ACTIVE,
              },
            },
            { $group: { _id: "$classId", count: { $sum: 1 } } },
          ]),
          Subject.countDocuments({
            organizationId: org.id,
            status: ENTITY_STATUS.ACTIVE,
          }),
          Note.countDocuments({ organizationId: org.id, isPublished: true }),
          Video.countDocuments({ organizationId: org.id, isPublished: true }),
          Test.countDocuments({
            organizationId: org.id,
            status: TEST_STATUS.PUBLISHED,
          }),
        ]);

      const countMap = new Map(
        subjectCounts.map((s) => [s._id.toString(), s.count])
      );

      activeClasses = classes.map((c) => ({
        _id: c._id.toString(),
        name: c.name,
        description: c.description,
        subjectCount: countMap.get(c._id.toString()) ?? 0,
      }));
      stats = {
        classes: classes.length,
        subjects: totalSubjects,
        resources: totalNotes + totalVideos,
        tests: totalTests,
      };
    }
  } catch {
    activeClasses = [];
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/8 via-accent/30 to-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <Badge variant="secondary" className="gap-1.5 px-3.5 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {activeOrgName
                ? `${activeOrgName} · Academic & Online Test Series Portal`
                : "Multi-Organization Academic & Online Test Series Portal"}
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]">
              Learn Smarter with{" "}
              <span className="bg-gradient-to-r from-primary to-blue-700 bg-clip-text text-transparent">
                Structured Content
              </span>{" "}
              &amp; Live Tests
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              A unified Learning Management System where teachers publish
              chapter-wise notes, books, video lectures, and online tests—and
              students track every learning milestone.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button size="lg" asChild>
                <Link href="/register">
                  Get Started as Student
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/courses">Explore Classes</Link>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <Link href="/login">Teacher / Student Login</Link>
              </Button>
            </div>
          </div>

          {/* Live Platform Metrics */}
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Active Classes", value: stats.classes },
              { label: "Subjects", value: stats.subjects },
              { label: "Notes & Lectures", value: stats.resources },
              { label: "Published Tests", value: stats.tests },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-card/80 px-4 py-3 text-center shadow-xs backdrop-blur-xs"
              >
                <p className="text-2xl font-bold text-primary">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Workflows */}
      <section className="py-14 border-b border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Layers className="h-5 w-5" />
                  </span>
                  <CardTitle className="text-xl">For Teachers &amp; Admins</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Build a clean curriculum hierarchy and evaluate student mastery from one central dashboard.
                </p>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Organize Classes → Subjects → Reorderable Chapters
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Upload PDFs, HTML notes, YouTube lectures, and books
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Manage Question Bank, timed Test Series, and Student analytics
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-500/20">
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Users className="h-5 w-5" />
                  </span>
                  <CardTitle className="text-xl">For Students</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Stay focused with chapter-wise materials, built-in readers, and real exam simulations.
                </p>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Access notes, books, and video playlists for enrolled classes
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Attempt timed online tests with autosave &amp; refresh recovery
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Track subject completion progress &amp; detailed answer reviews
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Everything needed for modern teaching and exam readiness
            </h2>
            <p className="mt-2 text-muted-foreground">
              Built for clarity, speed, and security across desktop and mobile
              devices.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <Card
                  key={feat.title}
                  className="transition-all hover:shadow-md hover:border-primary/30"
                >
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{feat.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {feat.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="border-t border-border bg-card/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Available Classes &amp; Courses
              </h2>
              <p className="mt-1 text-muted-foreground">
                Enroll during registration or request class access from your
                teacher.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/courses">View all classes</Link>
            </Button>
          </div>

          {activeClasses.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Classes are being published. Log in as a teacher to create
                classes and subjects, or register as a student to get started.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activeClasses.map((cls) => (
                <Card
                  key={cls._id}
                  className="flex flex-col justify-between transition-all hover:shadow-md hover:border-primary/30"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="secondary">
                        {cls.subjectCount}{" "}
                        {cls.subjectCount === 1 ? "Subject" : "Subjects"}
                      </Badge>
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    </div>
                    <CardTitle className="pt-2 text-lg">{cls.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="line-clamp-3 text-sm text-muted-foreground">
                      {cls.description ||
                        "Structured curriculum with chapter-wise notes, lectures, and test series."}
                    </p>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href={`/register?classId=${cls._id}`}>
                        Enroll in {cls.name}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
