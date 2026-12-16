import { Building2, CheckCircle2, Lock, ShieldCheck, Verified } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { OrganizationTrustMetricsSummary } from "@/lib/tenant/resolve-org";

interface TrustBadgesStripProps {
  orgName?: string | null;
  trustMetrics?: OrganizationTrustMetricsSummary;
  compact?: boolean;
  className?: string;
}

export function TrustBadgesStrip({
  orgName,
  trustMetrics,
  compact = false,
  className,
}: TrustBadgesStripProps) {
  const badges = [
    {
      icon: Lock,
      label: "HTTPS & Auth.js Encrypted Sessions",
    },
    {
      icon: Building2,
      label: orgName
        ? `Tenant-Isolated Portal (${orgName})`
        : "Strict Multi-Tenant Isolation",
    },
    {
      icon: ShieldCheck,
      label: "Signed Filebase & Cloudinary Storage",
    },
    {
      icon: trustMetrics?.verifiedBadgeLabel ? Verified : CheckCircle2,
      label:
        trustMetrics?.verifiedBadgeLabel ||
        trustMetrics?.accreditationText ||
        "CBSE / NCERT / State Curriculum Ready",
    },
  ];

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1.5 md:gap-2.5",
        compact && "gap-1.5",
        className
      )}
    >
      {badges.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-2.5 py-1 text-[11px] md:text-xs font-medium text-muted-foreground shadow-2xs"
          >
            <Icon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[260px]">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
