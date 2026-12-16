"use client";

import { useId, useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { JsonLd } from "@/components/public/json-ld";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export function getPublicFaqs(orgName?: string | null): FaqItem[] {
  const workspaceLabel = orgName || "your coaching institute or school";
  return [
    {
      category: "Enrollment",
      question: "How do students enroll in a class or coaching batch?",
      answer: `Open the Courses catalog or your institute's portal link, select the class you want to join, and complete student registration using your organization code. For ${workspaceLabel}, enrollments either activate immediately or enter teacher approval depending on organization settings.`,
    },
    {
      category: "Study Materials",
      question: "What formats of notes, books, and lectures are included?",
      answer:
        "Chapters combine interactive HTML study notes with colored formula callouts, secure PDF notes (view-only or downloadable per teacher policy), digital reference books, curated YouTube lecture playlists with progress tracking, and spaced-repetition flashcards.",
    },
    {
      category: "Online Tests",
      question: "How do timed online exams and Practice Quiz Lab work?",
      answer:
        "Timed tests support single-choice MCQs, True/False, and Multi-Select questions with automatic answer autosave, page-refresh recovery, mark-for-review navigation, optional negative marking, and instant detailed scorecards. Students can also launch topic-wise practice drills anytime.",
    },
    {
      category: "Multi-Org",
      question: "How do multiple schools or coaching institutes use one LMS?",
      answer:
        "Each school or coaching institute operates inside its own isolated multi-tenant workspace with a dedicated public portal URL (/org/your-slug), custom logo and brand colors, role-based staff accounts, and strict tenant separation for all student data and materials.",
    },
    {
      category: "Preview & Access",
      question: "Can students and parents preview a chapter before registering?",
      answer:
        "Yes. Prospective students and parents can click Preview Sample on published courses in the public catalog to inspect a free sample chapter note excerpt or lecture preview before creating an account.",
    },
    {
      category: "Devices",
      question: "Does EduPulse LMS work on mobile phones, tablets, and laptops?",
      answer:
        "Yes. Every public page, course reader, video lecture, and exam screen adapts automatically across 360px smartphones, tablets, and multi-column desktop screens in both light and dark modes.",
    },
  ];
}

interface FaqSectionProps {
  items: FaqItem[];
  title?: string;
  subtitle?: string;
  id?: string;
  contained?: boolean;
  className?: string;
}

export function FaqSection({
  items,
  title = "Frequently Asked Questions",
  subtitle = "Clear answers for students, parents, and institutes on enrollment, notes, online exams, and workspaces.",
  id = "faq",
  contained = true,
  className,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  if (items.length === 0) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id={id} className={cn("py-6 md:py-16", className)}>
      <JsonLd data={faqSchema} />
      <div
        className={cn(
          contained && "mx-auto max-w-7xl xl:max-w-[1400px] px-3 md:px-6 lg:px-8"
        )}
      >
        <div className="mb-4 md:mb-8 max-w-2xl space-y-1 md:space-y-2">
          <Badge variant="outline" className="gap-1.5">
            <HelpCircle className="h-3 w-3 text-primary" />
            Help &amp; Quick Answers
          </Badge>
          <h2 className="text-lg font-bold tracking-tight md:text-3xl">
            {title}
          </h2>
          <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
            {subtitle}
          </p>
        </div>

        <div className="grid gap-2.5 md:gap-4 md:grid-cols-2">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `${baseId}-faq-btn-${idx}`;
            const panelId = `${baseId}-faq-panel-${idx}`;

            return (
              <div
                key={item.question}
                className={cn(
                  "rounded-xl border bg-card transition-colors",
                  isOpen ? "border-primary/40 shadow-xs" : "border-border"
                )}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full min-h-[44px] items-center justify-between gap-3 px-3.5 py-2.5 md:px-5 md:py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
                >
                  <div className="min-w-0 space-y-0.5">
                    {item.category ? (
                      <span className="block text-[10px] md:text-[11px] font-semibold uppercase tracking-wider text-primary">
                        {item.category}
                      </span>
                    ) : null}
                    <span className="block text-xs md:text-sm font-semibold text-foreground leading-snug">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180 text-primary"
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-3.5 pb-3 md:px-5 md:pb-4 text-xs md:text-sm text-muted-foreground leading-relaxed border-t border-border/60 pt-2.5"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
