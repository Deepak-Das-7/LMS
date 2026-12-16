"use client";

import { useUiLocale } from "@/components/common/locale-provider";
import type { PortalMessageKey } from "@/lib/i18n/translations";

interface LocalizedTextProps {
  id: PortalMessageKey | string;
  vars?: Record<string, string | number>;
  fallback?: string;
  className?: string;
}

/**
 * Renders a localized string inside Server Components without introducing
 * SSR hydration mismatches when reading client locale from localStorage.
 */
export function LocalizedText({
  id,
  vars,
  fallback,
  className,
}: LocalizedTextProps) {
  const { tp } = useUiLocale();
  const text = tp(id, vars, fallback);

  if (className) {
    return <span className={className}>{text}</span>;
  }

  return <>{text}</>;
}

interface LocalizedStatusProps {
  status: string;
  fallback?: string;
  className?: string;
}

export function LocalizedStatus({
  status,
  fallback,
  className,
}: LocalizedStatusProps) {
  const { ts } = useUiLocale();
  const text = ts(status, fallback);

  if (className) {
    return <span className={className}>{text}</span>;
  }

  return <>{text}</>;
}
