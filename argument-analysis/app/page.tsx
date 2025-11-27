import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { PostCard } from "@/components/post-card"
import { getAllPosts } from "@/lib/posts"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const posts = getAllPosts().slice(0, 6)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />

        {/* Recent posts section */}
        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">最新文章</h2>
                <p className="mt-1 text-muted-foreground">历年真题分段分析与解读</p>
              </div>
              <Button asChild variant="ghost" className="gap-1">
                <Link href="/posts">
                  查看全部 <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
