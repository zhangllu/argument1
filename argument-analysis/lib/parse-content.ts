// Parse markdown content into structured sections
export interface ParsedContent {
  material: string
  analysis: string[]
  essay: string
}

export function parsePostContent(markdown: string): ParsedContent {
  const sections = {
    material: "",
    analysis: [] as string[],
    essay: "",
  }

  // Extract material section (真题材料)
  const materialMatch = markdown.match(/## 真题材料\s*\n\n([\s\S]*?)(?=\n## |\n#[^#]|$)/)
  if (materialMatch) {
    // Remove the first instruction line if present
    let materialText = materialMatch[1].trim()
    const lines = materialText.split("\n")
    // Skip the instruction line about analyzing the argument
    const startIdx = lines.findIndex((line) => !line.includes("分析下述论证") && line.trim().length > 0)
    if (startIdx > 0) {
      materialText = lines.slice(startIdx).join("\n")
    }
    sections.material = materialText.trim()
  }

  // Extract analysis section (官方解析)
  const analysisMatch = markdown.match(/### 本题的论证主要存在如下问题[：:]\s*\n\n([\s\S]*?)(?=\n## |\n#[^#]|$)/)
  if (analysisMatch) {
    const analysisText = analysisMatch[1].trim()
    // Parse numbered items
    const items = analysisText.split(/\n/).filter((line) => line.trim())
    sections.analysis = items.map((item) => item.replace(/^\d+\.\s*/, "").trim()).filter((item) => item.length > 0)
  }

  // Extract essay section (参考范文)
  const essayMatch = markdown.match(/## 参考范文\s*\n\n([\s\S]*?)(?=\n## |\n#[^#]|$)/)
  if (essayMatch) {
    sections.essay = essayMatch[1].trim()
  }

  return sections
}
