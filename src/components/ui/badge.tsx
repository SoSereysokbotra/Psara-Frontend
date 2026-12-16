import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "default"
  | "muted"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-primary text-on-primary border-primary",
  muted: "bg-surface-muted text-foreground border-border",
  success: "bg-success text-on-success border-success",
  warning: "bg-warning text-on-warning border-border",
  danger: "bg-danger text-on-danger border-danger",
  info: "bg-info text-on-info border-border",
};

export function Badge({
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-tight",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}
