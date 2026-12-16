"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintButton({
  label = "Print Revision Sheet",
  mobileLabel = "Print",
  className,
}: {
  label?: string;
  mobileLabel?: string;
  className?: string;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => window.print()}
      className={className}
      title="Print or save clean study sheet as PDF"
    >
      <Printer className="h-3.5 w-3.5 text-primary" />
      <span className="md:hidden">{mobileLabel}</span>
      <span className="hidden md:inline">{label}</span>
    </Button>
  );
}
