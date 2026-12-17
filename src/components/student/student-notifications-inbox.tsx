"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  BookOpen,
  CheckCheck,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Megaphone,
  PlayCircle,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/common/empty-state";

export interface InboxNotificationItem {
  _id: string;
  type: string;
  title: string;
  message: string;
  link?: string;
  targetLabel?: string;
  createdAt: string;
  isRead: boolean;
}

const FILTER_OPTIONS = [
  { key: "ALL", label: "All" },
  { key: "UNREAD", label: "Unread" },
  { key: "SYSTEM", label: "Announcements" },
  { key: "TEST", label: "Tests" },
  { key: "NOTE", label: "Notes" },
  { key: "VIDEO", label: "Videos" },
  { key: "BOOK", label: "Books" },
] as const;

function typeIcon(type: string) {
  switch (type) {
    case "NOTE":
      return FileText;
    case "VIDEO":
      return PlayCircle;
    case "BOOK":
      return BookOpen;
    case "TEST":
    case "RESULT":
      return ClipboardCheck;
    default:
      return Megaphone;
  }
}

export function StudentNotificationsInbox({
  initialItems,
}: {
  initialItems: InboxNotificationItem[];
}) {
  const [items, setItems] = useState<InboxNotificationItem[]>(initialItems);
  const [filter, setFilter] = useState<string>("ALL");
  const [marking, setMarking] = useState(false);

  const unreadCount = items.filter((i) => !i.isRead).length;

  const filtered = useMemo(() => {
    if (filter === "ALL") return items;
    if (filter === "UNREAD") return items.filter((i) => !i.isRead);
    return items.filter((i) => i.type === filter);
  }, [items, filter]);

  async function markOneRead(id: string) {
    setItems((prev) =>
      prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
    );
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notificationId: id }),
    });
  }

  async function markAllRead() {
    setMarking(true);
    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAll: true }),
      });
      if (res.ok) {
        setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
        toast.success("All notifications marked as read");
      }
    } finally {
      setMarking(false);
    }
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary md:hidden" />
            <Bell className="hidden md:inline-block h-5 w-5 text-amber-500" aria-hidden="true" />
            Notifications &amp; Announcements
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Class updates, teacher announcements, new study uploads, and test alerts.
          </p>
        </div>
        {unreadCount > 0 ? (
          <Button
            variant="outline"
            size="sm"
            disabled={marking}
            onClick={() => void markAllRead()}
          >
            <CheckCheck className="h-4 w-4" />
            Mark all read ({unreadCount})
          </Button>
        ) : null}
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {FILTER_OPTIONS.map((opt) => (
          <Button
            key={opt.key}
            type="button"
            size="sm"
            variant={filter === opt.key ? "default" : "outline"}
            onClick={() => setFilter(opt.key)}
            className="shrink-0 max-md:h-9 max-md:px-2.5 max-md:text-xs"
          >
            {opt.label}
            {opt.key === "UNREAD" && unreadCount > 0 ? ` (${unreadCount})` : ""}
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications in this view"
          description={
            filter === "UNREAD"
              ? "You are all caught up!"
              : "Updates from your teachers and courses will appear here."
          }
        />
      ) : (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm md:text-base">
              Showing {filtered.length} updates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {filtered.map((n) => {
                const Icon = typeIcon(n.type);
                const rowClass = `flex items-center gap-3 py-2.5 md:py-3.5 px-2 -mx-2 rounded-lg transition ${
                  !n.isRead ? "bg-accent/30" : ""
                }`;

                if (n.link) {
                  return (
                    <Link
                      key={n._id}
                      href={n.link}
                      onClick={() => !n.isRead && void markOneRead(n._id)}
                      className={`${rowClass} hover:bg-accent/45 group`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Badge variant="outline" className="text-[10px]">
                            {n.type}
                          </Badge>
                          {n.targetLabel ? (
                            <Badge variant="secondary" className="text-[10px]">
                              {n.targetLabel}
                            </Badge>
                          ) : null}
                          {!n.isRead ? (
                            <Badge variant="default" className="text-[10px]">
                              New
                            </Badge>
                          ) : null}
                        </div>
                        <p className="text-xs md:text-sm font-semibold text-foreground truncate">
                          {n.title}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-2 md:line-clamp-none">
                          {n.message}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {format(new Date(n.createdAt), "MMM d, yyyy · h:mm a")}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
                    </Link>
                  );
                }

                return (
                  <div key={n._id} className={rowClass}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Badge variant="outline" className="text-[10px]">
                          {n.type}
                        </Badge>
                        {n.targetLabel ? (
                          <Badge variant="secondary" className="text-[10px]">
                            {n.targetLabel}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="text-xs md:text-sm font-semibold text-foreground">
                        {n.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{n.message}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {format(new Date(n.createdAt), "MMM d, yyyy · h:mm a")}
                      </p>
                    </div>
                    {!n.isRead ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => void markOneRead(n._id)}
                        className="shrink-0"
                      >
                        Mark read
                      </Button>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
