import type { SVGProps } from "react";
import { cn } from "@/lib/cn";

export type IconName =
  | "cart"
  | "heart"
  | "search"
  | "user"
  | "store"
  | "menu"
  | "close"
  | "check"
  | "warning"
  | "error"
  | "info"
  | "chevron-left"
  | "chevron-right"
  | "globe"
  | "plus"
  | "minus"
  | "trash"
  | "image"
  | "loader";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  name: IconName;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const sizeClasses: Record<NonNullable<IconProps["size"]>, string> = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

function renderPaths(name: IconName) {
  switch (name) {
    case "cart":
      return (
        <>
          <circle cx="9" cy="20" r="1.25" />
          <circle cx="17" cy="20" r="1.25" />
          <path d="M3 4h2l2.4 10.4a1.5 1.5 0 0 0 1.46 1.16h8.9a1.5 1.5 0 0 0 1.45-1.13L21 7H6" />
        </>
      );
    case "heart":
      return (
        <path d="M12 20.5s-7.5-4.7-9.2-9.2A5.2 5.2 0 0 1 12 6.6a5.2 5.2 0 0 1 9.2 4.7C19.5 15.8 12 20.5 12 20.5Z" />
      );
    case "search":
      return (
        <>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </>
      );
    case "user":
      return (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
        </>
      );
    case "store":
      return (
        <>
          <path d="M3 9.5 4.8 4h14.4L21 9.5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-3 0Z" />
          <path d="M5 12v8h14v-8" />
        </>
      );
    case "menu":
      return <path d="M4 7h16M4 12h16M4 17h16" />;
    case "close":
      return <path d="m6 6 12 12M18 6 6 18" />;
    case "check":
      return <path d="m5 12.5 4.5 4.5L19 7" />;
    case "warning":
      return (
        <>
          <path d="M12 4 3 19.5h18L12 4Z" />
          <path d="M12 10v4M12 16.5h.01" />
        </>
      );
    case "error":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m9.5 9.5 5 5M14.5 9.5l-5 5" />
        </>
      );
    case "info":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </>
      );
    case "chevron-left":
      return <path d="m14.5 6-6 6 6 6" />;
    case "chevron-right":
      return <path d="m9.5 6 6 6-6 6" />;
    case "globe":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
        </>
      );
    case "plus":
      return <path d="M12 5v14M5 12h14" />;
    case "minus":
      return <path d="M5 12h14" />;
    case "trash":
      return (
        <>
          <path d="M4 7h16M9 7V4.5h6V7M7 7l1 13h8l1-13" />
        </>
      );
    case "image":
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="9.5" r="1.25" />
          <path d="m4.5 17 5-5 3.5 3.5 2.5-2.5 4 4" />
        </>
      );
    case "loader":
      return <path d="M12 3a9 9 0 1 0 9 9" />;
  }
}

export function Icon({ name, size = "md", label, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", sizeClasses[size], name === "loader" && "motion-safe:animate-spin", className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      {...props}
    >
      {renderPaths(name)}
    </svg>
  );
}
