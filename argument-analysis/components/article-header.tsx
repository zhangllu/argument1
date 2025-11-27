import Link from "next/link"
import { CalendarDays, Clock, ArrowLeft, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ArticleHeaderProps {
  title: string
  year: number
  date: string
  readingTime?: string
  tags?: string[]
}

export function ArticleHeader({
  title,
  year,
  date,
  readingTime = "10 分钟",
  tags = ["论证有效性分析", "MBA", "管理类联考"],
}: ArticleHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative circles */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
      <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/5" />

      <div className="container relative mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Button
            asChild
            variant="ghost"
            className="gap-2 text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground"
          >
            <Link href="/posts">
              <ArrowLeft className="h-4 w-4" />
              返回文章列表
            </Link>
          </Button>
        </div>

        {/* Tag badge */}
        <div className="mb-4">
          <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-primary-foreground backdrop-blur-sm">
            {year}年真题
          </span>
        </div>

        {/* Title */}
        <h1 className="mb-6 text-balance text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-primary-foreground/80">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" />
            {date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            阅读约 {readingTime}
          </span>
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 text-xs text-primary-foreground/90 backdrop-blur-sm"
            >
              <Tag className="h-3 w-3" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
