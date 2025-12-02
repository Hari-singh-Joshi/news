"use client"

import Link from "next/link"
import { MOCK_ARTICLES } from "@/lib/mock-data"

export function TrendingTags() {
  // Extract and count tags
  const tagCounts = MOCK_ARTICLES.reduce(
    (acc, article) => {
      article.tags.forEach((tag) => {
        acc[tag] = (acc[tag] || 0) + 1
      })
      return acc
    },
    {} as Record<string, number>,
  )

  // Sort by count and get top tags
  const trendingTags = Object.entries(tagCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8)
    .map(([tag]) => tag)

  return (
    <section className="py-12 px-4 md:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-foreground mb-6">Trending Tags</h2>
        <div className="flex flex-wrap gap-3">
          {trendingTags.map((tag, index) => (
            <Link
              key={tag}
              href={`/search?q=${tag}`}
              className={`px-6 py-3 rounded-full font-medium transition hover:translate-y-[-2px] hover:shadow-lg ${
                index < 3
                  ? "bg-gradient-to-r from-primary/80 to-accent/80 text-white"
                  : "bg-card border border-border text-foreground hover:border-primary"
              }`}
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
