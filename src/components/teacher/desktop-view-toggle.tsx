"use client";

import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export type DesktopViewMode = "grid" | "table";

export function DesktopViewToggle({
  value,
  onChange,
}: {
  value: DesktopViewMode;
  onChange: (next: DesktopViewMode) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Desktop layout switcher"
      className="hidden md:inline-flex items-center rounded-lg border border-border bg-card p-0.5 shrink-0"
    >
      <Button
        type="button"
        size="sm"
        variant="ghost"
        onClick={() => onChange("grid")}
        className={cn(
          "h-8 px-2.5 text-xs gap-1.5",
          value === "grid"
            ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
            : "text-muted-foreground"
        )}
        title="Card grid view"
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        Cards
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        onClick={() => onChange("table")}
        className={cn(
          "h-8 px-2.5 text-xs gap-1.5",
          value === "table"
            ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
            : "text-muted-foreground"
        )}
        title="Table view"
      >
        <List className="h-3.5 w-3.5" />
        Table
      </Button>
    </div>
  );
}
