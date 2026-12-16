"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Mail, MailCheck } from "lucide-react";
import { toast } from "sonner";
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

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [organizationSlug, setOrganizationSlug] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          organizationSlug: organizationSlug.trim(),
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        toast.error(payload.message || "Could not process request");
        return;
      }
      setSent(true);
      toast.success("Password reset request processed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Mail className="h-5 w-5 text-primary" />
          Forgot Password
        </CardTitle>
        <CardDescription>
          Enter your account email and organization workspace code to receive a password reset link.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {sent ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs md:text-sm text-emerald-700 dark:text-emerald-300 flex items-start gap-2">
              <MailCheck className="h-4 w-4 shrink-0 mt-0.5" />
              <p>
                If an active account matches that email and organization, password reset instructions have been processed.
              </p>
            </div>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/login">
                <ArrowLeft className="h-4 w-4" />
                Back to Sign In
              </Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="fp-org">Organization Code (optional)</Label>
              <Input
                id="fp-org"
                value={organizationSlug}
                onChange={(e) => setOrganizationSlug(e.target.value)}
                placeholder="e.g. apex-academy"
                className="max-md:text-base"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fp-email">Email Address</Label>
              <Input
                id="fp-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="max-md:text-base"
              />
            </div>
            <Button type="submit" disabled={submitting} className="w-full min-h-11">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Send Reset Link
            </Button>
            <div className="text-center pt-1">
              <Link href="/login" className="text-xs text-primary hover:underline">
                Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
