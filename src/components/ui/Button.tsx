import * as React from "react"
import { cn } from "../../lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", loading, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-30-base disabled:pointer-events-none disabled:bg-neutral-94 disabled:text-neutral-80 min-h-[48px] text-[16px] px-4"
    
    const variants = {
      default: "bg-primary-30-base text-neutral-100 hover:bg-primary-30-base/80",
      destructive: "bg-danger-40 text-neutral-100 hover:bg-danger-40/90",
      outline: "border border-primary-20 text-primary-20 bg-transparent hover:bg-primary-95",
      secondary: "bg-secondary-90 text-secondary-40-main hover:bg-secondary-80",
      ghost: "hover:bg-neutral-96 text-neutral-20",
      link: "text-primary-30-base underline-offset-4 hover:underline",
    }

    const sizes = {
      default: "h-[48px] px-4 py-2",
      sm: "h-9 px-3 min-h-[36px]",
      lg: "h-12 px-8 min-h-[48px]",
      icon: "h-[48px] w-[48px]",
    }

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        disabled={props.disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {props.children}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button }
