"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUiLocale } from "@/components/common/locale-provider";
import type { PaginationMeta } from "@/types";

interface PaginationControlsProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  meta,
  onPageChange,
}: PaginationControlsProps) {
  const { tp } = useUiLocale();
  if (meta.totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 max-md:pt-1">
      <p className="text-xs max-md:text-[11px] text-muted-foreground">
        <span className="max-md:hidden">{tp("paginationShowingPrefix")}</span>
        <span className="md:hidden">{tp("paginationPagePrefix")}</span>
        <span className="font-medium text-foreground">{meta.page}</span>
        <span className="max-md:hidden">{tp("paginationOfSeparator")}</span>
        <span className="md:hidden">/</span>
        <span className="font-medium text-foreground">{meta.totalPages}</span>{" "}
        <span className="max-md:hidden">
          {tp("paginationTotalSuffix", { total: meta.total })}
        </span>
        <span className="md:hidden">({meta.total})</span>
      </p>
      <div className="flex items-center gap-1.5 md:gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={meta.page <= 1}
          onClick={() => onPageChange(meta.page - 1)}
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="max-md:sr-only">{tp("commonPrevious")}</span>
          <span className="md:hidden">{tp("commonPrev")}</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={meta.page >= meta.totalPages}
          onClick={() => onPageChange(meta.page + 1)}
        >
          {tp("commonNext")}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
