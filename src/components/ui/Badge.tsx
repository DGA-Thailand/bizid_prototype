import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "primary" | "secondary" | "outline" | "success" | "warning";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "border-transparent bg-neutral-90 text-neutral-20",
    primary: "border-transparent bg-primary-40 text-white",
    secondary: "border-transparent bg-secondary-40-main text-white",
    success: "border-transparent bg-positive-50 text-white",
    warning: "border-transparent bg-warning-60 text-white",
    outline: "text-neutral-20 border-neutral-90",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-94",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
