import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Icon, type IconName } from "@/components/ui/icon";

export type StatusTone = "success" | "warning" | "danger" | "info" | "muted";

export interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
  className?: string;
}

const toneIcon: Record<StatusTone, IconName> = {
  success: "check",
  warning: "warning",
  danger: "error",
  info: "info",
  muted: "info",
};

const toneVariant: Record<StatusTone, BadgeVariant> = {
  success: "success",
  warning: "warning",
  danger: "danger",
  info: "info",
  muted: "muted",
};

/**
 * Displays a status with both an icon and text label (rule F-32, F-39).
 */
export function StatusBadge({
  label,
  tone = "muted",
  className,
}: StatusBadgeProps) {
  return (
    <Badge variant={toneVariant[tone]} className={className}>
      <Icon name={toneIcon[tone]} size="sm" />
      <span>{label}</span>
    </Badge>
  );
}
