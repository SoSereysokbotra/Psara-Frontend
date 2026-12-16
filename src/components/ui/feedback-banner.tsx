import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/icon";

export type FeedbackTone = "success" | "warning" | "danger" | "info";

export interface FeedbackBannerProps {
  tone: FeedbackTone;
  message: string;
  className?: string;
}

const toneStyles: Record<FeedbackTone, string> = {
  success: "bg-success text-on-success border-success",
  warning: "bg-warning text-on-warning border-border",
  danger: "bg-danger text-on-danger border-danger",
  info: "bg-info text-on-info border-border",
};

const toneIcons: Record<FeedbackTone, IconName> = {
  success: "check",
  warning: "warning",
  danger: "error",
  info: "info",
};

export function FeedbackBanner({
  tone,
  message,
  className,
}: FeedbackBannerProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn(
        "flex items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-sm",
        toneStyles[tone],
        className
      )}
    >
      <Icon name={toneIcons[tone]} size="sm" />
      <span>{message}</span>
    </div>
  );
}
