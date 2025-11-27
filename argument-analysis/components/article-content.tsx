"use client"

import { ArticleSection } from "@/components/article-section"
import { ContentBlock } from "@/components/content-block"
import { ParagraphAnalysisSection } from "@/components/paragraph-analysis-section"
import { FileText, Lightbulb, PenTool, CheckCircle2, AlertTriangle, BookOpen } from "lucide-react"
import type { ParagraphAnalysis } from "@/lib/paragraph-analysis"

interface ArticleContentProps {
  content: {
    material: string
    analysis: string[]
    essay: string
  }
  paragraphAnalysis?: ParagraphAnalysis[]
}

export function ArticleContent({ content, paragraphAnalysis }: ArticleContentProps) {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* Reading tips */}
      <div className="mb-8 rounded-xl border border-primary/20 bg-primary/5 p-5">
        <div className="flex items-start gap-3">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <h3 className="font-semibold text-foreground">阅读指南</h3>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
              本文包含真题材料、官方解析、分段分析和参考范文四个部分。建议先阅读真题材料尝试自己分析，再对照官方解析和分段分析检验思路，最后学习范文的写作技巧。
            </p>
          </div>
        </div>
      </div>

      {/* Material Section */}
      <ArticleSection title="真题材料" icon={<FileText className="h-4 w-4" />} variant="primary" defaultOpen={true}>
        <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <span>请仔细阅读以下材料，找出论证中的逻辑漏洞</span>
        </div>
        <ContentBlock variant="quote">
          <div className="space-y-4 text-base leading-loose not-italic text-foreground">
            {content.material.split("\n\n").map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </ContentBlock>
      </ArticleSection>

      {/* Analysis Section */}
      <ArticleSection title="官方解析" icon={<CheckCircle2 className="h-4 w-4" />} variant="accent" defaultOpen={true}>
        <div className="mb-4 text-sm text-muted-foreground">以下是考试大纲官方给出的主要逻辑问题分析：</div>
        <div className="space-y-2">
          {content.analysis.map((point, idx) => (
            <ContentBlock key={idx} variant="numbered" number={idx + 1}>
              <p className="text-foreground/90 leading-relaxed">{point}</p>
            </ContentBlock>
          ))}
        </div>
      </ArticleSection>

      {paragraphAnalysis && paragraphAnalysis.length > 0 && (
        <ArticleSection title="分段分析" icon={<BookOpen className="h-4 w-4" />} variant="info" defaultOpen={true}>
          <ParagraphAnalysisSection paragraphs={paragraphAnalysis} />
        </ArticleSection>
      )}

      {/* Essay Section */}
      <ArticleSection title="参考范文" icon={<PenTool className="h-4 w-4" />} variant="warning" defaultOpen={true}>
        <div className="mb-4 text-sm text-muted-foreground">
          以下是一篇优秀的参考范文，注意学习其论证结构和语言表达：
        </div>
        <div className="rounded-lg border border-border bg-card p-6 shadow-inner">
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            {content.essay.split("\n\n").map((paragraph, idx) => {
              // Check if it's a title
              if (paragraph.startsWith("###")) {
                const titleText = paragraph.replace(/^###\s*/, "")
                return (
                  <h3 key={idx} className="mb-4 text-center text-xl font-bold text-foreground">
                    {titleText}
                  </h3>
                )
              }
              // Regular paragraphs with first-line indent
              return (
                <p key={idx} className="mb-4 indent-8 text-base leading-loose text-foreground/90">
                  {paragraph}
                </p>
              )
            })}
          </div>
        </div>
      </ArticleSection>

      {/* Navigation */}
      <div className="mt-8 flex items-center justify-between rounded-xl border border-border bg-muted/30 p-5">
        <div className="text-sm text-muted-foreground">希望本文对你的备考有所帮助</div>
        <div className="flex gap-3">
          <a
            href="/posts"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            查看更多真题
          </a>
        </div>
      </div>
    </div>
  )
}
