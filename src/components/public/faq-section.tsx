"use client";

import { useId, useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { useUiLocale } from "@/components/common/locale-provider";
import { JsonLd } from "@/components/public/json-ld";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import type { FaqItem } from "@/lib/public/faqs";

export type { FaqItem };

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
  title,
  subtitle,
  id = "faq",
  contained = true,
  className,
}: FaqSectionProps) {
  const { locale } = useUiLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const resolvedTitle =
    title ??
    (locale === "hi"
      ? "अक्सर पूछे जाने वाले प्रश्न (FAQ)"
      : "Frequently Asked Questions");
  const resolvedSubtitle =
    subtitle ??
    (locale === "hi"
      ? "नामांकन, अध्ययन नोट्स, ऑनलाइन परीक्षाओं और कार्यक्षेत्रों पर छात्रों, अभिभावकों और संस्थानों के लिए स्पष्ट उत्तर।"
      : "Clear answers for students, parents, and institutes on enrollment, notes, online exams, and workspaces.");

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
            {locale === "hi" ? "सहायता एवं त्वरित उत्तर" : "Help & Quick Answers"}
          </Badge>
          <h2 className="text-lg font-bold tracking-tight md:text-3xl">
            <MessageCircle className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-cyan-500 md:h-5 md:w-5" aria-hidden="true" />
            {resolvedTitle}
          </h2>
          <p className="text-xs md:text-base line-clamp-2 md:line-clamp-none text-muted-foreground">
            {resolvedSubtitle}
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
