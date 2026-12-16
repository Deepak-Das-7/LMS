import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-12 max-md:px-4 max-md:py-6 text-center",
        className
      )}
    >
      <div className="mb-3 max-md:mb-2 flex h-12 w-12 max-md:h-10 max-md:w-10 items-center justify-center rounded-full bg-secondary text-muted-foreground">
        <Icon className="h-6 w-6 max-md:h-5 max-md:w-5" />
      </div>
      <h3 className="text-base max-md:text-sm font-semibold">{title}</h3>
      {description ? (
        <p className="mt-1 max-w-md text-sm max-md:text-xs max-md:line-clamp-2 text-muted-foreground">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-4 max-md:mt-3">{action}</div> : null}
    </div>
  );
}
