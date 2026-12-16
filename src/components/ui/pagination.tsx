"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
  navLabel: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  navLabel,
  previousLabel,
  nextLabel,
  pageLabel,
  className,
}: PaginationProps) {
  const safeTotal = Math.max(1, totalPages);

  return (
    <nav
      aria-label={navLabel}
      className={cn("flex items-center justify-between gap-3", className)}
    >
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <Icon name="chevron-left" size="sm" />
        <span>{previousLabel}</span>
      </Button>

      <span className="text-sm text-foreground-muted tabular-nums">
        {pageLabel} {page} / {safeTotal}
      </span>

      <Button
        variant="outline"
        size="sm"
        disabled={page >= safeTotal}
        onClick={() => onPageChange(page + 1)}
      >
        <span>{nextLabel}</span>
        <Icon name="chevron-right" size="sm" />
      </Button>
    </nav>
  );
}
