import * as React from "react"
import { cn } from "../../lib/utils"

export function TypographyHeader({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      className={cn("text-[24px] lg:text-[36px] font-semibold text-neutral-20 tracking-tight", className)}
      {...props}
    />
  )
}

export function TypographyTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn("text-[16px] lg:text-[18px] font-semibold text-neutral-20 tracking-tight", className)}
      {...props}
    />
  )
}

export function TypographyP({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-[14px] text-neutral-40 leading-relaxed", className)}
      {...props}
    />
  )
}

export function TypographySubHeader({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-[16px] lg:text-[18px] text-neutral-40 font-normal", className)}
      {...props}
    />
  )
}

export function TypographySubTitle({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-[14px] lg:text-[16px] text-neutral-40 font-normal", className)}
      {...props}
    />
  )
}
