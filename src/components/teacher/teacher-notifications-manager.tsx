"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCheck,
  Loader2,
  Megaphone,
  Plus,
  Send,
  Trash2,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { NOTIFICATION_TYPES } from "@/constants/roles";

export interface TeacherNotificationRow {
  _id: string;
  type: string;
  title: string;
  message: string;
  link?: string;
  targetLabel: string;
  createdAt: string;
  isRead: boolean;
  canDelete: boolean;
}

interface TargetOption {
  _id: string;
  label: string;
}

export function TeacherNotificationsManager({
  initialItems,
  classes,
  students,
}: {
  initialItems: TeacherNotificationRow[];
  classes: TargetOption[];
  students: TargetOption[];
}) {
  const [items, setItems] = useState<TeacherNotificationRow[]>(initialItems);
  const [filter, setFilter] = useState<"ALL" | "UNREAD">("ALL");
  const [marking, setMarking] = useState(false);

  const [composeOpen, setComposeOpen] = useState(false);
  const [targetScope, setTargetScope] = useState<"ALL_STUDENTS" | "CLASS" | "STUDENT">(
    "ALL_STUDENTS"
  );
  const [classId, setClassId] = useState(classes[0]?._id || "");
  const [recipientId, setRecipientId] = useState(students[0]?._id || "");
  const [type, setType] = useState<string>(NOTIFICATION_TYPES.SYSTEM);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [link, setLink] = useState("");
  const [sending, setSending] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<TeacherNotificationRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const unreadCount = items.filter((i) => !i.isRead).length;
  const visible = filter === "UNREAD" ? items.filter((i) => !i.isRead) : items;

  async function refreshNotifications() {
    const res = await fetch("/api/notifications");
    const payload = await res.json();
    if (res.ok && payload.success && Array.isArray(payload.data?.items)) {
      setItems(payload.data.items);
    }
  }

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
        toast.success("All alerts marked as read");
      }
    } finally {
      setMarking(false);
    }
  }

  async function handleComposeSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          message,
          type,
          targetScope,
          classId: targetScope === "CLASS" ? classId : "",
          recipientId: targetScope === "STUDENT" ? recipientId : "",
          link: link.trim(),
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not send announcement");
        return;
      }

      toast.success("Announcement published to recipients");
      setComposeOpen(false);
      setTitle("");
      setMessage("");
      setLink("");
      await refreshNotifications();
    } finally {
      setSending(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/notifications?id=${deleteTarget._id}`, {
        method: "DELETE",
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not delete notification");
        return;
      }
      setItems((prev) => prev.filter((n) => n._id !== deleteTarget._id));
      toast.success("Announcement deleted");
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-start justify-between gap-2 md:items-center">
        <div className="min-w-0">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-primary shrink-0 md:hidden" />
            <Megaphone className="hidden md:inline-block h-5 w-5 text-orange-500 shrink-0" aria-hidden="true" />
            Announcements &amp; Alerts
          </h1>
          <p className="text-xs md:text-sm line-clamp-1 md:line-clamp-none text-muted-foreground">
            Broadcast class or student announcements and track incoming enrollment or contact inquiries.
          </p>
        </div>
        <Button onClick={() => setComposeOpen(true)} className="shrink-0">
          <Plus className="h-4 w-4" />
          <span className="md:hidden">Post</span>
          <span className="hidden md:inline">Post Announcement</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <Button
            type="button"
            size="sm"
            variant={filter === "ALL" ? "default" : "outline"}
            onClick={() => setFilter("ALL")}
          >
            All ({items.length})
          </Button>
          <Button
            type="button"
            size="sm"
            variant={filter === "UNREAD" ? "default" : "outline"}
            onClick={() => setFilter("UNREAD")}
          >
            Unread ({unreadCount})
          </Button>
        </div>

        {unreadCount > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={marking}
            onClick={() => void markAllRead()}
          >
            <CheckCheck className="h-4 w-4" />
            Mark all read
          </Button>
        ) : null}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No announcements or alerts yet"
          description="Post an announcement to a class, an individual student, or your entire organization."
          action={
            <Button onClick={() => setComposeOpen(true)}>
              <Send className="h-4 w-4" />
              Post First Announcement
            </Button>
          }
        />
      ) : (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm md:text-base">
              <Bell className="h-4 w-4 text-primary" />
              Activity &amp; Sent Feed
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            {visible.map((item) => (
              <div
                key={item._id}
                className={`flex flex-col gap-2 md:flex-row md:items-center md:justify-between py-3 px-2 -mx-2 rounded-lg ${
                  !item.isRead ? "bg-accent/25" : ""
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="outline" className="text-[10px]">
                      {item.type}
                    </Badge>
                    <Badge variant="secondary" className="text-[10px]">
                      {item.targetLabel}
                    </Badge>
                    {!item.isRead ? (
                      <Badge variant="default" className="text-[10px]">
                        Unread
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.message}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {format(new Date(item.createdAt), "MMM d, yyyy · h:mm a")}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {item.link ? (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      onClick={() => !item.isRead && void markOneRead(item._id)}
                    >
                      <Link href={item.link}>Open</Link>
                    </Button>
                  ) : !item.isRead ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => void markOneRead(item._id)}
                    >
                      Mark read
                    </Button>
                  ) : null}
                  {item.canDelete ? (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      aria-label="Delete announcement"
                      onClick={() => setDeleteTarget(item)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  ) : null}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-primary" />
              Post Announcement
            </DialogTitle>
            <DialogDescription>
              Notify students in your organization with an immediate in-portal alert.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleComposeSubmit} className="space-y-2.5 md:space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1.5">
                <Label>Audience</Label>
                <select
                  value={targetScope}
                  onChange={(e) =>
                    setTargetScope(
                      e.target.value as "ALL_STUDENTS" | "CLASS" | "STUDENT"
                    )
                  }
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
                >
                  <option value="ALL_STUDENTS">All Students</option>
                  <option value="CLASS">Specific Class</option>
                  <option value="STUDENT">Specific Student</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
                >
                  <option value={NOTIFICATION_TYPES.SYSTEM}>Announcement</option>
                  <option value={NOTIFICATION_TYPES.TEST}>Exam / Test Alert</option>
                  <option value={NOTIFICATION_TYPES.NOTE}>Study Notes</option>
                  <option value={NOTIFICATION_TYPES.VIDEO}>Video Lecture</option>
                  <option value={NOTIFICATION_TYPES.BOOK}>Book / Library</option>
                </select>
              </div>
            </div>

            {targetScope === "CLASS" ? (
              <div className="space-y-1.5">
                <Label>Target Class</Label>
                <select
                  value={classId}
                  onChange={(e) => setClassId(e.target.value)}
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
                  required
                >
                  <option value="">Select class</option>
                  {classes.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            {targetScope === "STUDENT" ? (
              <div className="space-y-1.5">
                <Label>Target Student</Label>
                <select
                  value={recipientId}
                  onChange={(e) => setRecipientId(e.target.value)}
                  className="flex h-9 md:h-10 w-full rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
                  required
                >
                  <option value="">Select student</option>
                  {students.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            <div className="space-y-1.5">
              <Label>Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Midterm Syllabus & Test Schedule"
                required
                minLength={2}
                maxLength={160}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Message</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share clear instructions, schedule updates, or study reminders..."
                required
                minLength={2}
                maxLength={500}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Quick Action Route (optional)</Label>
              <div className="flex flex-wrap gap-1.5 pb-1">
                {[
                  { label: "Tests", href: "/student/tests" },
                  { label: "Notes", href: "/student/notes" },
                  { label: "Videos", href: "/student/videos" },
                  { label: "Classes", href: "/student/classes" },
                ].map((preset) => (
                  <button
                    key={preset.href}
                    type="button"
                    onClick={() => setLink(preset.href)}
                    className="rounded-full border border-border px-2.5 py-0.5 text-[11px] hover:bg-secondary cursor-pointer"
                  >
                    + {preset.label}
                  </button>
                ))}
              </div>
              <Input
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="/student/tests (optional)"
              />
            </div>

            <DialogFooter className="max-md:flex-row max-md:justify-end max-md:gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setComposeOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={sending}>
                {sending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                Publish
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Announcement"
        description={`Remove "${deleteTarget?.title}" for all recipients?`}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </div>
  );
}
