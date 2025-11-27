import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticleHeader } from "@/components/article-header"
import { ArticleContent } from "@/components/article-content"
import { getPostBySlug, getAllPosts } from "@/lib/posts"
import { parsePostContent } from "@/lib/parse-content"
import { paragraphAnalysisData } from "@/lib/paragraph-analysis"

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  console.log("[v0] slug:", slug)
  console.log("[v0] post:", post ? "found" : "not found")
  console.log("[v0] post.content length:", post?.content?.length || 0)

  if (!post) {
    notFound()
  }

  // Parse the markdown content into structured sections
  const parsedContent = parsePostContent(post.content)

  console.log("[v0] parsedContent.material length:", parsedContent.material.length)
  console.log("[v0] parsedContent.analysis length:", parsedContent.analysis.length)
  console.log("[v0] parsedContent.essay length:", parsedContent.essay.length)

  const paragraphAnalysis = paragraphAnalysisData[slug]?.paragraphs || []

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ArticleHeader title={post.title} year={post.year} date={post.date} />
        <ArticleContent content={parsedContent} paragraphAnalysis={paragraphAnalysis} />
      </main>
      <Footer />
    </div>
  )
}
