"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils/cn";

interface SocialShareBarProps {
  url: string;
  title: string;
  variant?: "full" | "compact";
  label?: string;
  showCopy?: boolean;
  className?: string;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function XBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function SocialShareBar({
  url,
  title,
  variant = "full",
  label = "Share",
  showCopy = false,
  className,
}: SocialShareBarProps) {
  const [copied, setCopied] = useState(false);

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    }
  }

  const platforms = [
    {
      name: "WhatsApp",
      href: whatsappHref,
      icon: WhatsAppIcon,
      hoverClass:
        "hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300",
    },
    {
      name: "LinkedIn",
      href: linkedInHref,
      icon: LinkedInIcon,
      hoverClass:
        "hover:border-blue-600/50 hover:bg-blue-600/10 hover:text-blue-700 dark:hover:text-blue-300",
    },
    {
      name: "X",
      href: xHref,
      icon: XBrandIcon,
      hoverClass:
        "hover:border-foreground/40 hover:bg-muted hover:text-foreground",
    },
  ];

  const isCompact = variant === "compact";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1.5",
        !isCompact && "gap-2",
        className
      )}
    >
      {!isCompact ? (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground mr-0.5">
          <Share2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>{label}:</span>
        </span>
      ) : null}

      {platforms.map((platform) => {
        const Icon = platform.icon;
        return (
          <a
            key={platform.name}
            href={platform.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share ${title} on ${platform.name}`}
            title={`Share on ${platform.name}`}
            className={cn(
              "inline-flex items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isCompact
                ? "min-h-[44px] min-w-[44px] md:min-h-9 md:min-w-9 md:h-9 md:w-9"
                : "min-h-[44px] md:min-h-9 px-3 gap-1.5 text-xs font-medium",
              platform.hoverClass
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!isCompact ? <span>{platform.name}</span> : null}
          </a>
        );
      })}

      {showCopy ? (
        <button
          type="button"
          onClick={() => void handleCopyLink()}
          aria-label={`Copy link for ${title}`}
          title="Copy link"
          className={cn(
            "inline-flex items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isCompact
              ? "min-h-[44px] min-w-[44px] md:min-h-9 md:min-w-9 md:h-9 md:w-9"
              : "min-h-[44px] md:min-h-9 px-3 gap-1.5 text-xs font-medium"
          )}
        >
          {copied ? (
            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Link2 className="h-4 w-4" />
          )}
          {!isCompact ? <span>{copied ? "Copied" : "Copy Link"}</span> : null}
        </button>
      ) : null}
    </div>
  );
}
