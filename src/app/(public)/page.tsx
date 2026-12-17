import mongoose from "mongoose";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  LogIn,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { connectDB } from "@/lib/db/connect";
import {
  resolvePublicOrganization,
  type OrganizationTestimonialSummary,
  type OrganizationTrustMetricsSummary,
} from "@/lib/tenant/resolve-org";
import { JsonLd } from "@/components/public/json-ld";
import { FaqSection } from "@/components/public/faq-section";
import { getPublicFaqs } from "@/lib/public/faqs";
import { TestimonialsSection } from "@/components/public/testimonials-section";
import { TrustBadgesStrip } from "@/components/public/trust-badges-strip";
import { SyllabusUpdatesSection } from "@/components/public/syllabus-updates-section";
import { LocalizedText } from "@/components/common/localized-text";
import { getSiteBaseUrl, siteConfig } from "@/config/site";
import {
  buildCourseItemListJsonLd,
  buildEducationalOrganizationJsonLd,
} from "@/lib/public/json-ld-builders";
import {
  fetchPublicSyllabusUpdates,
  type PublicSyllabusUpdateItem,
} from "@/lib/public/updates";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Note } from "@/models/Note";
import { Video } from "@/models/Video";
import { Test } from "@/models/Test";
import { ENTITY_STATUS, TEST_STATUS } from "@/constants/roles";

export const dynamic = "force-dynamic";

const features = [
  {
    icon: GraduationCap,
    iconBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 ring-blue-500/25",
    title: "Structured Classes & Chapters",
    description:
      "Organize learning cleanly from classes to subjects and sequenced chapters.",
  },
  {
    icon: FileText,
    iconBg: "bg-sky-500/15 text-sky-600 dark:text-sky-400 ring-sky-500/25",
    title: "PDF & Interactive Notes",
    description:
      "Read PDFs right inside the portal, access rich HTML notes, and download permitted materials.",
  },
  {
    icon: PlayCircle,
    iconBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400 ring-rose-500/25",
    title: "Curated Video Lectures",
    description:
      "Watch chapter-wise YouTube playlists with completion tracking and progress metrics.",
  },
  {
    icon: BookOpen,
    iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-emerald-500/25",
    title: "Digital Library & Books",
    description:
      "Browse subject textbooks and reference PDFs with built-in copyright access controls.",
  },
  {
    icon: ClipboardCheck,
    iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 ring-amber-500/25",
    title: "Timed Online Test Series",
    description:
      "Attempt MCQs, True/False, and multi-select exams with autosave, review marking, and server scoring.",
  },
  {
    icon: Sparkles,
    iconBg: "bg-orange-500/15 text-orange-600 dark:text-orange-400 ring-orange-500/25",
    title: "Practice Quiz Playground",
    description:
      "Generate instant topic-wise practice drills by subject, chapter, and difficulty with explanations.",
  },
  {
    icon: Bookmark,
    iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400 ring-violet-500/25",
    title: "Focus Clock & Bookmarks",
    description:
      "Study with a built-in Pomodoro timer and save key notes, books, and lectures for quick revision.",
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 ring-indigo-500/25",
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
    thumbnail?: string;
    subjectCount: number;
    chapterCount: number;
  }> = [];
  let stats = { classes: 0, subjects: 0, resources: 0, tests: 0 };
  let activeOrgName: string | null = null;
  let activeOrgSlug: string | null = null;
  let activeOrgLogo: string | undefined;
  let activeOrgEmail: string | undefined;
  let activeOrgPhone: string | undefined;
  let activeOrgAddress: string | undefined;
  let allowSelfRegistration = true;
  let activeOrgTestimonials: OrganizationTestimonialSummary[] = [];
  let activeOrgTrustMetrics: OrganizationTrustMetricsSummary | undefined;
  let recentUpdates: PublicSyllabusUpdateItem[] = [];

  try {
    await connectDB();
    const org = await resolvePublicOrganization();
    activeOrgName = org?.name || null;
    activeOrgSlug = org?.slug || null;
    activeOrgLogo = org?.logo;
    activeOrgEmail = org?.contactEmail;
    activeOrgPhone = org?.phone;
    activeOrgAddress = org?.address;
    allowSelfRegistration = org?.settings?.allowSelfRegistration ?? true;
    activeOrgTestimonials = org?.testimonials ?? [];
    activeOrgTrustMetrics = org?.trustMetrics;

    if (org) {
      const orgObjectId = new mongoose.Types.ObjectId(org.id);
      const [
        classes,
        totalClasses,
        subjectCounts,
        chapterCounts,
        totalSubjects,
        totalNotes,
        totalVideos,
        totalTests,
        updates,
      ] = await Promise.all([
        ClassModel.find({ organizationId: org.id, status: ENTITY_STATUS.ACTIVE })
          .sort({ order: 1, createdAt: -1 })
          .limit(8)
          .lean(),
        ClassModel.countDocuments({
          organizationId: org.id,
          status: ENTITY_STATUS.ACTIVE,
        }),
        Subject.aggregate<{ _id: string; count: number }>([
          {
            $match: {
              organizationId: orgObjectId,
              status: ENTITY_STATUS.ACTIVE,
            },
          },
          { $group: { _id: "$classId", count: { $sum: 1 } } },
        ]),
        Chapter.aggregate<{ _id: string; count: number }>([
          {
            $match: {
              organizationId: orgObjectId,
              isPublished: true,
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
        fetchPublicSyllabusUpdates(org.id, 6),
      ]);
      recentUpdates = updates;

      const countMap = new Map(
        subjectCounts.map((s) => [s._id.toString(), s.count])
      );
      const chapterMap = new Map(
        chapterCounts.map((c) => [c._id.toString(), c.count])
      );

      activeClasses = classes.map((c) => ({
        _id: c._id.toString(),
        name: c.name,
        description: c.description,
        thumbnail: (c as { thumbnail?: string }).thumbnail,
        subjectCount: countMap.get(c._id.toString()) ?? 0,
        chapterCount: chapterMap.get(c._id.toString()) ?? 0,
      }));
      stats = {
        classes: totalClasses,
        subjects: totalSubjects,
        resources: totalNotes + totalVideos,
        tests: totalTests,
      };
    }
  } catch {
    activeClasses = [];
  }

  const baseUrl = getSiteBaseUrl();
  const orgJsonLd = buildEducationalOrganizationJsonLd({
    baseUrl,
    orgName: activeOrgName,
    orgSlug: activeOrgSlug,
    logo: activeOrgLogo,
    contactEmail: activeOrgEmail || siteConfig.contactEmail,
    phone: activeOrgPhone || siteConfig.contactPhone,
    address: activeOrgAddress,
    trustMetrics: activeOrgTrustMetrics,
  });
  const courseListJsonLd = buildCourseItemListJsonLd({
    baseUrl,
    orgName: activeOrgName,
    orgSlug: activeOrgSlug,
    courses: activeClasses,
  });

  return (
    <div>
      <JsonLd data={orgJsonLd} />
      {activeClasses.length > 0 ? <JsonLd data={courseListJsonLd} /> : null}

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/8 via-accent/30 to-background py-6 md:py-24">
        <div className="mx-auto max-w-7xl px-3 md:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-3 md:space-y-6">
            <Badge variant="secondary" className="gap-1.5 px-2.5 md:px-3.5 py-0.5 md:py-1 text-[11px] md:text-xs max-w-full truncate">
              <Sparkles className="h-3 w-3 md:h-3.5 md:w-3.5 text-amber-500 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {activeOrgName ? (
                  <>
                    {activeOrgName} · <LocalizedText id="heroBadgeSuffix" />
                  </>
                ) : (
                  <LocalizedText id="pubHeroMultiOrgBadge" />
                )}
              </span>
            </Badge>
            <h1 className="text-2xl font-extrabold tracking-tight md:text-5xl lg:text-6xl leading-[1.12]">
              <GraduationCap className="mr-2 inline-block h-6 w-6 align-[-0.12em] text-blue-500 md:h-8 md:w-8" aria-hidden="true" />
              <LocalizedText id="pubHeroTitleBefore" />
              <span className="bg-gradient-to-r from-primary to-blue-700 bg-clip-text text-transparent">
                <LocalizedText id="pubHeroTitleHighlight" />
              </span>
              <LocalizedText id="pubHeroTitleAfter" />
            </h1>
            <p className="text-xs md:text-lg line-clamp-2 md:line-clamp-none text-muted-foreground max-w-2xl mx-auto">
              <LocalizedText id="pubHeroDesc" />
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 pt-1 md:pt-2">
              <Button size="lg" asChild>
                <Link href="/register">
                  <UserPlus className="h-4 w-4 md:hidden" />
                  <span className="md:hidden">
                    <LocalizedText id="pubGetStartedShort" />
                  </span>
                  <span className="hidden md:inline">
                    <LocalizedText id="pubGetStartedStudent" />
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/courses">
                  <GraduationCap className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  <span className="md:hidden">
                    <LocalizedText id="navClasses" />
                  </span>
                  <span className="hidden md:inline">
                    <LocalizedText id="pubExploreClassesBadge" />
                  </span>
                </Link>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <Link href="/login">
                  <LogIn className="h-4 w-4 text-violet-500" aria-hidden="true" />
                  <span className="md:hidden">
                    <LocalizedText id="pubSignInShort" />
                  </span>
                  <span className="hidden md:inline">
                    <LocalizedText id="pubTeacherStudentLogin" />
                  </span>
                </Link>
              </Button>
            </div>
            <TrustBadgesStrip
              orgName={activeOrgName}
              trustMetrics={activeOrgTrustMetrics}
              compact
              className="justify-center pt-1"
            />
          </div>

          {/* Live Platform Metrics */}
          <div className="mx-auto mt-5 md:mt-12 grid max-w-3xl grid-cols-2 gap-2 md:gap-3 md:grid-cols-4">
            {[
              {
                labelId: "pubStatActiveClasses",
                value: stats.classes,
                icon: GraduationCap,
                tone: "bg-blue-500/12 text-blue-600 dark:text-blue-400",
                valColor: "text-blue-600 dark:text-blue-400",
              },
              {
                labelId: "navSubjects",
                value: stats.subjects,
                icon: BookOpen,
                tone: "bg-violet-500/12 text-violet-600 dark:text-violet-400",
                valColor: "text-violet-600 dark:text-violet-400",
              },
              {
                labelId: "pubStatNotesLectures",
                value: stats.resources,
                icon: FileText,
                tone: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
                valColor: "text-emerald-600 dark:text-emerald-400",
              },
              {
                labelId: "pubStatPublishedTests",
                value: stats.tests,
                icon: ClipboardCheck,
                tone: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
                valColor: "text-amber-600 dark:text-amber-400",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.labelId}
                  className="rounded-xl border border-border bg-card/80 px-2.5 py-2 md:px-4 md:py-3 text-center shadow-xs backdrop-blur-xs"
                >
                  <p className={`text-lg md:text-2xl font-bold inline-flex items-center justify-center gap-1.5 ${item.valColor}`}>
                    <span className={`inline-flex h-6 w-6 md:h-7 md:w-7 items-center justify-center rounded-lg ${item.tone}`}>
                      <Icon className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
                    </span>
                    {item.value}
                  </p>
                  <p className="text-[11px] md:text-xs text-muted-foreground mt-0.5 truncate">
                    <LocalizedText id={item.labelId} />
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role Workflows */}
      <section className="py-6 md:py-14 border-b border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-3 md:px-6 lg:px-8">
          <div className="grid gap-3 md:gap-6 md:grid-cols-2">
            <Card className="min-w-0 border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                    <Layers className="h-4 w-4 md:h-5 md:w-5" />
                  </span>
                  <CardTitle className="text-base md:text-xl min-w-0 truncate">
                    <LocalizedText id="pubForTeachersTitle" />
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 md:space-y-3 text-xs md:text-sm text-muted-foreground min-w-0">
                <p className="line-clamp-2 md:line-clamp-none">
                  <LocalizedText id="pubForTeachersDesc" />
                </p>
                <ul className="space-y-1.5 md:space-y-2 text-foreground min-w-0">
                  <li className="flex items-center gap-2 min-w-0">
                    <Layers className="h-3.5 w-3.5 md:h-4 md:w-4 text-sky-500 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 truncate md:whitespace-normal">
                      <LocalizedText id="pubForTeachersBullet1" />
                    </span>
                  </li>
                  <li className="flex items-center gap-2 min-w-0">
                    <FileText className="h-3.5 w-3.5 md:h-4 md:w-4 text-violet-500 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 truncate md:whitespace-normal">
                      <LocalizedText id="pubForTeachersBullet2" />
                    </span>
                  </li>
                  <li className="flex items-center gap-2 min-w-0">
                    <BarChart3 className="h-3.5 w-3.5 md:h-4 md:w-4 text-amber-500 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 truncate md:whitespace-normal">
                      <LocalizedText id="pubForTeachersBullet3" />
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="min-w-0 border-emerald-500/20">
              <CardHeader>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Users className="h-4 w-4 md:h-5 md:w-5" />
                  </span>
                  <CardTitle className="text-base md:text-xl min-w-0 truncate">
                    <LocalizedText id="pubForStudentsTitle" />
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 md:space-y-3 text-xs md:text-sm text-muted-foreground min-w-0">
                <p className="line-clamp-2 md:line-clamp-none">
                  <LocalizedText id="pubForStudentsDesc" />
                </p>
                <ul className="space-y-1.5 md:space-y-2 text-foreground min-w-0">
                  <li className="flex items-center gap-2 min-w-0">
                    <BookOpen className="h-3.5 w-3.5 md:h-4 md:w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 truncate md:whitespace-normal">
                      <LocalizedText id="pubForStudentsBullet1" />
                    </span>
                  </li>
                  <li className="flex items-center gap-2 min-w-0">
                    <Clock className="h-3.5 w-3.5 md:h-4 md:w-4 text-orange-500 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 truncate md:whitespace-normal">
                      <LocalizedText id="pubForStudentsBullet2" />
                    </span>
                  </li>
                  <li className="flex items-center gap-2 min-w-0">
                    <Award className="h-3.5 w-3.5 md:h-4 md:w-4 text-rose-500 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 truncate md:whitespace-normal">
                      <LocalizedText id="pubForStudentsBullet3" />
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-6 md:py-16">
        <div className="mx-auto max-w-7xl xl:max-w-[1400px] px-3 md:px-6 lg:px-8">
          <div className="mb-4 md:mb-10 max-w-2xl">
            <h2 className="text-lg font-bold tracking-tight md:text-3xl flex items-center gap-2">
              <Sparkles className="h-4 w-4 md:h-6 md:w-6 text-amber-500 shrink-0" aria-hidden="true" />
              <LocalizedText id="pubFeaturesHeading" />
            </h2>
            <p className="mt-1 md:mt-2 text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
              <LocalizedText id="pubFeaturesSubheading" />
            </p>
          </div>
          <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <Card
                  key={feat.title}
                  className="transition-all hover:shadow-md hover:border-primary/30"
                >
                  {/* Mobile Horizontal Layout */}
                  <div className="flex items-center gap-3 p-2.5 md:hidden">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ring-1 ${feat.iconBg}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold truncate">{feat.title}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                  {/* Desktop Layout */}
                  <div className="hidden md:block">
                    <CardHeader>
                      <div className={`mb-2 flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${feat.iconBg}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <CardTitle>{feat.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {feat.description}
                      </p>
                    </CardContent>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="border-t border-border bg-card/40 py-6 md:py-16">
        <div className="mx-auto max-w-7xl xl:max-w-[1400px] px-3 md:px-6 lg:px-8">
          <div className="mb-4 md:mb-8 flex flex-row items-end justify-between gap-2">
            <div className="min-w-0">
              <h2 className="text-lg font-bold tracking-tight md:text-3xl flex items-center gap-2">
                <GraduationCap className="h-4 w-4 md:h-6 md:w-6 text-violet-500 shrink-0" aria-hidden="true" />
                <LocalizedText id="pubActiveClassesHeading" />
              </h2>
              <p className="mt-0.5 md:mt-1 text-xs md:text-base line-clamp-1 md:line-clamp-none text-muted-foreground">
                <LocalizedText id="pubActiveClassesSub" />
              </p>
            </div>
            <Button variant="outline" size="sm" asChild className="shrink-0 md:h-10 md:px-4 md:text-sm">
              <Link href="/courses">
                <span className="md:hidden">
                  <LocalizedText id="commonAll" />
                </span>
                <span className="hidden md:inline">
                  <LocalizedText id="pubBrowseAllCourses" />
                </span>
                <ChevronRight className="h-3.5 w-3.5 md:hidden" />
              </Link>
            </Button>
          </div>

          {activeClasses.length === 0 ? (
            <Card>
              <CardContent className="p-4 md:p-8 text-center text-xs md:text-sm text-muted-foreground">
                <LocalizedText id="pubNoClassesYet" />
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {activeClasses.map((cls) => {
                const classTargetHref = allowSelfRegistration
                  ? `/register?${new URLSearchParams({
                      ...(activeOrgSlug ? { org: activeOrgSlug } : {}),
                      classId: cls._id,
                    }).toString()}`
                  : activeOrgSlug
                    ? `/login?org=${encodeURIComponent(activeOrgSlug)}`
                    : "/login";

                return (
                <div key={cls._id}>
                  {/* Mobile Clickable Media-Object Card */}
                  <Link
                    href={classTargetHref}
                    aria-label={`Enroll in ${cls.name} (${cls.subjectCount} ${cls.subjectCount === 1 ? "subject" : "subjects"})`}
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
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[11px] font-medium text-secondary-foreground">
                          <BookOpen className="h-3 w-3 text-primary" />
                          {cls.subjectCount} {cls.subjectCount === 1 ? "Subject" : "Subjects"}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[11px] font-medium text-secondary-foreground">
                          <Layers className="h-3 w-3 text-primary" />
                          {cls.chapterCount} ch
                        </span>
                      </div>
                      <p className="truncate text-sm font-semibold text-foreground flex items-center gap-1.5">
                        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-primary" />
                        <span className="truncate">{cls.name}</span>
                      </p>
                      <p className="line-clamp-2 text-xs text-muted-foreground leading-snug">
                        {cls.description ||
                          "Structured curriculum with chapter-wise notes, lectures, and test series."}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                  </Link>

                  {/* Desktop Card */}
                  <Card className="hidden md:flex flex-col justify-between overflow-hidden transition-all hover:shadow-md hover:border-primary/30 h-full">
                    <div>
                      {cls.thumbnail ? (
                        <div className="h-36 w-full overflow-hidden border-b border-border bg-muted">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={cls.thumbnail}
                            alt={cls.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : null}
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Badge variant="secondary">
                              {cls.subjectCount}{" "}
                              {cls.subjectCount === 1 ? "Subject" : "Subjects"}
                            </Badge>
                            <Badge variant="outline">
                              {cls.chapterCount}{" "}
                              {cls.chapterCount === 1 ? "Chapter" : "Chapters"}
                            </Badge>
                          </div>
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        </div>
                        <CardTitle className="pt-2 text-lg">{cls.name}</CardTitle>
                      </CardHeader>
                    </div>
                    <CardContent className="space-y-4">
                      <p className="line-clamp-3 text-sm text-muted-foreground">
                        {cls.description ||
                          "Structured curriculum with chapter-wise notes, lectures, and test series."}
                      </p>
                      <Button variant="outline" className="w-full" asChild>
                        <Link href={classTargetHref}>
                          <LocalizedText
                            id={allowSelfRegistration ? "pubEnrollInClass" : "pubSignInClass"}
                            vars={{ name: cls.name }}
                          />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Student Toppers & Testimonials */}
      <TestimonialsSection
        orgName={activeOrgName}
        testimonials={activeOrgTestimonials}
        trustMetrics={activeOrgTrustMetrics}
      />

      {recentUpdates.length > 0 ? (
        <section className="border-t border-border py-6 md:py-14">
          <div className="mx-auto max-w-7xl xl:max-w-[1400px] px-3 md:px-6 lg:px-8">
            <SyllabusUpdatesSection
              updates={recentUpdates}
              orgName={activeOrgName}
              orgSlug={activeOrgSlug}
              compact
            />
          </div>
        </section>
      ) : null}

      {/* FAQ + FAQPage JSON-LD */}
      <FaqSection
        items={getPublicFaqs(activeOrgName)}
        className="border-t border-border"
      />
    </div>
  );
}
