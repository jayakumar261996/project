import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: string;
}

export function Badge({ className = "", ...props }: BadgeProps) {
  return <span className={className} {...props} />;
}
