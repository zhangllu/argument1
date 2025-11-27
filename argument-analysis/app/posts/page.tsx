import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PostCard } from "@/components/post-card"
import { getPostsByYear } from "@/lib/posts"

export default function PostsPage() {
  const postsByYear = getPostsByYear()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-foreground">全部文章</h1>
            <p className="mt-2 text-muted-foreground">管理类联考论证有效性分析历年真题分段分析与解读</p>
          </div>

          <div className="space-y-12">
            {postsByYear.map(({ year, posts }) => (
              <section key={year}>
                <div className="mb-6 flex items-center gap-4">
                  <h2 className="text-xl font-semibold text-foreground">{year}年</h2>
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-sm text-muted-foreground">{posts.length} 篇文章</span>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  {posts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
