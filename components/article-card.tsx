import Link from "next/link"
import type { Article } from "@/lib/types"
import { Calendar, Eye, Clock } from "lucide-react"

interface ArticleCardProps {
  article: Article
  variant?: "grid" | "list"
}

export function ArticleCard({ article, variant = "grid" }: ArticleCardProps) {
  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  if (variant === "list") {
    return (
      <article className="flex gap-6 p-4 bg-card border border-border rounded-lg hover:shadow-lg transition-shadow">
        <div className="relative w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
          <img
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <Link href={`/article/${article.id}`}>
              <h3 className="text-lg font-bold text-foreground hover:text-primary transition line-clamp-2">
                {article.title}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{article.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-muted-foreground">
            <span className="inline-block px-2 py-1 bg-secondary rounded text-primary font-medium">
              {article.category}
            </span>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formattedDate}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readTime} min read
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {article.views.toLocaleString()}
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-secondary">
        <img
          src={article.image || "/placeholder.svg"}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category tag */}
        <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded mb-3">
          {article.category}
        </span>

        {/* Title */}
        <Link href={`/article/${article.id}`}>
          <h3 className="text-base font-bold text-foreground hover:text-primary transition line-clamp-2 mb-2">
            {article.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{article.description}</p>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formattedDate}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readTime} min
          </div>
          <div className="flex items-center gap-1">
            <Eye className="h-3 w-3" />
            {article.views.toLocaleString()}
          </div>
        </div>
      </div>
    </article>
  )
}
