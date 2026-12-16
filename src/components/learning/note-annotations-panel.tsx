"use client";

import { useEffect, useState } from "react";
import {
  Globe,
  Loader2,
  Lock,
  MessageSquarePlus,
  Pin,
  ThumbsUp,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

export interface NoteAnnotationItem {
  _id: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  quote: string;
  noteText: string;
  color: "amber" | "sky" | "emerald" | "rose";
  visibility: "CLASS" | "PRIVATE";
  isPinned: boolean;
  helpfulCount: number;
  hasMarkedHelpful: boolean;
  canDelete: boolean;
  canPin: boolean;
  createdAt: string;
}

const COLOR_STYLES: Record<NoteAnnotationItem["color"], string> = {
  amber: "border-l-4 border-l-amber-400 bg-amber-500/5",
  sky: "border-l-4 border-l-sky-400 bg-sky-500/5",
  emerald: "border-l-4 border-l-emerald-400 bg-emerald-500/5",
  rose: "border-l-4 border-l-rose-400 bg-rose-500/5",
};

export function NoteAnnotationsPanel({ noteId }: { noteId: string }) {
  const [items, setItems] = useState<NoteAnnotationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [quote, setQuote] = useState("");
  const [noteText, setNoteText] = useState("");
  const [color, setColor] = useState<NoteAnnotationItem["color"]>("amber");
  const [visibility, setVisibility] = useState<"CLASS" | "PRIVATE">("CLASS");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/notes/${noteId}/annotations`, {
          signal: controller.signal,
        });
        const payload = await res.json();
        if (res.ok && payload.success && Array.isArray(payload.data?.items)) {
          setItems(payload.data.items);
        }
      } catch {
        // Ignore aborted fetches
      } finally {
        setLoading(false);
      }
    }, 50);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [noteId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!noteText.trim() || saving) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/notes/${noteId}/annotations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quote: quote.trim(),
          noteText: noteText.trim(),
          color,
          visibility,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not post annotation");
        return;
      }
      setItems((prev) => [payload.data as NoteAnnotationItem, ...prev]);
      setQuote("");
      setNoteText("");
      toast.success("Highlight note added");
    } finally {
      setSaving(false);
    }
  }

  async function toggleHelpful(item: NoteAnnotationItem) {
    const res = await fetch(`/api/notes/${noteId}/annotations/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toggleHelpful: true }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      setItems((prev) =>
        prev.map((a) => (a._id === item._id ? (payload.data as NoteAnnotationItem) : a))
      );
    }
  }

  async function togglePin(item: NoteAnnotationItem) {
    const res = await fetch(`/api/notes/${noteId}/annotations/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPinned: !item.isPinned }),
    });
    const payload = await res.json();
    if (res.ok && payload.success) {
      const updated = payload.data as NoteAnnotationItem;
      setItems((prev) =>
        prev
          .map((a) => (a._id === item._id ? updated : a))
          .sort((a, b) => Number(b.isPinned) - Number(a.isPinned))
      );
    }
  }

  async function deleteAnnotation(annotationId: string) {
    const res = await fetch(`/api/notes/${noteId}/annotations/${annotationId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((a) => a._id !== annotationId));
      toast.success("Annotation removed");
    }
  }

  return (
    <Card>
      <CardHeader className="p-3.5 pb-2">
        <CardTitle className="text-sm flex items-center justify-between">
          <span className="flex items-center gap-2">
            <MessageSquarePlus className="h-4 w-4 text-primary" />
            Collaborative Notes &amp; Highlights ({items.length})
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3.5 pt-2 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-2.5 rounded-xl border border-border bg-muted/30 p-3">
          <Input
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Optional quoted line or formula from this note..."
            className="h-9 text-xs"
          />
          <textarea
            rows={2}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Share a key takeaway, mnemonic, or study clarification..."
            required
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs md:text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {(["amber", "sky", "emerald", "rose"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Color ${c}`}
                    onClick={() => setColor(c)}
                    className={cn(
                      "h-5 w-5 rounded-full border cursor-pointer transition",
                      c === "amber" && "bg-amber-400",
                      c === "sky" && "bg-sky-400",
                      c === "emerald" && "bg-emerald-400",
                      c === "rose" && "bg-rose-400",
                      color === c ? "ring-2 ring-primary ring-offset-1" : "opacity-65"
                    )}
                  />
                ))}
              </div>
              <select
                value={visibility}
                onChange={(e) =>
                  setVisibility(e.target.value as "CLASS" | "PRIVATE")
                }
                aria-label="Annotation visibility"
                className="h-8 rounded-md border border-input bg-background px-2 text-xs"
              >
                <option value="CLASS">Class Shared</option>
                <option value="PRIVATE">Only Me</option>
              </select>
            </div>
            <Button type="submit" size="sm" disabled={saving || !noteText.trim()}>
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Post Note"}
            </Button>
          </div>
        </form>

        {loading ? (
          <div className="flex items-center gap-2 text-xs text-muted-foreground py-3">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading annotations...
          </div>
        ) : items.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-4">
            No highlights yet. Add the first class takeaway or personal margin note above!
          </p>
        ) : (
          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {items.map((item) => (
              <div
                key={item._id}
                className={cn(
                  "rounded-lg border border-border p-3 space-y-1.5 text-xs",
                  COLOR_STYLES[item.color]
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold">{item.authorName}</span>
                    {item.isPinned && (
                      <Badge variant="default" className="text-[10px] gap-0.5 py-0">
                        <Pin className="h-2.5 w-2.5" />
                        Pinned
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-[10px] gap-0.5 py-0">
                      {item.visibility === "PRIVATE" ? (
                        <>
                          <Lock className="h-2.5 w-2.5" />
                          Private
                        </>
                      ) : (
                        <>
                          <Globe className="h-2.5 w-2.5" />
                          Class
                        </>
                      )}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {item.canPin && (
                      <button
                        type="button"
                        onClick={() => void togglePin(item)}
                        className={cn(
                          "cursor-pointer hover:text-primary",
                          item.isPinned ? "text-primary" : "text-muted-foreground"
                        )}
                        title={item.isPinned ? "Unpin" : "Pin highlight"}
                      >
                        <Pin className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {item.canDelete && (
                      <button
                        type="button"
                        onClick={() => void deleteAnnotation(item._id)}
                        className="text-muted-foreground hover:text-destructive cursor-pointer"
                        title="Delete annotation"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {item.quote && (
                  <blockquote className="rounded bg-background/70 px-2 py-1 italic text-[11px] text-muted-foreground border border-border/60">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                )}

                <p className="text-xs md:text-sm leading-relaxed">{item.noteText}</p>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => void toggleHelpful(item)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] transition cursor-pointer",
                      item.hasMarkedHelpful
                        ? "border-primary bg-primary/10 text-primary font-medium"
                        : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <ThumbsUp className="h-3 w-3" />
                    Helpful ({item.helpfulCount})
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
