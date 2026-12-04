import Link from "next/link";
import { CheckCircle2, Layers, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "About LMS",
};

const pillars = [
  {
    icon: Layers,
    title: "Organized Curriculum Hierarchy",
    body: "Every resource maps cleanly to Class -> Subject -> Chapter so students never lose track of what to study next.",
  },
  {
    icon: Sparkles,
    title: "Multi-Format Study Material",
    body: "Combine downloadable or read-only PDFs, rich HTML notes, curated YouTube playlists, and digital reference books.",
  },
  {
    icon: Shield,
    title: "Secure Online Assessments",
    body: "Server-validated test windows, attempt limits, automatic question shuffling, autosave recovery, and tamper-proof scoring.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          About EduPulse LMS
        </h1>
        <p className="text-lg text-muted-foreground">
          EduPulse LMS is designed for educators, coaching institutes, and
          schools that want a fast, reliable, distraction-free portal for
          teaching and student assessment.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <Card key={p.title}>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{p.body}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">
              Built for Teachers &amp; Students
            </h2>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Role-based dashboards with instant analytics
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Responsive across desktop, tablet, and mobile
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Light and dark themes built in
              </li>
            </ul>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <Link href="/courses">Browse Courses</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Register Now</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
