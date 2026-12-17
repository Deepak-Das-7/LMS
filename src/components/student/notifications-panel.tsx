"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUiLocale } from "@/components/common/locale-provider";

export interface NotificationItem {
  _id: string;
  type: string;
  title: string;
  message: string;
  link?: string;
  createdAt: string;
  isRead: boolean;
}

export function NotificationsPanel({
  initialItems,
}: {
  initialItems: NotificationItem[];
}) {
  const { tp } = useUiLocale();
  const [items, setItems] = useState<NotificationItem[]>(initialItems);
  const [marking, setMarking] = useState(false);

  const unreadCount = items.filter((i) => !i.isRead).length;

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
        toast.success(tp("notifToastAllRead"));
      }
    } finally {
      setMarking(false);
    }
  }

  return (
    <Card id="notifications">
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-amber-500" aria-hidden="true" />
          <CardTitle>{tp("navNotifications")}</CardTitle>
          {unreadCount > 0 ? (
            <Badge variant="default">
              {tp("notifNewCount", { count: unreadCount })}
            </Badge>
          ) : null}
        </div>
        {unreadCount > 0 ? (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              disabled={marking}
              onClick={() => void markAllRead()}
            >
              <CheckCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              <span className="hidden sm:inline">{tp("notifMarkAllRead")}</span>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/notifications">{tp("commonViewAll")}</Link>
            </Button>
          </div>
        ) : (
          <Button variant="ghost" size="sm" asChild>
            <Link href="/student/notifications">{tp("commonViewAll")}</Link>
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground py-3">
            {tp("notifEmpty")}
          </p>
        ) : (
          <div className="divide-y divide-border">
            {items.map((n) => (
              <div key={n._id}>
                {n.link ? (
                  <Link
                    href={n.link}
                    onClick={() => !n.isRead && void markOneRead(n._id)}
                    className={`md:hidden flex items-center gap-2.5 py-2 px-1 rounded-lg min-h-[44px] ${
                      !n.isRead ? "bg-accent/25" : ""
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <Badge variant="outline" className="text-[10px]">
                          {n.type}
                        </Badge>
                        <p className="text-xs font-semibold truncate">{n.title}</p>
                      </div>
                      <p className="text-[11px] text-muted-foreground line-clamp-1">{n.message}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                ) : (
                  <div
                    className={`md:hidden flex items-center justify-between gap-2 py-2 ${
                      !n.isRead ? "bg-accent/25 -mx-2 px-2 rounded-lg" : ""
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <Badge variant="outline" className="text-[10px]">
                          {n.type}
                        </Badge>
                        <p className="text-xs font-semibold truncate">{n.title}</p>
                      </div>
                      <p className="text-[11px] text-muted-foreground line-clamp-1">{n.message}</p>
                    </div>
                    {!n.isRead ? (
                      <Button variant="ghost" size="sm" onClick={() => void markOneRead(n._id)}>
                        {tp("statusRead")}
                      </Button>
                    ) : null}
                  </div>
                )}

                <div
                  className={`hidden md:flex flex-col sm:flex-row sm:items-center sm:justify-between py-3 gap-2 ${
                    !n.isRead ? "bg-accent/25 -mx-3 px-3 rounded-lg" : ""
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px]">
                        {n.type}
                      </Badge>
                      <p className="text-sm font-medium">{n.title}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">{n.message}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(n.createdAt), "MMM d, h:mm a")}
                    </span>
                    {n.link ? (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        onClick={() => !n.isRead && void markOneRead(n._id)}
                      >
                        <Link href={n.link}>{tp("commonOpen")}</Link>
                      </Button>
                    ) : !n.isRead ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => void markOneRead(n._id)}
                      >
                        {tp("notifMarkRead")}
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
