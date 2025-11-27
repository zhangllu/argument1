import type React from "react"
import { cn } from "@/lib/utils"

interface ContentBlockProps {
  children: React.ReactNode
  className?: string
  variant?: "quote" | "highlight" | "numbered" | "plain"
  number?: number
}

export function ContentBlock({ children, className, variant = "plain", number }: ContentBlockProps) {
  if (variant === "quote") {
    return (
      <blockquote
        className={cn(
          "relative border-l-4 border-primary bg-primary/5 py-4 pl-6 pr-4 text-foreground/90 italic rounded-r-lg my-4",
          className,
        )}
      >
        <span className="absolute -left-2 -top-2 text-4xl text-primary/20 font-serif">"</span>
        {children}
      </blockquote>
    )
  }

  if (variant === "highlight") {
    return (
      <div className={cn("rounded-lg bg-accent/50 p-4 my-4 border border-accent-foreground/10", className)}>
        {children}
      </div>
    )
  }

  if (variant === "numbered" && number !== undefined) {
    return (
      <div className={cn("flex gap-4 my-4", className)}>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {number}
        </span>
        <div className="flex-1 pt-0.5">{children}</div>
      </div>
    )
  }

  return <div className={cn("my-4 leading-relaxed", className)}>{children}</div>
}
