import Link from "next/link";
import { BookOpen, ChevronRight, GraduationCap, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/empty-state";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { ENTITY_STATUS } from "@/constants/roles";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Courses & Classes",
};

export default async function CoursesPage() {
  let classesData: Array<{
    _id: string;
    name: string;
    description: string;
    thumbnail?: string;
    subjects: Array<{ _id: string; name: string }>;
  }> = [];
  let orgName = "";

  try {
    await connectDB();
    const org = await resolvePublicOrganization();
    if (org) {
      orgName = org.name;
      const [classes, subjects] = await Promise.all([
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
      ]);

      const byClass = new Map<string, Array<{ _id: string; name: string }>>();
      for (const s of subjects) {
        const cid = s.classId.toString();
        const arr = byClass.get(cid) ?? [];
        arr.push({ _id: s._id.toString(), name: s.name });
        byClass.set(cid, arr);
      }

      classesData = classes.map((c) => ({
        _id: c._id.toString(),
        name: c.name,
        description: c.description,
        thumbnail: (c as { thumbnail?: string }).thumbnail,
        subjects: byClass.get(c._id.toString()) ?? [],
      }));
    }
  } catch {
    classesData = [];
  }

  return (
    <div className="mx-auto max-w-7xl px-3 py-5 md:px-6 md:py-12 lg:px-8 space-y-4 md:space-y-8">
      <div className="flex items-start justify-between gap-2 md:items-end">
        <div className="min-w-0">
          <h1 className="text-xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
            <GraduationCap className="h-5 w-5 md:hidden text-primary shrink-0" />
            <span className="truncate">
              {orgName ? `${orgName} — Courses & Classes` : "Courses & Classes"}
            </span>
          </h1>
          <p className="mt-0.5 md:mt-1 text-xs md:text-base line-clamp-1 md:line-clamp-none text-muted-foreground">
            Explore all active academic classes and their included subjects.
          </p>
        </div>
        <Button asChild className="shrink-0">
          <Link href="/register">
            <UserPlus className="h-4 w-4 md:hidden" />
            <span className="md:hidden">Register</span>
            <span className="hidden md:inline">Register as Student</span>
          </Link>
        </Button>
      </div>

      {classesData.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="No active classes published yet"
          description="Once a teacher creates and activates classes, they will appear here."
          action={
            <Button asChild>
              <Link href="/login">Teacher Login</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-2.5 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {classesData.map((cls) => (
            <div key={cls._id}>
              {/* Mobile Clickable Horizontal Media-Object Card */}
              <Link
                href={`/register?classId=${cls._id}`}
                aria-label={`Enroll in ${cls.name} (${cls.subjects.length} subjects)`}
                className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {cls.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cls.thumbnail}
                    alt={cls.name}
                    className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                  />
                ) : (
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[11px] font-medium text-secondary-foreground">
                      <BookOpen className="h-3 w-3 text-primary" />
                      {cls.subjects.length}{" "}
                      {cls.subjects.length === 1 ? "Subject" : "Subjects"}
                    </span>
                  </div>
                  <p className="truncate text-sm font-semibold text-foreground">
                    {cls.name}
                  </p>
                  <p className="line-clamp-1 text-xs text-muted-foreground">
                    {cls.description ||
                      "Includes chapter-wise study notes, lectures, and test series."}
                  </p>
                  {cls.subjects.length > 0 ? (
                    <p className="truncate text-[11px] text-primary/90">
                      {cls.subjects.slice(0, 4).map((s) => s.name).join(" · ")}
                      {cls.subjects.length > 4 ? ` +${cls.subjects.length - 4}` : ""}
                    </p>
                  ) : null}
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
              </Link>

              {/* Desktop Card (Unchanged) */}
              <Card className="hidden md:flex flex-col justify-between h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <Badge variant="secondary">
                      {cls.subjects.length}{" "}
                      {cls.subjects.length === 1 ? "Subject" : "Subjects"}
                    </Badge>
                  </div>
                  <CardTitle className="pt-3 text-xl">{cls.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {cls.description ||
                      "Includes chapter-wise study notes, curated video lectures, reference books, and practice test series."}
                  </p>

                  {cls.subjects.length > 0 ? (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5" />
                        Subjects
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {cls.subjects.map((sub) => (
                          <Badge key={sub._id} variant="outline">
                            {sub.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <Button className="w-full" asChild>
                    <Link href={`/register?classId=${cls._id}`}>
                      Register &amp; Enroll
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
