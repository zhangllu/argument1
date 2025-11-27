"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface ArticleSectionProps {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
  defaultOpen?: boolean
  variant?: "default" | "primary" | "accent" | "warning" | "info"
}

export function ArticleSection({
  title,
  icon,
  children,
  defaultOpen = true,
  variant = "default",
}: ArticleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const variantStyles = {
    default: {
      header: "bg-muted/50 border-border",
      icon: "text-muted-foreground",
      title: "text-foreground",
    },
    primary: {
      header: "bg-primary/10 border-primary/20",
      icon: "text-primary",
      title: "text-primary",
    },
    accent: {
      header: "bg-accent border-accent-foreground/10",
      icon: "text-accent-foreground",
      title: "text-accent-foreground",
    },
    warning: {
      header: "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50",
      icon: "text-amber-600 dark:text-amber-400",
      title: "text-amber-800 dark:text-amber-300",
    },
    info: {
      header: "bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/50",
      icon: "text-sky-600 dark:text-sky-400",
      title: "text-sky-800 dark:text-sky-300",
    },
  }

  const styles = variantStyles[variant]

  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-muted/30",
          styles.header,
        )}
      >
        <div className="flex items-center gap-3">
          <span
            className={cn("flex h-8 w-8 items-center justify-center rounded-lg bg-background shadow-sm", styles.icon)}
          >
            {icon}
          </span>
          <h2 className={cn("text-lg font-semibold", styles.title)}>{title}</h2>
        </div>
        <span className="text-muted-foreground">
          {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </span>
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="p-5 pt-4">{children}</div>
        </div>
      </div>
    </div>
  )
}
