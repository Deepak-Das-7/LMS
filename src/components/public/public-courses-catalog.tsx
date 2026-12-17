"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardCheck,
  Compass,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  Library,
  PlayCircle,
  Search,
  Smile,
  UserPlus,
  LogIn,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/common/empty-state";
import { useUiLocale } from "@/components/common/locale-provider";
import { CoursePreviewDrawer } from "@/components/public/course-preview-drawer";
import { SocialShareBar } from "@/components/public/social-share-bar";
import {
  GRADE_BAND_OPTIONS,
  matchesGradeBand,
  type GradeBandKey,
} from "@/lib/public/grade-bands";
import { cn } from "@/lib/utils/cn";
import type { PublicClassItem } from "@/types/public-catalog";

export type { PublicClassItem };

export function PublicCoursesCatalog({
  classesData,
  orgSlug,
  allowSelfRegistration = true,
  isSignedIn = false,
  baseUrl = "http://localhost:3000",
  sharePathPrefix = "/courses",
  initialPreviewCourseId,
}: {
  classesData: PublicClassItem[];
  orgSlug?: string;
  allowSelfRegistration?: boolean;
  isSignedIn?: boolean;
  baseUrl?: string;
  sharePathPrefix?: string;
  initialPreviewCourseId?: string;
}) {
  const { tp } = useUiLocale();
  const [search, setSearch] = useState("");
  const [gradeBand, setGradeBand] = useState<GradeBandKey>("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [previewCourseId, setPreviewCourseId] = useState<string | null>(() =>
    initialPreviewCourseId && classesData.some((c) => c._id === initialPreviewCourseId)
      ? initialPreviewCourseId
      : null
  );

  const previewCourse = useMemo(
    () => classesData.find((c) => c._id === previewCourseId) ?? null,
    [classesData, previewCourseId]
  );

  function buildCourseShareUrl(classId: string) {
    const cleanBase = baseUrl.replace(/\/+$/, "");
    const cleanPrefix = sharePathPrefix.startsWith("/")
      ? sharePathPrefix
      : `/${sharePathPrefix}`;
    const params = new URLSearchParams();
    if (orgSlug && cleanPrefix === "/courses") {
      params.set("org", orgSlug);
    }
    params.set("course", classId);
    const qs = params.toString();
    return `${cleanBase}${cleanPrefix}${qs ? `?${qs}` : ""}#course-${classId}`;
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return classesData.filter((c) => {
      if (!matchesGradeBand(c.name, gradeBand)) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.subjects.some((s) => s.name.toLowerCase().includes(q))
      );
    });
  }, [classesData, search, gradeBand]);

  function getTargetHref(classId: string) {
    if (isSignedIn) return "/student/classes";
    if (!allowSelfRegistration) {
      return orgSlug ? `/login?org=${encodeURIComponent(orgSlug)}` : "/login";
    }
    const params = new URLSearchParams();
    if (orgSlug) params.set("org", orgSlug);
    params.set("classId", classId);
    return `/register?${params.toString()}`;
  }

  if (classesData.length === 0) {
    return (
      <EmptyState
        icon={GraduationCap}
        title="No active classes published yet"
        description="Once a teacher creates and activates classes, they will appear here."
        action={
          <Button asChild>
            <Link href={orgSlug ? `/login?org=${encodeURIComponent(orgSlug)}` : "/login"}>
              Teacher Login
            </Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="min-w-0 space-y-3 md:space-y-6">
      <Card>
        <CardContent className="p-2.5 md:p-4 space-y-2.5 min-w-0">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={tp("coursesSearchPlaceholder")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 max-md:h-9 w-full"
              />
            </div>
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground shrink-0 max-sm:flex-wrap max-sm:gap-1">
              <span className="min-w-0">
                Showing <strong className="text-foreground">{filtered.length}</strong> of{" "}
                {classesData.length} classes
              </span>
              {!allowSelfRegistration ? (
                <Badge variant="outline" className="shrink-0">
                  Teacher-Managed Enrollment
                </Badge>
              ) : null}
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter courses by grade level"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 -mx-1 px-1"
          >
            {GRADE_BAND_OPTIONS.map((band) => {
              const active = gradeBand === band.key;
              const bandLabels: Record<GradeBandKey, string> = {
                ALL: tp("coursesBandAll"),
                "1-5": tp("coursesBand15"),
                "6-8": tp("coursesBand68"),
                "9-10": tp("coursesBand910"),
                "11-12": tp("coursesBand1112"),
              };
              const bandIcons = {
                ALL: { Icon: Layers, color: "text-blue-500" },
                "1-5": { Icon: Smile, color: "text-emerald-500" },
                "6-8": { Icon: Compass, color: "text-sky-500" },
                "9-10": { Icon: BookOpen, color: "text-violet-500" },
                "11-12": { Icon: Award, color: "text-amber-500" },
              } as const;
              const BandIcon = bandIcons[band.key].Icon;
              return (
                <button
                  key={band.key}
                  type="button"
                  onClick={() => setGradeBand(band.key)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium shrink-0 min-h-[38px] md:min-h-8 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-2xs"
                      : "border-border bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <BandIcon
                    className={cn("h-3.5 w-3.5 shrink-0", active ? "text-primary-foreground" : bandIcons[band.key].color)}
                    aria-hidden="true"
                  />
                  <span>{bandLabels[band.key] ?? band.label}</span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title={tp("coursesNoMatching")}
          description={
            search
              ? `Nothing matched "${search}" in this grade filter.`
              : "No active classes match the selected grade band."
          }
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch("");
                setGradeBand("ALL");
              }}
            >
              {tp("coursesResetFilters")}
            </Button>
          }
        />
      ) : (
        <div className="grid min-w-0 gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((cls) => {
            const href = getTargetHref(cls._id);
            const isExpanded = expandedId === cls._id;
            const totalMaterials = cls.noteCount + cls.videoCount + cls.bookCount;
            const shareUrl = buildCourseShareUrl(cls._id);
            const isHighlighted = initialPreviewCourseId === cls._id;

            return (
              <div key={cls._id} id={`course-${cls._id}`} className="min-w-0">
                {/* Mobile Clickable Horizontal Media-Object Card + Sibling Preview/Share Strip */}
                <div
                  className={cn(
                    "md:hidden min-w-0 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all",
                    isHighlighted && "border-primary ring-2 ring-primary/20"
                  )}
                >
                  <Link
                    href={href}
                    aria-label={`${cls.name} (${cls.subjects.length} subjects, ${cls.chapterCount} chapters)`}
                    className="group flex items-center gap-3 rounded-lg active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-w-0"
                  >
                    {cls.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cls.thumbnail}
                        alt={cls.name}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                      />
                    ) : (
                      <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                        <GraduationCap className="h-6 w-6" />
                        <span className="text-[10px] font-bold mt-0.5">
                          {cls.subjects.length} Sub
                        </span>
                      </div>
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[10px] font-medium text-secondary-foreground shrink-0">
                          <Layers className="h-2.5 w-2.5 text-primary shrink-0" />
                          {cls.chapterCount} ch
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0 text-[10px] font-medium text-secondary-foreground shrink-0">
                          <FileText className="h-2.5 w-2.5 text-primary shrink-0" />
                          {totalMaterials} items
                        </span>
                        {cls.testCount > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 px-2 py-0 text-[10px] font-medium text-amber-700 dark:text-amber-300 shrink-0">
                            {cls.testCount} tests
                          </span>
                        ) : null}
                      </div>
                      <p className="min-w-0 truncate text-sm font-semibold text-foreground">
                        {cls.name}
                      </p>
                      <p className="min-w-0 line-clamp-1 text-xs text-muted-foreground">
                        {cls.description ||
                          "Includes chapter-wise study notes, lectures, and test series."}
                      </p>
                      {cls.subjects.length > 0 ? (
                        <p className="min-w-0 truncate text-[11px] text-primary/90">
                          {cls.subjects.slice(0, 4).map((s) => s.name).join(" · ")}
                          {cls.subjects.length > 4 ? ` +${cls.subjects.length - 4}` : ""}
                        </p>
                      ) : null}
                    </div>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="mt-2 pt-2 border-t border-border/60 flex items-center justify-between gap-1.5 min-w-0">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setPreviewCourseId(cls._id)}
                      className="min-h-[44px] flex-1 min-w-0 gap-1.5 text-xs"
                    >
                      <Eye className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{tp("coursesPreviewSample")}</span>
                    </Button>
                    <SocialShareBar
                      url={shareUrl}
                      title={`${cls.name} — Course & Syllabus`}
                      variant="compact"
                    />
                  </div>
                </div>

                {/* Desktop Informative Card */}
                <Card
                  className={cn(
                    "hidden md:flex flex-col justify-between h-full overflow-hidden transition-all hover:shadow-md hover:border-primary/30",
                    isHighlighted && "border-primary ring-2 ring-primary/20"
                  )}
                >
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
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/12 text-violet-600 dark:text-violet-400">
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="flex items-center gap-1.5">
                          <Badge variant="secondary" className="gap-1">
                            <BookOpen className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                            {cls.subjects.length}{" "}
                            {cls.subjects.length === 1 ? "Subject" : "Subjects"}
                          </Badge>
                          <Badge variant="outline" className="gap-1">
                            <Layers className="h-3 w-3 text-sky-500" aria-hidden="true" />
                            {cls.chapterCount}{" "}
                            {cls.chapterCount === 1 ? "Chapter" : "Chapters"}
                          </Badge>
                        </div>
                      </div>
                      <CardTitle className="pt-3 text-xl">{cls.name}</CardTitle>
                    </CardHeader>
                  </div>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {cls.description ||
                        "Includes chapter-wise study notes, curated video lectures, reference books, and practice test series."}
                    </p>

                    <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-muted/40 p-2 text-center text-[11px]">
                      <div>
                        <p className="font-bold text-foreground flex items-center justify-center gap-1">
                          <FileText className="h-3 w-3 text-sky-500" aria-hidden="true" />
                          {cls.noteCount}
                        </p>
                        <p className="text-muted-foreground">Notes</p>
                      </div>
                      <div>
                        <p className="font-bold text-foreground flex items-center justify-center gap-1">
                          <PlayCircle className="h-3 w-3 text-rose-500" aria-hidden="true" />
                          {cls.videoCount}
                        </p>
                        <p className="text-muted-foreground">Videos</p>
                      </div>
                      <div>
                        <p className="font-bold text-foreground flex items-center justify-center gap-1">
                          <Library className="h-3 w-3 text-emerald-500" />
                          {cls.bookCount}
                        </p>
                        <p className="text-muted-foreground">Books</p>
                      </div>
                      <div>
                        <p className="font-bold text-foreground flex items-center justify-center gap-1">
                          <ClipboardCheck className="h-3 w-3 text-amber-500" />
                          {cls.testCount}
                        </p>
                        <p className="text-muted-foreground">Tests</p>
                      </div>
                    </div>

                    {cls.subjects.length > 0 ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                            <BookOpen className="h-3.5 w-3.5" />
                            Syllabus Subjects
                          </p>
                          {cls.subjects.length > 5 ? (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedId(isExpanded ? null : cls._id)
                              }
                              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline cursor-pointer"
                            >
                              {isExpanded ? "Show less" : `+${cls.subjects.length - 5} more`}
                              {isExpanded ? (
                                <ChevronUp className="h-3 w-3" />
                              ) : (
                                <ChevronDown className="h-3 w-3" />
                              )}
                            </button>
                          ) : null}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(isExpanded ? cls.subjects : cls.subjects.slice(0, 5)).map(
                            (sub) => (
                              <Badge key={sub._id} variant="outline" className="gap-1">
                                <span>{sub.name}</span>
                                <span className="text-[10px] text-muted-foreground">
                                  ({sub.chapterCount})
                                </span>
                              </Badge>
                            )
                          )}
                        </div>
                      </div>
                    ) : null}

                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          className="flex-1"
                          onClick={() => setPreviewCourseId(cls._id)}
                        >
                          <Eye className="h-4 w-4 text-primary" />
                          {tp("coursesPreviewSample")}
                        </Button>
                        <SocialShareBar
                          url={shareUrl}
                          title={`${cls.name} — Course & Syllabus`}
                          variant="compact"
                        />
                      </div>

                      <Button className="w-full" variant={allowSelfRegistration ? "default" : "outline"} asChild>
                        <Link href={href}>
                          {isSignedIn ? (
                            tp("coursesOpenStudentPortal")
                          ) : allowSelfRegistration ? (
                            <>
                              <UserPlus className="h-4 w-4" />
                              {tp("coursesRegisterEnroll")}
                            </>
                          ) : (
                            <>
                              <LogIn className="h-4 w-4" />
                              {tp("coursesSignInManaged")}
                            </>
                          )}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      )}

      <CoursePreviewDrawer
        course={previewCourse}
        open={Boolean(previewCourse)}
        onOpenChange={(open) => {
          if (!open) setPreviewCourseId(null);
        }}
        enrollHref={previewCourse ? getTargetHref(previewCourse._id) : "/register"}
        shareUrl={previewCourse ? buildCourseShareUrl(previewCourse._id) : baseUrl}
        allowSelfRegistration={allowSelfRegistration}
        isSignedIn={isSignedIn}
      />
    </div>
  );
}