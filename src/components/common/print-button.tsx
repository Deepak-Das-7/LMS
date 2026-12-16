"use client";

import { Printer } from "lucide-react";
import { useUiLocale } from "@/components/common/locale-provider";
import { Button } from "@/components/ui/button";

export function PrintButton({
  label,
  mobileLabel,
  className,
}: {
  label?: string;
  mobileLabel?: string;
  className?: string;
}) {
  const { tp } = useUiLocale();
  const resolvedLabel = label ?? tp("printRevisionSheet");
  const resolvedMobileLabel = mobileLabel ?? tp("printLabelShort");

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => window.print()}
      className={className}
      title={tp("printSavePdf")}
    >
      <Printer className="h-3.5 w-3.5 text-primary" />
      <span className="md:hidden">{resolvedMobileLabel}</span>
      <span className="hidden md:inline">{resolvedLabel}</span>
    </Button>
  );
}
