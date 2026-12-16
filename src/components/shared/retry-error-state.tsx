"use client";

import { useRouter } from "next/navigation";
import { ErrorState } from "@/components/ui";

export interface RetryErrorStateProps {
  title: string;
  description: string;
  retryLabel: string;
}

/**
 * Standard error state with a working retry button for server-loaded sections
 * (rules F-24, F-25).
 */
export function RetryErrorState({
  title,
  description,
  retryLabel,
}: RetryErrorStateProps) {
  const router = useRouter();

  return (
    <ErrorState
      title={title}
      description={description}
      retryLabel={retryLabel}
      onRetry={() => router.refresh()}
    />
  );
}
