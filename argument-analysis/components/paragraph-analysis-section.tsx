"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, Quote, GitBranch, Lightbulb, PenLine } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ParagraphAnalysis } from "@/lib/paragraph-analysis"

interface ParagraphAnalysisSectionProps {
  paragraphs: ParagraphAnalysis[]
}

export function ParagraphAnalysisSection({ paragraphs }: ParagraphAnalysisSectionProps) {
  const [expandedParagraphs, setExpandedParagraphs] = useState<number[]>([0]) // 默认展开第一段

  const toggleParagraph = (index: number) => {
    setExpandedParagraphs((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const expandAll = () => {
    setExpandedParagraphs(paragraphs.map((_, i) => i))
  }

  const collapseAll = () => {
    setExpandedParagraphs([])
  }

  // Filter paragraphs that have meaningful content
  const meaningfulParagraphs = paragraphs.filter((p) => p.officialAnalysis.length > 0 || p.referenceWritings.length > 0)

  if (meaningfulParagraphs.length === 0) return null

  return (
    <div className="space-y-4">
      {/* Header with expand/collapse controls */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">逐段剖析论证材料，学习如何识别和分析逻辑漏洞</p>
        <div className="flex gap-2">
          <button onClick={expandAll} className="text-xs text-primary hover:underline">
            展开全部
          </button>
          <span className="text-muted-foreground">|</span>
          <button onClick={collapseAll} className="text-xs text-primary hover:underline">
            收起全部
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary/30 to-primary/10" />

        {/* Paragraph items */}
        <div className="space-y-4">
          {paragraphs.map((paragraph, index) => {
            const isExpanded = expandedParagraphs.includes(index)
            const hasMeaningfulContent = paragraph.officialAnalysis.length > 0 || paragraph.referenceWritings.length > 0

            return (
              <div key={index} className="relative pl-10">
                {/* Timeline node */}
                <div
                  className={cn(
                    "absolute left-2 top-3 h-5 w-5 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors",
                    isExpanded
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/50 bg-background text-primary",
                  )}
                >
                  {paragraph.paragraphNumber}
                </div>

                {/* Card */}
                <div
                  className={cn(
                    "rounded-lg border transition-all",
                    isExpanded
                      ? "border-primary/30 bg-card shadow-md"
                      : "border-border bg-card/50 hover:bg-card hover:border-primary/20",
                  )}
                >
                  {/* Header - always visible */}
                  <button
                    onClick={() => toggleParagraph(index)}
                    className="w-full p-4 flex items-start justify-between gap-3 text-left"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-1">{paragraph.title}</h4>
                      {!isExpanded && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{paragraph.originalText}</p>
                      )}
                    </div>
                    <div className="shrink-0 mt-0.5">
                      {isExpanded ? (
                        <ChevronDown className="h-5 w-5 text-primary" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="px-4 pb-4 space-y-4">
                      {/* Original text */}
                      <div className="rounded-lg bg-muted/50 p-4 border-l-4 border-primary/30">
                        <div className="flex items-center gap-2 mb-2 text-sm font-medium text-muted-foreground">
                          <Quote className="h-4 w-4" />
                          <span>原文</span>
                        </div>
                        <p className="text-foreground leading-relaxed text-[15px]">{paragraph.originalText}</p>
                      </div>

                      {/* Logic structure */}
                      {paragraph.structure && (
                        <div className="rounded-lg bg-blue-500/5 p-4 border border-blue-500/20">
                          <div className="flex items-center gap-2 mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                            <GitBranch className="h-4 w-4" />
                            <span>论证结构</span>
                          </div>
                          <div className="font-mono text-lg text-blue-700 dark:text-blue-300">
                            {paragraph.structure}
                          </div>
                        </div>
                      )}

                      {/* Official analysis */}
                      {paragraph.officialAnalysis.length > 0 && (
                        <div className="rounded-lg bg-amber-500/5 p-4 border border-amber-500/20">
                          <div className="flex items-center gap-2 mb-3 text-sm font-medium text-amber-600 dark:text-amber-400">
                            <Lightbulb className="h-4 w-4" />
                            <span>大纲参考分析</span>
                          </div>
                          <div className="space-y-2">
                            {paragraph.officialAnalysis.map((point, i) => (
                              <div key={i} className="flex gap-3">
                                <span className="shrink-0 h-5 w-5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center text-xs font-medium">
                                  {i + 1}
                                </span>
                                <p className="text-foreground/90 leading-relaxed text-[15px]">{point}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Reference writings */}
                      {paragraph.referenceWritings.length > 0 && (
                        <div className="rounded-lg bg-emerald-500/5 p-4 border border-emerald-500/20">
                          <div className="flex items-center gap-2 mb-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                            <PenLine className="h-4 w-4" />
                            <span>参考写法</span>
                          </div>
                          <div className="space-y-4">
                            {paragraph.referenceWritings.map((writing, i) => (
                              <div
                                key={i}
                                className={cn(
                                  "relative",
                                  paragraph.referenceWritings.length > 1 && "pl-4 border-l-2 border-emerald-500/30",
                                )}
                              >
                                {paragraph.referenceWritings.length > 1 && (
                                  <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                                      写法 {writing.version}
                                    </span>
                                    {writing.wordCount && (
                                      <span className="text-xs text-muted-foreground">{writing.wordCount}</span>
                                    )}
                                  </div>
                                )}
                                <p className="text-foreground/90 leading-relaxed text-[15px] indent-8">
                                  {writing.content}
                                </p>
                                {paragraph.referenceWritings.length === 1 && writing.wordCount && (
                                  <p className="text-xs text-muted-foreground mt-2 text-right">{writing.wordCount}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* No analysis hint */}
                      {!hasMeaningfulContent && (
                        <div className="text-sm text-muted-foreground italic text-center py-2">
                          本段为引言/结论段，无需单独分析
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
