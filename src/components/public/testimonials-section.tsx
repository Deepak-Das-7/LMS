import { Award, ExternalLink, Quote, Star, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type {
  OrganizationTestimonialSummary,
  OrganizationTrustMetricsSummary,
} from "@/lib/tenant/resolve-org";
import { cn } from "@/lib/utils/cn";

const FALLBACK_TESTIMONIALS: OrganizationTestimonialSummary[] = [
  {
    name: "Ananya Verma",
    subtitle: "Class 10 Board Batch · Mathematics & Science",
    achievement: "98.2% Board Score",
    quote:
      "The chapter-wise HTML notes and timed mock tests helped me practice negative-marking patterns calmly before final board exams.",
    rating: 5,
  },
  {
    name: "Rohan Kulkarni",
    subtitle: "Class 12 Physics & Calculus Cohort",
    achievement: "97% Mock Series Avg",
    quote:
      "Having PDF formula sheets, curated video playlists, and instant scorecard reviews inside one student dashboard saved hours every week.",
    rating: 5,
  },
  {
    name: "Meera Nair",
    subtitle: "Parent & Foundation Scholar Mentor",
    achievement: "Consistent Weekly Streak",
    quote:
      "Clear chapter completion bars and topic-level practice drills make it effortless to spot weak concepts early and revise together.",
    rating: 5,
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

interface TestimonialsSectionProps {
  orgName?: string | null;
  testimonials?: OrganizationTestimonialSummary[];
  trustMetrics?: OrganizationTrustMetricsSummary;
  contained?: boolean;
  className?: string;
}

export function TestimonialsSection({
  orgName,
  testimonials,
  trustMetrics,
  contained = true,
  className,
}: TestimonialsSectionProps) {
  const hasOrgCustom = Boolean(testimonials && testimonials.length > 0);
  const items = hasOrgCustom ? testimonials! : FALLBACK_TESTIMONIALS;
  const hasRating =
    Boolean(trustMetrics?.ratingValue) &&
    typeof trustMetrics?.reviewCount === "number" &&
    trustMetrics.reviewCount > 0;

  return (
    <section
      aria-label="Student Toppers and Testimonials"
      className={cn("py-6 md:py-16 border-t border-border bg-card/30", className)}
    >
      <div
        className={cn(
          contained && "mx-auto max-w-7xl xl:max-w-[1400px] px-3 md:px-6 lg:px-8"
        )}
      >
        <div className="mb-4 md:mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-1 md:space-y-2">
            <Badge variant="outline" className="gap-1.5">
              <Trophy className="h-3 w-3 text-amber-500" />
              {hasOrgCustom ? `${orgName || "Institute"} Achievers` : "Learner Stories & Toppers"}
            </Badge>
            <h2 className="text-lg font-bold tracking-tight md:text-3xl flex items-center gap-2">
              Student Toppers &amp; Learning Experiences
            </h2>
            <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
              {hasOrgCustom
                ? `Highlighted results and feedback from ${orgName || "our"} students and parents.`
                : "See how structured notes, video playlists, and test analytics support daily study habits across cohorts."}
            </p>
          </div>
          {hasRating && trustMetrics ? (
            <div className="flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 self-start md:self-auto">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base md:text-lg font-extrabold text-foreground">
                    {Number(trustMetrics.ratingValue).toFixed(1)}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label={`${trustMetrics.ratingValue} out of 5 rating`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-3.5 w-3.5",
                          i < Math.round(trustMetrics.ratingValue || 5)
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/30"
                        )}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {trustMetrics.reviewCount} reviews
                  {trustMetrics.ratingSource ? ` · ${trustMetrics.ratingSource}` : ""}
                </p>
              </div>
              {trustMetrics.reviewUrl ? (
                <a
                  href={trustMetrics.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline shrink-0"
                >
                  Verify
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
            </div>
          ) : !hasOrgCustom ? (
            <Badge variant="secondary" className="self-start md:self-auto text-[11px]">
              Showcase Highlights · Configurable in Settings
            </Badge>
          ) : null}
        </div>

        <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const stars = Math.min(5, Math.max(1, item.rating || 5));
            return (
              <Card
                key={`${item.name}-${idx}`}
                className="flex pt-2 flex-col justify-between transition-all hover:shadow-md hover:border-primary/30"
              >
                <CardContent className="p-3 md:p-5 space-y-2.5 md:space-y-4">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-10 w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs md:text-sm border border-primary/20">
                        {getInitials(item.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] md:text-xs text-muted-foreground truncate">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-0.5 shrink-0 pt-0.5"
                      aria-label={`${stars} out of 5 stars`}
                    >
                      {Array.from({ length: stars }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <Quote
                      className="h-4 w-4 text-primary/25 mb-1"
                      aria-hidden="true"
                    />
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-3 md:line-clamp-none">
                      {item.quote}
                    </p>
                  </div>

                  {item.achievement ? (
                    <div className="pt-1 border-t border-border/60 flex items-center justify-between gap-2">
                      <Badge variant="success" className="gap-1">
                        <Award className="h-3 w-3 shrink-0" />
                        <span className="truncate">{item.achievement}</span>
                      </Badge>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
