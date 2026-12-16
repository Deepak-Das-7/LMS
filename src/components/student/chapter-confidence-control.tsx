"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { REVISION_CONFIDENCE, type RevisionConfidence } from "@/constants/roles";
import { useUiLocale } from "@/components/common/locale-provider";
import { CONFIDENCE_OPTIONS } from "@/lib/student/confidence";
import { cn } from "@/lib/utils/cn";

const iconMap = {
  [REVISION_CONFIDENCE.NEEDS_REVISION]: RotateCcw,
  [REVISION_CONFIDENCE.PRACTICED]: Sparkles,
  [REVISION_CONFIDENCE.MASTERED]: CheckCircle2,
} as const;

const activeStyles: Record<RevisionConfidence, string> = {
  [REVISION_CONFIDENCE.NEEDS_REVISION]:
    "border-amber-500/60 bg-amber-500/15 text-amber-800 dark:text-amber-300 font-semibold",
  [REVISION_CONFIDENCE.PRACTICED]:
    "border-blue-500/60 bg-blue-500/15 text-blue-800 dark:text-blue-300 font-semibold",
  [REVISION_CONFIDENCE.MASTERED]:
    "border-emerald-500/60 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-semibold",
};

interface ChapterConfidenceControlProps {
  chapterId: string;
  initialStatus: RevisionConfidence | null;
  onStatusChange?: (next: RevisionConfidence | null) => void;
  compact?: boolean;
}

export function ChapterConfidenceControl({
  chapterId,
  initialStatus,
  onStatusChange,
  compact = false,
}: ChapterConfidenceControlProps) {
  const { locale, tp } = useUiLocale();
  const [status, setStatus] = useState<RevisionConfidence | null>(initialStatus);
  const [saving, setSaving] = useState(false);

  async function handleSelect(option: RevisionConfidence) {
    if (saving) return;
    const prev = status;
    const next: RevisionConfidence | null = prev === option ? null : option;

    setStatus(next);
    onStatusChange?.(next);
    setSaving(true);

    try {
      const res = await fetch(`/api/chapters/${chapterId}/confidence`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        setStatus(prev);
        onStatusChange?.(prev);
        toast.error(payload.message || "Could not save revision status");
        return;
      }
      toast.success(payload.message || "Revision confidence updated");
    } catch {
      setStatus(prev);
      onStatusChange?.(prev);
      toast.error("Network error updating revision confidence");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      role="group"
      aria-label={tp("revStatusLabel")}
      className="print:hidden flex flex-wrap items-center gap-1.5"
    >
      {!compact ? (
        <span className="text-[11px] font-medium text-muted-foreground mr-0.5">
          {tp("revStatusLabel")}
        </span>
      ) : null}
      {CONFIDENCE_OPTIONS.map((opt) => {
        const Icon = iconMap[opt.value];
        const active = status === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            disabled={saving}
            aria-pressed={active}
            onClick={() => void handleSelect(opt.value)}
            className={cn(
              "inline-flex items-center gap-1 rounded-full border transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              compact
                ? "px-2 py-1 text-[11px] min-h-8"
                : "px-2.5 py-1 text-xs min-h-9 md:min-h-8",
              active
                ? activeStyles[opt.value]
                : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted/60"
            )}
          >
            <Icon className="h-3 w-3 shrink-0" />
            <span>
              {locale === "en" && compact ? opt.shortLabel : tp(opt.labelKey)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
