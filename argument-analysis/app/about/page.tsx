import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Target, Lightbulb, GraduationCap } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="mb-12 text-center">
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl">关于本站</h1>
            <p className="mt-4 text-lg text-muted-foreground">专注于管理类联考论证有效性分析的学习与研究</p>
          </div>

          <div className="prose prose-neutral dark:prose-invert mb-12 max-w-none">
            <p className="text-lg leading-relaxed text-muted-foreground">
              本站收录了管理类联考写作论证有效性分析的历年真题（2014-2022年），
              包含原题材料、考试大纲官方解析、分段论证结构分析以及参考范文。
              旨在帮助考生系统性地学习论证有效性分析的答题技巧和方法。
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">完整真题收录</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  收录2014年至2022年管理类联考论证有效性分析真题， 完整呈现考试原貌。
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">分段结构分析</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  逐段拆解论证结构，标注论点论据关系， 帮助理解论证逻辑链条。
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Lightbulb className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">官方解析指导</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  提供考试大纲官方解析，明确考点要求， 把握出题规律和评分标准。
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">高分范文参考</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  附有参考范文，展示规范的写作结构和表达方式， 为备考提供模板参照。
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 rounded-xl border border-border bg-muted/30 p-6">
            <h2 className="mb-4 text-xl font-semibold text-foreground">论证有效性分析要点</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                概念特别是核心概念的界定和使用是否准确并前后一致
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                有无各种明显的逻辑错误
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                论证的论据是否成立并支持结论
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                结论成立的条件是否充分
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
