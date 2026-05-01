import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export function Card({ className = "", ...props }: CardProps) {
  return <div className={className} {...props} />;
}

export function CardContent({ className = "", ...props }: CardProps) {
  return <div className={className} {...props} />;
}
