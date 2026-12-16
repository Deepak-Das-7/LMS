"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HelpCircle,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  formatSmsHref,
  formatTelHref,
  formatWhatsAppInquiryHref,
} from "@/lib/utils/contact-links";
import { siteConfig } from "@/config/site";

const QUICK_ANSWERS = [
  {
    q: "How do I enroll?",
    a: "Click Courses -> Preview Sample on any class, then choose Register as Student using your school or coaching institute's organization code.",
  },
  {
    q: "Can I preview a lesson free?",
    a: "Yes! Every published class on the Courses catalog includes a Preview Sample drawer showing sample HTML study notes and YouTube lectures before you sign up.",
  },
  {
    q: "What study resources are included?",
    a: "Structured chapter notes (HTML + PDF), digital reference books, curated YouTube video playlists, spaced-repetition flashcards, and timed tests with autosave.",
  },
  {
    q: "Do you support multi-school portals?",
    a: "Yes. Every coaching center or school receives an isolated workspace at /org/your-code with custom branding, logo, and independent student/teacher rosters.",
  },
];

interface PublicHelpWidgetProps {
  orgName?: string | null;
  orgSlug?: string | null;
  phone?: string | null;
  email?: string | null;
}

export function PublicHelpWidget({
  orgName,
  orgSlug,
  phone,
  email,
}: PublicHelpWidgetProps) {
  const [open, setOpen] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const displayPhone = phone?.trim() || siteConfig.contactPhone;
  const displayEmail = email?.trim() || siteConfig.contactEmail;
  const dialHref = formatTelHref(displayPhone);
  const smsHref = formatSmsHref(
    displayPhone,
    `Hi ${orgName || siteConfig.shortName}, I would like information about batch enrollment and courses.`
  );
  const waHref = formatWhatsAppInquiryHref(
    displayPhone,
    `Hello ${orgName || siteConfig.shortName}, I want to ask about admissions and available classes.`
  );

  return (
    <div className="print:hidden fixed bottom-4 right-3 md:right-5 z-40">
      {open ? (
        <div
          role="dialog"
          aria-label="Admissions and Syllabus Help"
          className="w-[310px] sm:w-[350px] rounded-2xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="h-4 w-4 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">
                  {orgName || siteConfig.shortName} Admissions Help
                </p>
                <p className="text-[10px] opacity-85 truncate">
                  Public guide · No account required
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close help widget"
              className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-white/15 cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-3 text-xs">
            <p className="font-medium text-muted-foreground">
              Choose a common question:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_ANSWERS.map((item, idx) => (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                    selectedIdx === idx
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.q}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-border bg-muted/30 p-3 space-y-1">
              <p className="font-semibold text-foreground">
                {QUICK_ANSWERS[selectedIdx].q}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {QUICK_ANSWERS[selectedIdx].a}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-lg bg-muted/40 px-2.5 py-1.5 text-[11px] text-muted-foreground">
              <span>{displayPhone}</span>
              <a
                href={`mailto:${displayEmail}`}
                className="truncate text-primary hover:underline"
              >
                {displayEmail}
              </a>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-2.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                WhatsApp
              </a>
              {dialHref ? (
                <a
                  href={dialHref}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-[11px] font-semibold text-foreground hover:bg-secondary"
                >
                  <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                  Call Desk
                </a>
              ) : null}
              {smsHref ? (
                <a
                  href={smsHref}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2.5 text-[11px] font-semibold text-foreground hover:bg-secondary"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-primary shrink-0" />
                  SMS Inquiry
                </a>
              ) : null}
              <Link
                href={orgSlug ? `/contact?org=${encodeURIComponent(orgSlug)}` : "/contact"}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-primary px-2.5 text-[11px] font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                Send Message
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <Button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Admissions Help Assistant"
          className="h-11 md:h-12 rounded-full px-4 shadow-xl gap-2"
        >
          <HelpCircle className="h-4 w-4 shrink-0" />
          <span className="text-xs md:text-sm font-semibold">Help &amp; Admissions</span>
        </Button>
      )}
    </div>
  );
}
