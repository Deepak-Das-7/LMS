"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  ChevronRight,
  FileText,
  Library,
  PlayCircle,
  Search,
  Trash2,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";
import type { BookmarkItemType } from "@/models/Bookmark";

interface DetailedBookmarkItem {
  _id: string;
  itemType: BookmarkItemType;
  itemId: string;
  savedAt: string;
  title: string;
  subtitle: string;
  badge: string;
  thumbnail?: string;
  href: string;
  className: string;
  subjectName: string;
  chapterTitle: string;
}

export function StudentBookmarksView() {
  const [items, setItems] = useState<DetailedBookmarkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"ALL" | BookmarkItemType>("ALL");
  const [search, setSearch] = useState("");

  const fetchBookmarks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bookmarks?detailed=1");
      const payload = await res.json();
      if (res.ok && payload.success) {
        setItems(payload.data?.items || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchBookmarks();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchBookmarks]);

  async function removeBookmark(item: DetailedBookmarkItem) {
    const res = await fetch(
      `/api/bookmarks?id=${encodeURIComponent(item._id)}`,
      { method: "DELETE" }
    );
    const payload = await res.json();
    if (res.ok && payload.success) {
      toast.success("Removed from bookmarks");
      setItems((prev) => prev.filter((b) => b._id !== item._id));
    } else {
      toast.error(payload.message || "Could not remove bookmark");
    }
  }

  const filtered = items.filter((item) => {
    if (tab !== "ALL" && item.itemType !== tab) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.subjectName.toLowerCase().includes(q) ||
        item.chapterTitle.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const counts = {
    ALL: items.length,
    NOTE: items.filter((i) => i.itemType === "NOTE").length,
    VIDEO: items.filter((i) => i.itemType === "VIDEO").length,
    BOOK: items.filter((i) => i.itemType === "BOOK").length,
  };

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <Bookmark className="h-5 w-5 text-primary shrink-0" />
            Saved Bookmarks
          </h1>
          <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
            Quickly revisit notes, video lectures, and books pinned for exam revision.
          </p>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {(
            [
              { key: "ALL", label: "All" },
              { key: "NOTE", label: "Notes" },
              { key: "VIDEO", label: "Videos" },
              { key: "BOOK", label: "Books" },
            ] as const
          ).map((t) => (
            <Button
              key={t.key}
              type="button"
              size="sm"
              variant={tab === t.key ? "default" : "outline"}
              onClick={() => setTab(t.key)}
              className="shrink-0 max-md:h-8 max-md:text-xs"
            >
              {t.label} ({counts[t.key]})
            </Button>
          ))}
        </div>
      </div>

      <Card>
        <CardContent className="p-2.5 md:p-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 md:top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search your saved materials by title, subject, or chapter..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 max-md:h-9"
            />
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Skeleton className="h-24 md:h-48 w-full" />
          <Skeleton className="h-24 md:h-48 w-full" />
          <Skeleton className="h-24 md:h-48 w-full" />
          <Skeleton className="h-24 md:h-48 w-full" />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title={
            items.length === 0
              ? "No bookmarks saved yet"
              : "No matching saved materials"
          }
          description="Save notes, video lectures, or books using the Bookmark button while studying."
          action={
            <Button asChild>
              <Link href="/student/notes">Browse Study Notes</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-2.5 md:gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => {
            const TypeIcon =
              item.itemType === "NOTE"
                ? FileText
                : item.itemType === "VIDEO"
                  ? PlayCircle
                  : Library;
            const label =
              item.itemType === "NOTE"
                ? "Note"
                : item.itemType === "VIDEO"
                  ? "Video"
                  : "Book";

            return (
              <div key={item._id}>
                {/* Mobile Clickable Horizontal Media Card */}
                <Link
                  href={item.href}
                  aria-label={`Open saved ${label}: ${item.title}`}
                  className="md:hidden group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-2.5 shadow-xs transition-all hover:border-primary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover border border-border"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                      <TypeIcon className="h-6 w-6" />
                      <span className="mt-0.5 text-[10px] font-bold">{label}</span>
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1 flex-wrap">
                      <Badge variant="outline">{label}</Badge>
                      {item.subjectName ? (
                        <Badge variant="secondary" className="max-w-[110px] truncate">
                          {item.subjectName}
                        </Badge>
                      ) : null}
                    </div>
                    <p className="truncate text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="line-clamp-1 text-xs text-muted-foreground">
                      {item.chapterTitle || item.subtitle}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                </Link>

                {/* Desktop Card */}
                <Card className="hidden md:flex flex-col justify-between overflow-hidden hover:shadow-md transition-all h-full">
                  <div>
                    {item.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-32 w-full object-cover border-b border-border"
                      />
                    ) : null}
                    <CardHeader className="pb-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="outline" className="gap-1">
                          <TypeIcon className="h-3 w-3 text-primary" />
                          {label} · {item.badge}
                        </Badge>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => void removeBookmark(item)}
                          title="Remove bookmark"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                      <CardTitle className="pt-1.5 text-base line-clamp-2">
                        {item.title}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground truncate">
                        {[item.className, item.subjectName, item.chapterTitle]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </CardHeader>
                  </div>
                  <CardContent className="space-y-3">
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {item.subtitle}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-[11px] text-muted-foreground">
                        Saved {format(new Date(item.savedAt), "MMM d")}
                      </span>
                      <Button size="sm" asChild>
                        <Link href={item.href}>
                          Open
                          <ArrowRight className="h-3.5 w-3.5" />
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
    </div>
  );
}
