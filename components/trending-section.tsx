"use client"

import Link from "next/link"
import { getTrendingArticles } from "@/lib/mock-data"
import { Eye, Flame } from "lucide-react"

export function TrendingSection() {
  const trending = getTrendingArticles(5)

  return (
    <aside className="w-full lg:w-80 bg-card border border-border rounded-lg p-6 sticky top-24 h-fit">
      <div className="flex items-center gap-2 mb-6">
        <Flame className="h-5 w-5 text-accent" />
        <h3 className="text-xl font-bold">Trending Now</h3>
      </div>

      <div className="space-y-4">
        {trending.map((article, index) => (
          <Link
            key={article.id}
            href={`/article/${article.id}`}
            className="group block p-3 hover:bg-secondary rounded-lg transition"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl font-bold text-accent/50 min-w-fit">{index + 1}</span>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition">
                  {article.title}
                </h4>
                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                  <Eye className="h-3 w-3" />
                  {article.views.toLocaleString()}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  )
}
