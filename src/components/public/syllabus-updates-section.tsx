import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Clock,
  FileText,
  Layers,
  PlayCircle,
  Rss,
} from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { PublicSyllabusUpdateItem } from "@/lib/public/updates";
import { cn } from "@/lib/utils/cn";

const kindMeta = {
  CHAPTER: { label: "Chapter", icon: Layers, variant: "secondary" as const },
  NOTE: { label: "Study Note", icon: FileText, variant: "outline" as const },
  VIDEO: { label: "Lecture", icon: PlayCircle, variant: "outline" as const },
  BOOK: { label: "Book", icon: BookOpen, variant: "outline" as const },
  TEST: { label: "Online Test", icon: ClipboardCheck, variant: "warning" as const },
};

interface SyllabusUpdatesSectionProps {
  updates: PublicSyllabusUpdateItem[];
  orgName?: string | null;
  orgSlug?: string | null;
  compact?: boolean;
  showViewAll?: boolean;
  headingAs?: "h1" | "h2";
  className?: string;
}

export function SyllabusUpdatesSection({
  updates,
  orgName,
  orgSlug,
  compact = false,
  showViewAll = true,
  headingAs = "h2",
  className,
}: SyllabusUpdatesSectionProps) {
  const HeadingTag = headingAs;
  if (updates.length === 0) return null;

  const updatesHref = orgSlug
    ? `/updates?org=${encodeURIComponent(orgSlug)}`
    : "/updates";
  const rssHref = orgSlug
    ? `/api/updates/rss?org=${encodeURIComponent(orgSlug)}`
    : "/api/updates/rss";

  return (
    <section
      aria-label="Recent Syllabus Changelog and Updates"
      className={cn("min-w-0 space-y-3 md:space-y-5", className)}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 space-y-1">
          <Badge variant="outline" className="gap-1.5">
            <Clock className="h-3 w-3 text-primary shrink-0" />
            Syllabus Changelog
          </Badge>
          <HeadingTag className="min-w-0 break-words text-base md:text-2xl font-bold tracking-tight">
            Latest Curriculum Updates{orgName ? ` · ${orgName}` : ""}
          </HeadingTag>
          <p className="min-w-0 text-xs md:text-sm text-muted-foreground">
            Newly published chapters, study notes, lectures, reference books, and online exams.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 max-sm:flex-wrap">
          <Button variant="outline" size="sm" asChild className="min-h-[40px] md:min-h-8 shrink-0">
            <a href={rssHref} target="_blank" rel="noopener noreferrer">
              <Rss className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              RSS Feed
            </a>
          </Button>
          {showViewAll ? (
            <Button variant="ghost" size="sm" asChild className="min-h-[40px] md:min-h-8 shrink-0">
              <Link href={updatesHref}>
                View All
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </Button>
          ) : null}
        </div>
      </div>

      <div
        className={cn(
          "grid gap-2 md:gap-3",
          compact ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"
        )}
      >
        {updates.map((item) => {
          const meta = kindMeta[item.kind];
          const Icon = meta.icon;
          const courseTarget = item.classId
            ? `/courses?${new URLSearchParams({
              ...(orgSlug ? { org: orgSlug } : {}),
              course: item.classId,
            }).toString()}`
            : orgSlug
              ? `/courses?org=${encodeURIComponent(orgSlug)}`
              : "/courses";

          return (
            <Link
              key={item.id}
              href={courseTarget}
              className="group block min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
            >
              <Card className="h-full pt-2 min-w-0 transition-all hover:border-primary/40 hover:shadow-sm">
                <CardContent className="p-3 md:p-4 flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <Badge variant={meta.variant} className="text-[10px] shrink-0">
                        {meta.label}
                      </Badge>
                      <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                        {format(new Date(item.updatedAt), "MMM d, yyyy")}
                      </span>
                    </div>
                    <p className="min-w-0 text-xs md:text-sm font-semibold text-foreground truncate group-hover:text-primary">
                      {item.title}
                    </p>
                    <p className="min-w-0 text-[11px] md:text-xs text-muted-foreground truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}