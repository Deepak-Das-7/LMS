"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Loader2, Shield, Trash2, UserCheck } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface GuardianLinkRow {
  _id: string;
  guardianName: string;
  guardianEmail?: string;
  expiresAt: string;
  lastAccessedAt?: string;
}

export function GuardianAccessCard({ studentId }: { studentId?: string }) {
  const [links, setLinks] = useState<GuardianLinkRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [guardianName, setGuardianName] = useState("");
  const [guardianEmail, setGuardianEmail] = useState("");
  const [creating, setCreating] = useState(false);
  const [latestUrl, setLatestUrl] = useState<string | null>(null);

  const loadLinks = useCallback(async () => {
    setLoading(true);
    try {
      const qs = studentId ? `?studentId=${encodeURIComponent(studentId)}` : "";
      const res = await fetch(`/api/guardian-links${qs}`);
      const payload = await res.json();
      if (res.ok && payload.success) {
        setLinks(payload.data || []);
      }
    } finally {
      setLoading(false);
    }
  }, [studentId]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadLinks();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadLinks]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch("/api/guardian-links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guardianName: guardianName.trim(),
          guardianEmail: guardianEmail.trim(),
          ...(studentId ? { studentId } : {}),
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not create guardian link");
        return;
      }
      setLatestUrl(payload.data.shareUrl);
      setGuardianName("");
      setGuardianEmail("");
      toast.success("Read-only parent portal link created");
      void loadLinks();
    } finally {
      setCreating(false);
    }
  }

  async function handleRevoke(id: string) {
    const res = await fetch(`/api/guardian-links/${id}`, { method: "DELETE" });
    const payload = await res.json();
    if (res.ok && payload.success) {
      setLinks((prev) => prev.filter((l) => l._id !== id));
      toast.success("Guardian link revoked");
    } else {
      toast.error(payload.message || "Could not revoke link");
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base md:text-lg">
          <UserCheck className="h-4 w-4 text-primary" />
          Parent / Guardian Read-Only Access
        </CardTitle>
        <CardDescription>
          Generate an expiring read-only progress link (/guardian/[token]) so parents can track course completion and test scores safely.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleCreate} className="grid gap-2.5 md:grid-cols-3">
          <div className="space-y-1">
            <Label htmlFor="guard-name" className="text-xs">Guardian Name</Label>
            <Input
              id="guard-name"
              placeholder="e.g. Rajesh Verma (Father)"
              value={guardianName}
              onChange={(e) => setGuardianName(e.target.value)}
              required
              minLength={2}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="guard-email" className="text-xs">Guardian Email (optional)</Label>
            <Input
              id="guard-email"
              type="email"
              placeholder="parent@example.com"
              value={guardianEmail}
              onChange={(e) => setGuardianEmail(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <Button type="submit" disabled={creating} className="w-full min-h-[40px]">
              {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Shield className="h-4 w-4" />}
              Create Share Link
            </Button>
          </div>
        </form>

        {latestUrl ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 space-y-2">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              Copy this link now (for security, the raw token is only shown once):
            </p>
            <div className="flex items-center gap-2">
              <Input readOnly value={latestUrl} className="font-mono text-xs" />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(latestUrl).then(() => {
                    toast.success("Copied guardian link");
                  });
                }}
              >
                <Copy className="h-3.5 w-3.5" />
                Copy
              </Button>
            </div>
          </div>
        ) : null}

        {loading ? (
          <p className="text-xs text-muted-foreground">Loading active guardian links...</p>
        ) : links.length === 0 ? (
          <p className="text-xs text-muted-foreground">No active parent/guardian links.</p>
        ) : (
          <div className="space-y-2">
            {links.map((item) => (
              <div
                key={item._id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border p-2.5 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold truncate">{item.guardianName}</p>
                  <p className="text-muted-foreground truncate">
                    {item.guardianEmail ? `${item.guardianEmail} · ` : ""}
                    Expires {format(new Date(item.expiresAt), "MMM d, yyyy")}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="outline">Active</Badge>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => void handleRevoke(item._id)}
                    className="h-8 px-2 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5 mr-1" />
                    Revoke
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
