"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import { Pagination } from "@/components/ui";

export interface PagePaginationProps {
  /** Route path without query string, e.g. `/products` or `/stores`. */
  basePath: string;
  locale: Locale;
  page: number;
  totalPages: number;
  /** Extra query params to keep when changing page (without `page`). */
  queryString?: string;
}

/**
 * Changes the `page` URL param in place so listings stay server-rendered and
 * shareable (F-26).
 */
export function PagePagination({
  basePath,
  locale,
  page,
  totalPages,
  queryString,
}: PagePaginationProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const [, startTransition] = useTransition();

  function handlePageChange(nextPage: number) {
    const params = new URLSearchParams(queryString ?? "");
    if (nextPage > 1) {
      params.set("page", String(nextPage));
    } else {
      params.delete("page");
    }
    const nextQuery = params.toString();
    startTransition(() => {
      router.push(nextQuery ? `${basePath}?${nextQuery}` : basePath);
    });
  }

  return (
    <Pagination
      page={page}
      totalPages={totalPages}
      onPageChange={handlePageChange}
      navLabel={messages.pagination.label}
      previousLabel={messages.actions.previous}
      nextLabel={messages.actions.next}
      pageLabel={messages.pagination.pageOf}
    />
  );
}
