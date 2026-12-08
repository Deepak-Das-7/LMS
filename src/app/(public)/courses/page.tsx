import Link from "next/link";
import { BookOpen, GraduationCap } from "lucide-react";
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
        subjects: byClass.get(c._id.toString()) ?? [],
      }));
    }
  } catch {
    classesData = [];
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {orgName ? `${orgName} — Courses & Classes` : "Courses & Classes"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            Explore all active academic classes and their included subjects.
          </p>
        </div>
        <Button asChild>
          <Link href="/register">Register as Student</Link>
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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {classesData.map((cls) => (
            <Card key={cls._id} className="flex flex-col justify-between">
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
          ))}
        </div>
      )}
    </div>
  );
}
