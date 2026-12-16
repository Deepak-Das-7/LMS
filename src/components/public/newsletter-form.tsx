"use client";

import { useState } from "react";
import { Loader2, MailCheck, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface NewsletterFormProps {
  orgSlug?: string;
  sourcePage?: string;
  compact?: boolean;
}

export function NewsletterForm({
  orgSlug,
  sourcePage = "footer",
  compact = true,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          sourcePage,
          orgSlug,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not subscribe right now");
        return;
      }
      setDone(true);
      setEmail("");
      toast.success(payload.message || "Subscribed to batch updates!");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
        <MailCheck className="h-4 w-4 shrink-0" />
        <span>Subscribed! Watch your inbox for upcoming batch &amp; mock test schedules.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={compact ? "flex flex-col sm:flex-row gap-2" : "flex flex-col sm:flex-row gap-2 max-w-md"}
    >
      <Input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email for batch & mock test alerts..."
        aria-label="Email address for batch announcements newsletter"
        className="flex-1 min-h-[44px] md:min-h-10 text-sm"
      />
      <Button
        type="submit"
        size="sm"
        disabled={submitting}
        className="min-h-[44px] md:min-h-10 shrink-0 px-4"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-3.5 w-3.5" />
        )}
        <span>Subscribe</span>
      </Button>
    </form>
  );
}
