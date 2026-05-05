import * as React from "react"
import { cn } from "../../lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-[48px] w-full rounded-lg border bg-neutral-100 px-3 py-2 text-[16px] text-neutral-10 file:border-0 file:bg-transparent file:text-[14px] file:font-medium placeholder:text-neutral-70 focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-94",
          error 
            ? "border-danger-40 focus-visible:ring-danger-40" 
            : "border-neutral-90 focus-visible:border-primary-30-base focus-visible:ring-primary-30-base/30",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
