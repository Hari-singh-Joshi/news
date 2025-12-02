"use client"

import { useState, useEffect, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticleCard } from "@/components/article-card"
import { searchArticles } from "@/lib/mock-data"
import { Search, Grid3x3, List } from "lucide-react"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [isDark, setIsDark] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState(query)

  // Search articles
  const results = useMemo(() => {
    if (!searchQuery.trim()) return []
    return searchArticles(searchQuery)
  }, [searchQuery])

  useEffect(() => {
    setSearchQuery(query)
  }, [query])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isDark={isDark} onDarkModeToggle={() => setIsDark(!isDark)} />

      <main className="flex-1">
        {/* Search header */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Search Results</h1>

            {/* Search input */}
            <div className="relative max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <Search className="absolute right-3 top-3.5 h-5 w-5 text-muted-foreground" />
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            {!searchQuery.trim() ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">Enter a search query to find articles</p>
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-foreground mb-4">No articles found</h2>
                <p className="text-muted-foreground mb-8">Try searching with different keywords</p>
                <Link href="/" className="text-primary hover:underline">
                  Return to home
                </Link>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-8">
                  <div className="text-sm text-muted-foreground">
                    Found {results.length} result{results.length !== 1 ? "s" : ""} for "
                    <span className="font-medium text-foreground">{searchQuery}</span>"
                  </div>

                  {/* View mode toggle */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded-lg transition ${
                        viewMode === "grid"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary hover:bg-secondary/80"
                      }`}
                    >
                      <Grid3x3 className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded-lg transition ${
                        viewMode === "list"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary hover:bg-secondary/80"
                      }`}
                    >
                      <List className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Articles grid/list */}
                <div
                  className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" : "space-y-6"}
                >
                  {results.map((article) => (
                    <ArticleCard key={article.id} article={article} variant={viewMode} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
