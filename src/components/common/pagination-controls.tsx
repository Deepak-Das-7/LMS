"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PaginationMeta } from "@/types";

interface PaginationControlsProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  meta,
  onPageChange,
}: PaginationControlsProps) {
  if (meta.totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 max-md:pt-1">
      <p className="text-xs max-md:text-[11px] text-muted-foreground">
        <span className="max-md:hidden">Showing page </span>
        <span className="md:hidden">Page </span>
        <span className="font-medium text-foreground">{meta.page}</span>
        <span className="max-md:hidden"> of </span>
        <span className="md:hidden">/</span>
        <span className="font-medium text-foreground">{meta.totalPages}</span>{" "}
        <span className="max-md:hidden">({meta.total} total records)</span>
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
          <span className="max-md:sr-only">Previous</span>
          <span className="md:hidden">Prev</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={meta.page >= meta.totalPages}
          onClick={() => onPageChange(meta.page + 1)}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
