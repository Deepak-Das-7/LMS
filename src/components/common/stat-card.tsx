import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

interface StatCardProps {
  title: ReactNode;
  value: string | number;
  subtitle?: ReactNode;
  icon: LucideIcon;
  tone?: "primary" | "emerald" | "amber" | "violet" | "sky" | "rose" | "indigo" | "cyan";
  href?: string;
}

const toneClasses: Record<NonNullable<StatCardProps["tone"]>, string> = {
  primary: "bg-primary/10 text-primary",
  emerald: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  amber: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  violet: "bg-violet-500/12 text-violet-600 dark:text-violet-400",
  sky: "bg-sky-500/12 text-sky-600 dark:text-sky-400",
  rose: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
  indigo: "bg-indigo-500/12 text-indigo-600 dark:text-indigo-400",
  cyan: "bg-cyan-500/12 text-cyan-600 dark:text-cyan-400",
};

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = "primary",
  href,
}: StatCardProps) {
  const card = (
    <Card
      className={cn(
        "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md h-full",
        href && "group hover:border-primary/40 cursor-pointer"
      )}
    >
      <CardContent className="flex items-center justify-between gap-2 p-5 max-md:p-2.5">
        <div className="min-w-0 space-y-1 max-md:space-y-0.5">
          <p className="text-[11px] max-md:text-[10px] max-md:leading-tight truncate font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
            <span className="truncate">{title}</span>
            {href ? (
              <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 text-primary" />
            ) : null}
          </p>
          <p className="text-2xl max-md:text-lg max-md:leading-tight font-bold tracking-tight">
            {value}
          </p>
          {subtitle ? (
            <p className="text-xs max-md:text-[11px] line-clamp-1 text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div
          className={cn(
            "flex h-12 w-12 max-md:h-9 max-md:w-9 shrink-0 items-center justify-center rounded-2xl max-md:rounded-xl",
            toneClasses[tone]
          )}
        >
          <Icon className="h-5 w-5 max-md:h-4 max-md:w-4" />
        </div>
      </CardContent>
    </Card>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="block rounded-2xl max-md:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {card}
      </Link>
    );
  }

  return card;
}
