import { formatMoney, type MoneyValue } from "@/lib/money";
import { site, type Locale } from "@/config/site";
import { cn } from "@/lib/cn";

export interface PriceProps {
  money: MoneyValue | null | undefined;
  locale?: Locale;
  className?: string;
}

/**
 * Single component for rendering prices (rule F-22).
 */
export function Price({
  money,
  locale = site.defaultLocale,
  className,
}: PriceProps) {
  const isUnavailable = !money || money.amount === null || money.amount === undefined;

  return (
    <span
      className={cn(
        "tabular-nums",
        isUnavailable ? "text-sm text-foreground-muted" : "font-semibold text-foreground",
        className
      )}
    >
      {formatMoney(money, locale)}
    </span>
  );
}
