import mongoose from "mongoose";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Building2, ChevronRight, GraduationCap, LogIn, Mail, UserPlus } from "lucide-react";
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
      <main className="flex-1 mx-auto w-full max-w-6xl px-3 py-4 md:px-6 md:py-12 lg:px-8 space-y-5 md:space-y-10">
        <section
          className="rounded-xl md:rounded-2xl border border-border p-3.5 md:p-10 bg-card shadow-sm"
          style={{
            borderTopWidth: "4px",
            borderTopColor: org.primaryColor || "#2563eb",
          }}
        >
          <div className="flex flex-col gap-3 md:gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5 md:space-y-3">
              <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                <Badge variant="outline" className="font-mono gap-1">
                  <Building2 className="h-3 w-3 text-primary" />@{org.slug}
                </Badge>
                <Badge variant="secondary">{org.plan} Plan</Badge>
              </div>
              <h1 className="text-xl md:text-4xl font-extrabold tracking-tight">
                {org.name} Learning Portal
              </h1>
              <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground max-w-2xl">
                Access structured classes, chapter-wise study notes, recorded video
                lectures, digital books, and online test series for {org.name}.
              </p>
              {org.contactEmail ? (
                <p className="text-[11px] md:text-xs text-muted-foreground flex items-center gap-1.5 truncate">
                  <Mail className="h-3 w-3 shrink-0 text-primary" />
                  <span className="truncate">
                    Support: {org.contactEmail}
                    {org.phone ? ` · ${org.phone}` : ""}
                  </span>
                </p>
              ) : null}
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
        </section>

        <section className="space-y-2.5 md:space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base md:text-xl font-bold tracking-tight flex items-center gap-2">
              <GraduationCap className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              Available Classes ({classes.length})
            </h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/courses?org=${encodeURIComponent(org.slug)}`}>
                <span className="md:hidden">All</span>
                <span className="hidden md:inline">Full Curriculum</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {classes.length === 0 ? (
            <Card>
              <CardContent className="p-4 md:p-8 text-center text-xs md:text-sm text-muted-foreground">
                No active classes published yet for {org.name}.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {classes.map((cls) => {
                const subCount = countMap.get(cls._id.toString()) ?? 0;
                const registerHref = `/register?org=${encodeURIComponent(org.slug)}&classId=${cls._id.toString()}`;
                return (
                  <div key={cls._id.toString()}>
                    <Link
                      href={registerHref}
                      aria-label={`Enroll in ${cls.name} (${subCount} subjects)`}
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
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[11px] font-medium text-secondary-foreground">
                          <BookOpen className="h-3 w-3 text-primary" />
                          {subCount} Subjects
                        </span>
                        <p className="truncate text-sm font-semibold text-foreground">
                          {cls.name}
                        </p>
                        <p className="line-clamp-2 text-xs text-muted-foreground leading-snug">
                          {cls.description || "Structured subjects, notes, and test series."}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                    </Link>

                    <Card className="hidden md:block h-full">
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
                            {subCount} Subjects
                          </span>
                          <Link
                            href={registerHref}
                            className="font-medium text-primary hover:underline"
                          >
                            Enroll →
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
