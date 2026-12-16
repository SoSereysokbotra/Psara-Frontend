import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/icon";

export interface ImagePlaceholderProps {
  label: string;
  className?: string;
}

/**
 * Standard placeholder shown when a product or store photo is missing (rule F-51).
 */
export function ImagePlaceholder({ label, className }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-md border border-border bg-surface-muted text-foreground-muted",
        className
      )}
    >
      <Icon name="image" size="lg" />
      <span className="px-3 text-center text-xs">{label}</span>
    </div>
  );
}
