import type { Metadata } from "next";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  Layers,
  MonitorSmartphone,
  Shield,
  Sparkles,
  SunMoon,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LocalizedText } from "@/components/common/localized-text";

export const metadata: Metadata = {
  title: "About LMS",
  description:
    "Learn how EduPulse LMS organizes classes, subjects, digital study notes, curated videos, books, and secure online assessments for schools and institutes.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: "About EduPulse LMS",
    description:
      "Multi-tenant Learning Management System for structured digital notes, video lectures, e-books, AI study tools, and timed tests.",
  },
};

const pillars = [
  {
    icon: Layers,
    iconBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
    title: "Organized Curriculum Hierarchy",
    body: "Every resource maps cleanly to Class -> Subject -> Chapter so students never lose track of what to study next.",
  },
  {
    icon: Sparkles,
    iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
    title: "Multi-Format Study Material",
    body: "Combine downloadable or read-only PDFs, rich HTML notes, curated YouTube playlists, and digital reference books.",
  },
  {
    icon: Shield,
    iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    title: "Secure Online Assessments",
    body: "Server-validated test windows, attempt limits, automatic question shuffling, autosave recovery, and tamper-proof scoring.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-3 py-5 md:px-6 md:py-14 lg:px-8 space-y-5 md:space-y-12">
      <div className="space-y-2 md:space-y-4">
        <h1 className="text-2xl font-bold tracking-tight md:text-4xl flex items-center gap-2">
          <GraduationCap className="h-6 w-6 md:hidden text-primary shrink-0" />
          <GraduationCap className="hidden md:inline-block h-6 w-6 text-violet-500 shrink-0" aria-hidden="true" />
          <LocalizedText id="aboutTitle" />
        </h1>
        <p className="text-sm md:text-lg line-clamp-3 md:line-clamp-none text-muted-foreground">
          <LocalizedText id="aboutSubtitle" />
        </p>
      </div>

      <div className="grid gap-2.5 md:gap-6 md:grid-cols-3">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <Card key={p.title}>
              <div className="flex items-center gap-3 p-2.5 md:hidden">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${p.iconBg}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold">{p.title}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{p.body}</p>
                </div>
              </div>
              <div className="hidden md:block">
                <CardHeader>
                  <div className={`mb-2 flex h-10 w-10 items-center justify-center rounded-lg ${p.iconBg}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>{p.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{p.body}</p>
                </CardContent>
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardContent className="p-3.5 md:p-8 flex flex-col gap-3.5 md:gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5 md:space-y-2">
            <h2 className="text-base md:text-xl font-semibold">
              Built for Teachers &amp; Students
            </h2>
            <ul className="space-y-1 md:space-y-1.5 text-xs md:text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <BarChart3 className="h-3.5 w-3.5 md:h-4 md:w-4 text-amber-500 shrink-0" aria-hidden="true" />
                Role-based dashboards with instant analytics
              </li>
              <li className="flex items-center gap-2">
                <MonitorSmartphone className="h-3.5 w-3.5 md:h-4 md:w-4 text-sky-500 shrink-0" aria-hidden="true" />
                Responsive across desktop, tablet, and mobile
              </li>
              <li className="flex items-center gap-2">
                <SunMoon className="h-3.5 w-3.5 md:h-4 md:w-4 text-violet-500 shrink-0" aria-hidden="true" />
                Light and dark themes built in
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 md:flex gap-2 md:gap-3">
            <Button variant="outline" asChild>
              <Link href="/courses">
                <BookOpen className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                Browse Courses
              </Link>
            </Button>
            <Button asChild>
              <Link href="/register">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Register Now
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
