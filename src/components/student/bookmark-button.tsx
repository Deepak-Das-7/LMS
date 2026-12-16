"use client";

import { useCallback, useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import type { BookmarkItemType } from "@/models/Bookmark";

export function useStudentBookmarks(itemType?: BookmarkItemType) {
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      const qs = itemType ? `?itemType=${encodeURIComponent(itemType)}` : "";
      fetch(`/api/bookmarks${qs}`)
        .then((r) => r.json())
        .then((payload) => {
          if (
            !cancelled &&
            payload?.success &&
            Array.isArray(payload.data?.keys)
          ) {
            const ids = new Set<string>(
              (payload.data.keys as Array<{ itemId: string }>).map(
                (k) => k.itemId
              )
            );
            setSavedIds(ids);
          }
        })
        .catch(() => {});
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [itemType]);

  const toggleBookmark = useCallback(
    async (type: BookmarkItemType, id: string) => {
      const wasSaved = savedIds.has(id);
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (wasSaved) next.delete(id);
        else next.add(id);
        return next;
      });

      try {
        const res = await fetch("/api/bookmarks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemType: type, itemId: id, action: "toggle" }),
        });
        const payload = await res.json();
        if (!res.ok || !payload.success) {
          throw new Error(payload.message || "Failed to update bookmark");
        }
        const nowSaved = Boolean(payload.data?.bookmarked);
        setSavedIds((prev) => {
          const next = new Set(prev);
          if (nowSaved) next.add(id);
          else next.delete(id);
          return next;
        });
        toast.success(
          nowSaved ? "Saved to bookmarks" : "Removed from bookmarks"
        );
      } catch (err) {
        setSavedIds((prev) => {
          const next = new Set(prev);
          if (wasSaved) next.add(id);
          else next.delete(id);
          return next;
        });
        toast.error(
          err instanceof Error ? err.message : "Could not update bookmark"
        );
      }
    },
    [savedIds]
  );

  return { savedIds, toggleBookmark };
}

export function BookmarkButton({
  itemType,
  itemId,
  bookmarked,
  onToggle,
  showLabel = false,
  className,
}: {
  itemType: BookmarkItemType;
  itemId: string;
  bookmarked: boolean;
  onToggle?: (type: BookmarkItemType, id: string) => Promise<void> | void;
  showLabel?: boolean;
  className?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [localSaved, setLocalSaved] = useState(bookmarked);

  const effectiveSaved = onToggle ? bookmarked : localSaved;

  async function handleClick() {
    if (onToggle) {
      await onToggle(itemType, itemId);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemType, itemId, action: "toggle" }),
      });
      const payload = await res.json();
      if (res.ok && payload.success) {
        const saved = Boolean(payload.data?.bookmarked);
        setLocalSaved(saved);
        toast.success(saved ? "Saved to bookmarks" : "Removed from bookmarks");
      } else {
        toast.error(payload.message || "Could not update bookmark");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      variant={effectiveSaved ? "secondary" : "outline"}
      disabled={busy}
      onClick={() => void handleClick()}
      aria-label={effectiveSaved ? "Remove bookmark" : "Save bookmark"}
      title={effectiveSaved ? "Saved in bookmarks" : "Save for revision"}
      className={cn(className)}
    >
      <Bookmark
        className={cn(
          "h-4 w-4",
          effectiveSaved && "fill-primary text-primary"
        )}
      />
      {showLabel ? (
        <span className="hidden md:inline">
          {effectiveSaved ? "Saved" : "Save"}
        </span>
      ) : null}
    </Button>
  );
}
