import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  tone?: "primary" | "emerald" | "amber" | "violet";
}

const toneClasses: Record<NonNullable<StatCardProps["tone"]>, string> = {
  primary: "bg-primary/10 text-primary",
  emerald: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  amber: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  violet: "bg-violet-500/12 text-violet-600 dark:text-violet-400",
};

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = "primary",
}: StatCardProps) {
  return (
    <Card className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex items-center justify-between gap-2 p-5 max-md:p-2.5">
        <div className="min-w-0 space-y-1 max-md:space-y-0.5">
          <p className="text-[11px] max-md:text-[10px] max-md:leading-tight truncate font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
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
}
