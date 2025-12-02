"use client"

import { useState, useMemo } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticleCard } from "@/components/article-card"
import { AIAssistant } from "@/components/ai-assistant"
import { getArticlesByCategory, CATEGORIES } from "@/lib/mock-data"
import { ChevronDown, Grid3x3, List } from "lucide-react"

export default function CategoryPage() {
  const params = useParams()
  const slug = params.slug as string
  const [isDark, setIsDark] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<"recent" | "views" | "trending">("recent")

  // Find category
  const category = CATEGORIES.find((cat) => cat.slug === slug)

  const articles = useMemo(() => {
    if (!category) return []
    const categoryArticles = getArticlesByCategory(category.name)
    const sorted = [...categoryArticles]
    if (sortBy === "views") {
      sorted.sort((a, b) => b.views - a.views)
    } else if (sortBy === "trending") {
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    } else {
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }
    return sorted
  }, [sortBy, category])

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header isDark={isDark} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Category not found</h1>
            <Link href="/" className="text-primary hover:underline">
              Return to home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isDark={isDark} onDarkModeToggle={() => setIsDark(!isDark)} />

      <main className="flex-1">
        {/* Category header */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{category.name}</h1>
            <p className="text-lg text-muted-foreground">
              Explore the latest {category.name.toLowerCase()} news and updates
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Controls */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
              <div className="text-sm text-muted-foreground">
                {articles.length} article{articles.length !== 1 ? "s" : ""} found
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {/* Sort dropdown */}
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2 bg-secondary border border-border rounded-lg hover:bg-secondary/80 transition">
                    Sort: <span className="capitalize font-medium">{sortBy}</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  <div className="hidden group-hover:block absolute top-full mt-1 right-0 bg-card border border-border rounded-lg shadow-lg z-10">
                    {(["recent", "views", "trending"] as const).map((option) => (
                      <button
                        key={option}
                        onClick={() => setSortBy(option)}
                        className={`block w-full text-left px-4 py-2 capitalize hover:bg-secondary transition ${
                          sortBy === option ? "text-primary font-medium" : ""
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* View mode toggle */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition ${
                      viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"
                    }`}
                  >
                    <Grid3x3 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg transition ${
                      viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"
                    }`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Articles */}
            {articles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No articles found in this category</p>
                <Link href="/" className="text-primary hover:underline">
                  Return to home
                </Link>
              </div>
            ) : (
              <div
                className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}
              >
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} variant={viewMode} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <AIAssistant />
      <Footer />
    </div>
  )
}
