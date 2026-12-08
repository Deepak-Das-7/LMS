import mongoose from "mongoose";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, GraduationCap, LogIn, UserPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { ENTITY_STATUS } from "@/constants/roles";

export const dynamic = "force-dynamic";

export default async function OrganizationPortalPage(props: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = await props.params;
  await connectDB();

  const org = await resolvePublicOrganization({
    orgSlug,
    fallbackToFirstActive: false,
  });

  if (!org) {
    notFound();
  }

  const [classes, subjectCounts] = await Promise.all([
    ClassModel.find({ organizationId: org.id, status: ENTITY_STATUS.ACTIVE })
      .sort({ order: 1, name: 1 })
      .lean(),
    Subject.aggregate<{ _id: string; count: number }>([
      {
        $match: {
          organizationId: new mongoose.Types.ObjectId(org.id),
          status: ENTITY_STATUS.ACTIVE,
        },
      },
      { $group: { _id: "$classId", count: { $sum: 1 } } },
    ]),
  ]);

  const countMap = new Map(subjectCounts.map((s) => [s._id.toString(), s.count]));

  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <section
          className="rounded-2xl border border-border p-6 sm:p-10 bg-card shadow-sm"
          style={{
            borderTopWidth: "4px",
            borderTopColor: org.primaryColor || "#2563eb",
          }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono">
                  @{org.slug}
                </Badge>
                <Badge variant="secondary">{org.plan} Plan</Badge>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {org.name} Learning Portal
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
                Access structured classes, chapter-wise study notes, recorded video
                lectures, digital books, and online test series for {org.name}.
              </p>
              {org.contactEmail ? (
                <p className="text-xs text-muted-foreground">
                  Support: {org.contactEmail}
                  {org.phone ? ` · ${org.phone}` : ""}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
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
                    Join as Student
                  </Link>
                </Button>
              ) : null}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Available Classes ({classes.length})
            </h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/courses?org=${encodeURIComponent(org.slug)}`}>
                Full Curriculum
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {classes.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                No active classes published yet for {org.name}.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {classes.map((cls) => (
                <Card key={cls._id.toString()}>
                  <CardHeader>
                    <CardTitle className="text-lg">{cls.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {cls.description || "Structured subjects, notes, and test series."}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 text-primary" />
                        {countMap.get(cls._id.toString()) ?? 0} Subjects
                      </span>
                      <Link
                        href={`/register?org=${encodeURIComponent(org.slug)}&classId=${cls._id.toString()}`}
                        className="font-medium text-primary hover:underline"
                      >
                        Enroll →
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
