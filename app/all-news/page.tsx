"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticleCard } from "@/components/article-card"
import { AIAssistant } from "@/components/ai-assistant"
import { MOCK_ARTICLES } from "@/lib/mock-data"
import { ChevronDown, Grid3x3, List } from "lucide-react"

export default function AllNewsPage() {
  const [isDark, setIsDark] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<"recent" | "views" | "trending">("recent")
  const [currentPage, setCurrentPage] = useState(1)
  const articlesPerPage = 12

  const articles = useMemo(() => {
    const sorted = [...MOCK_ARTICLES]
    if (sortBy === "views") {
      sorted.sort((a, b) => b.views - a.views)
    } else if (sortBy === "trending") {
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    } else {
      sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }
    return sorted
  }, [sortBy])

  // Pagination
  const totalPages = Math.ceil(articles.length / articlesPerPage)
  const startIndex = (currentPage - 1) * articlesPerPage
  const paginatedArticles = articles.slice(startIndex, startIndex + articlesPerPage)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isDark={isDark} onDarkModeToggle={() => setIsDark(!isDark)} />

      <main className="flex-1">
        {/* Page header */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">All News</h1>
            <p className="text-lg text-muted-foreground">Browse all articles from all categories</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Controls */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
              <div className="text-sm text-muted-foreground">{articles.length} articles total</div>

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
                        onClick={() => {
                          setSortBy(option)
                          setCurrentPage(1)
                        }}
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
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" : "space-y-6"}>
              {paginatedArticles.map((article) => (
                <ArticleCard key={article.id} article={article} variant={viewMode} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-secondary border border-border rounded-lg hover:bg-secondary/80 transition disabled:opacity-50"
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-lg border transition ${
                      currentPage === page
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-secondary border-border hover:bg-secondary/80"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-secondary border border-border rounded-lg hover:bg-secondary/80 transition disabled:opacity-50"
                >
                  Next
                </button>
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
