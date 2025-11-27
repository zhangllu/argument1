import Link from "next/link"
import { ArrowRight, BookOpen, Lightbulb, Target } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            论证有效性分析
            <span className="mt-2 block text-primary">真题精讲与解析</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            系统学习管理类联考写作论证有效性分析，掌握逻辑分析方法，提升批判性思维能力。
            涵盖历年真题详解、官方解析与高分范文。
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="gap-2">
              <Link href="/posts">
                开始学习 <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">了解更多</Link>
            </Button>
          </div>
        </div>

        {/* Feature cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-border/50 bg-card p-6 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">历年真题</h3>
            <p className="mt-2 text-sm text-muted-foreground">2014-2022年完整真题收录</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card p-6 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">分段分析</h3>
            <p className="mt-2 text-sm text-muted-foreground">逐段拆解论证结构与漏洞</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card p-6 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Lightbulb className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">参考范文</h3>
            <p className="mt-2 text-sm text-muted-foreground">官方解析与高分写作模板</p>
          </div>
        </div>
      </div>
    </section>
  )
}
