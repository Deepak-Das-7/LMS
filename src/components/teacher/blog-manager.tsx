"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Newspaper,
  Plus,
  Trash2,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  FileUploadField,
  type UploadedFileValue,
} from "@/components/common/file-upload-field";

export interface TeacherBlogRow {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  coverImage?: string;
  category: string;
  tags: string[];
  authorName: string;
  status: "DRAFT" | "PUBLISHED";
  publishedAt?: string;
  createdAt: string;
}

export function BlogManager({
  initialPosts,
  orgSlug,
}: {
  initialPosts: TeacherBlogRow[];
  orgSlug: string;
}) {
  const router = useRouter();
  const [posts, setPosts] = useState<TeacherBlogRow[]>(initialPosts);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("Study Guides");
  const [tagsRaw, setTagsRaw] = useState("");
  const [contentHtml, setContentHtml] = useState(
    "<p>Share clear study tips, exam date announcements, or syllabus guidance for students and parents.</p>"
  );
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">("PUBLISHED");
  const [coverFile, setCoverFile] = useState<UploadedFileValue | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          excerpt,
          category,
          tags: tagsRaw
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          contentHtml,
          coverImage: coverFile?.fileKey || "",
          status,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not create article");
        return;
      }
      setPosts((prev) => [payload.data, ...prev]);
      setTitle("");
      setExcerpt("");
      setTagsRaw("");
      setCoverFile(null);
      toast.success("Article saved");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish(post: TeacherBlogRow) {
    const nextStatus = post.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    setBusyId(post._id);
    try {
      const res = await fetch(`/api/blog/${post._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const payload = await res.json();
      if (res.ok && payload.success) {
        setPosts((prev) =>
          prev.map((p) => (p._id === post._id ? payload.data : p))
        );
        toast.success(
          nextStatus === "PUBLISHED" ? "Article published" : "Moved to draft"
        );
        router.refresh();
      } else {
        toast.error(payload.message || "Update failed");
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/blog/${id}`, { method: "DELETE" });
      const payload = await res.json();
      if (res.ok && payload.success) {
        setPosts((prev) => prev.filter((p) => p._id !== id));
        toast.success("Article deleted");
        router.refresh();
      } else {
        toast.error(payload.message || "Delete failed");
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight flex items-center gap-2">
            <Newspaper className="h-5 w-5 text-primary" />
            Articles, News &amp; Exam Guides
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Publish public blog articles and exam circulars under /blog for @{orgSlug}.
          </p>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href={`/blog?org=${encodeURIComponent(orgSlug)}`} target="_blank">
            View Public Blog
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base md:text-lg flex items-center gap-2">
            <Plus className="h-4 w-4 text-primary" />
            Publish New Article
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="space-y-3 md:space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1 md:col-span-2">
                <Label htmlFor="blog-title">Headline</Label>
                <Input
                  id="blog-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Class 10 CBSE Board Science Revision Roadmap"
                  required
                  minLength={4}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="blog-category">Category</Label>
                <Input
                  id="blog-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Study Guides"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="blog-excerpt">Short Summary Excerpt</Label>
              <Textarea
                id="blog-excerpt"
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Concise 1-2 line overview shown in blog listings and search results..."
                required
                minLength={10}
              />
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="blog-tags">Tags (comma-separated)</Label>
                <Input
                  id="blog-tags"
                  value={tagsRaw}
                  onChange={(e) => setTagsRaw(e.target.value)}
                  placeholder="CBSE, Class 10, Revision"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="blog-status">Publication Status</Label>
                <select
                  id="blog-status"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as "DRAFT" | "PUBLISHED")
                  }
                  className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="PUBLISHED">PUBLISHED (Live on /blog)</option>
                  <option value="DRAFT">DRAFT (Teachers only)</option>
                </select>
              </div>
            </div>

            <FileUploadField
              label="Cover Image (optional)"
              category="thumbnails"
              accept="image/jpeg,image/png,image/webp"
              value={coverFile}
              onUploaded={setCoverFile}
            />

            <div className="space-y-1">
              <Label htmlFor="blog-html">Article Body (HTML supported)</Label>
              <Textarea
                id="blog-html"
                rows={6}
                value={contentHtml}
                onChange={(e) => setContentHtml(e.target.value)}
                required
                minLength={20}
              />
            </div>

            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Save Article
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        {posts.map((post) => (
          <Card key={post._id}>
            <CardContent className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge
                      variant={
                        post.status === "PUBLISHED" ? "success" : "secondary"
                      }
                    >
                      {post.status}
                    </Badge>
                    <Badge variant="outline">{post.category}</Badge>
                  </div>
                  <h3 className="font-semibold text-sm md:text-base truncate">
                    {post.title}
                  </h3>
                </div>
                <span className="text-[11px] text-muted-foreground shrink-0">
                  {format(
                    new Date(post.publishedAt || post.createdAt),
                    "MMM d, yyyy"
                  )}
                </span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busyId === post._id}
                  onClick={() => void handleTogglePublish(post)}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                  {post.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                </Button>
                {post.status === "PUBLISHED" ? (
                  <Button type="button" size="sm" variant="ghost" asChild>
                    <Link
                      href={`/blog/${encodeURIComponent(post.slug)}?org=${encodeURIComponent(orgSlug)}`}
                      target="_blank"
                    >
                      Open
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </Link>
                  </Button>
                ) : null}
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={busyId === post._id}
                  onClick={() => void handleDelete(post._id)}
                  className="text-destructive hover:text-destructive ml-auto"
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
