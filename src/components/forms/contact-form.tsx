"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ContactForm({
  orgSlug,
  orgName,
}: {
  orgSlug?: string;
  orgName?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes("@") || message.trim().length < 5) {
      toast.error("Please complete all required fields");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          orgSlug: orgSlug || "",
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not deliver inquiry");
        return;
      }

      setSubmitted(true);
      toast.success(
        payload.message || "Your message has been delivered to our team!"
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      toast.error("Network error while sending message");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Send className="h-4 w-4 text-primary md:hidden" />
          Send {orgName ? `${orgName}` : "us"} a message
        </CardTitle>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 md:p-6 text-center space-y-2">
            <CheckCircle2 className="mx-auto h-7 w-7 md:h-8 md:w-8 text-emerald-600" />
            <p className="font-semibold text-sm md:text-base">Thank you for reaching out!</p>
            <p className="text-xs md:text-sm text-muted-foreground">
              Your inquiry has been delivered directly to {orgName ? `${orgName}'s` : "our"} staff notification inbox.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={() => setSubmitted(false)}
            >
              Send another inquiry
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-4">
            <div className="grid gap-2.5 md:gap-4 md:grid-cols-2">
              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="c-name" className="text-xs md:text-sm">Full Name</Label>
                <Input
                  id="c-name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="c-email" className="text-xs md:text-sm">Email</Label>
                <Input
                  id="c-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-1 md:space-y-2">
              <Label htmlFor="c-subj" className="text-xs md:text-sm">Subject</Label>
              <Input
                id="c-subj"
                placeholder="Class enrollment / Technical help"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className="space-y-1 md:space-y-2">
              <Label htmlFor="c-msg" className="text-xs md:text-sm">Message</Label>
              <Textarea
                id="c-msg"
                placeholder="How can we help you?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <Button type="submit" disabled={submitting} className="max-md:w-full">
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {submitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
