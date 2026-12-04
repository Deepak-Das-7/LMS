import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { ENTITY_STATUS } from "@/constants/roles";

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
      "Read PDFs right inside the portal, access rich HTML notes, and download materials.",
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
      "Browse subject textbooks and reference PDFs with built-in access controls.",
  },
  {
    icon: ClipboardCheck,
    title: "Timed Online Test Series",
    description:
      "Attempt MCQs and True/False exams with autosave, review marking, and instant scoring.",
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

  try {
    await connectDB();
    const classes = await ClassModel.find({ status: ENTITY_STATUS.ACTIVE })
      .sort({ order: 1, createdAt: -1 })
      .limit(6)
      .lean();

    const subjectCounts = await Subject.aggregate<{
      _id: string;
      count: number;
    }>([
      { $match: { status: ENTITY_STATUS.ACTIVE } },
      { $group: { _id: "$classId", count: { $sum: 1 } } },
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
  } catch {
    activeClasses = [];
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-accent/40 via-background to-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <Badge variant="secondary" className="px-3 py-1">
              Complete Academic &amp; Test Preparation Portal
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Learn Smarter with{" "}
              <span className="text-primary">Structured Content</span> &amp; Live
              Test Series
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground">
              One unified Learning Management System where teachers publish
              chapter-wise notes, books, video lectures, and online tests—and
              students track every milestone.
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
                <Card key={feat.title} className="transition-shadow hover:shadow-md">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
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
                <Card key={cls._id} className="flex flex-col justify-between">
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
