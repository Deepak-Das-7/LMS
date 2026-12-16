"use client";

import Link from "next/link";
import {
  BookOpen,
  FileText,
  GraduationCap,
  Layers,
  Lock,
  PlayCircle,
  Sparkles,
  UserPlus,
  LogIn,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUiLocale } from "@/components/common/locale-provider";
import { SocialShareBar } from "@/components/public/social-share-bar";
import { getYouTubeEmbedUrl } from "@/lib/utils/youtube";
import type { PublicClassItem } from "@/types/public-catalog";

interface CoursePreviewDrawerProps {
  course: PublicClassItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  enrollHref: string;
  shareUrl: string;
  allowSelfRegistration?: boolean;
  isSignedIn?: boolean;
}

export function CoursePreviewDrawer({
  course,
  open,
  onOpenChange,
  enrollHref,
  shareUrl,
  allowSelfRegistration = true,
  isSignedIn = false,
}: CoursePreviewDrawerProps) {
  const { tp } = useUiLocale();
  if (!course) return null;

  const sample = course.samplePreview;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        aria-describedby={undefined}
        className="w-full max-w-none sm:w-[92vw] sm:max-w-2xl p-0 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="border-b border-border bg-card px-4 py-3.5 md:px-6 md:py-4 pr-12 shrink-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="default" className="gap-1">
              <Sparkles className="h-3 w-3" />
              {tp("previewFreeBadge")}
            </Badge>
            {sample?.subjectName ? (
              <Badge variant="outline">{sample.subjectName}</Badge>
            ) : null}
          </div>
          <SheetTitle className="text-base md:text-xl font-bold leading-tight">
            {course.name}
          </SheetTitle>
          <p className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <BookOpen className="h-3 w-3 text-primary" />
              {course.subjects.length} Subjects
            </span>
            <span className="inline-flex items-center gap-1">
              <Layers className="h-3 w-3 text-primary" />
              {course.chapterCount} Chapters
            </span>
            <span className="inline-flex items-center gap-1">
              <FileText className="h-3 w-3 text-primary" />
              {course.noteCount + course.bookCount} Notes &amp; Books
            </span>
            <span className="inline-flex items-center gap-1">
              <PlayCircle className="h-3 w-3 text-violet-500" />
              {course.videoCount} Videos
            </span>
          </p>
        </div>

        {/* Scrollable Sample Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 md:px-6 md:py-5 space-y-4">
          {sample?.chapterTitle ? (
            <div className="rounded-xl border border-border bg-muted/30 p-3 md:p-4 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                {tp("previewSampleChapter")}
              </p>
              <h3 className="text-sm md:text-base font-bold text-foreground">
                {sample.chapterTitle}
              </h3>
              {sample.chapterDescription ? (
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {sample.chapterDescription}
                </p>
              ) : null}
            </div>
          ) : null}

          {sample?.video ? (
            <div className="space-y-2 rounded-xl border border-border bg-card p-3 md:p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <PlayCircle className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" />
                  <h4 className="text-xs md:text-sm font-semibold truncate">
                    Sample Video Lecture: {sample.video.title}
                  </h4>
                </div>
                {sample.video.duration ? (
                  <Badge variant="secondary" className="shrink-0">
                    {sample.video.duration}
                  </Badge>
                ) : null}
              </div>

              <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-black">
                <iframe
                  src={getYouTubeEmbedUrl(sample.video.youtubeVideoId)}
                  title={sample.video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>

              {sample.video.description ? (
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {sample.video.description}
                </p>
              ) : null}
            </div>
          ) : null}

          {sample?.note ? (
            <div className="space-y-2.5 rounded-xl border border-border bg-card p-3 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="h-4 w-4 text-primary shrink-0" />
                  <h4 className="text-xs md:text-sm font-semibold truncate">
                    Sample Study Note: {sample.note.title}
                  </h4>
                </div>
                <Badge variant={sample.note.type === "PDF" ? "warning" : "secondary"}>
                  {sample.note.type} Preview
                </Badge>
              </div>

              {sample.note.type === "HTML" && sample.note.excerptHtml ? (
                <div className="relative">
                  <article
                    className="lms-note-prose text-xs md:text-sm"
                    dangerouslySetInnerHTML={{ __html: sample.note.excerptHtml }}
                  />
                  {sample.note.isExcerpt ? (
                    <div className="mt-3 rounded-xl border border-primary/25 bg-primary/5 p-3 flex items-start gap-2.5">
                      <Lock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        This is a free sample excerpt. Register or sign in to unlock the full chapter note, flashcards, AI Tutor explanations, downloadable PDFs, and topic tests.
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {sample.note.description ? (
                    <p className="text-xs md:text-sm text-foreground leading-relaxed">
                      {sample.note.description}
                    </p>
                  ) : null}
                  <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 flex items-start gap-2.5">
                    <Lock className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Full PDF study packets, inline document viewer access, and permitted downloads are protected for enrolled students only. Enroll in {course.name} to access full materials.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : null}

          {!sample?.note && !sample?.video ? (
            <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2 text-center">
              <GraduationCap className="h-8 w-8 text-primary mx-auto" />
              <h4 className="text-sm font-semibold">Syllabus &amp; Course Overview</h4>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                {course.description ||
                  "Explore structured subjects, sequenced chapters, and online assessments after enrolling in this class."}
              </p>
            </div>
          ) : null}

          {course.subjects.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Included Syllabus Subjects
              </p>
              <div className="flex flex-wrap gap-1.5">
                {course.subjects.map((sub) => (
                  <Badge key={sub._id} variant="outline" className="gap-1">
                    <span>{sub.name}</span>
                    <span className="text-[10px] text-muted-foreground">
                      ({sub.chapterCount} ch)
                    </span>
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Sticky Footer CTA + Social Share */}
        <div className="border-t border-border bg-card px-4 py-3 md:px-6 md:py-4 shrink-0 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <Button size="lg" className="w-full sm:w-auto sm:flex-1 min-h-[44px]" asChild>
            <Link href={enrollHref}>
              {isSignedIn ? (
                <>
                  <GraduationCap className="h-4 w-4" />
                  Open in Student Portal
                </>
              ) : allowSelfRegistration ? (
                <>
                  <UserPlus className="h-4 w-4" />
                  Register &amp; Unlock Full Course
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  Sign In to Access
                </>
              )}
            </Link>
          </Button>
          <SocialShareBar
            url={shareUrl}
            title={`${course.name} — Free Sample & Syllabus`}
            variant="compact"
            showCopy
            className="justify-center sm:justify-end"
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
