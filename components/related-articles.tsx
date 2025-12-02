import type { Article } from "@/lib/types"
import { ArticleCard } from "./article-card"

interface RelatedArticlesProps {
  currentArticle: Article
  allArticles: Article[]
}

export function RelatedArticles({ currentArticle, allArticles }: RelatedArticlesProps) {
  // Get articles from same category or with similar tags
  const related = allArticles
    .filter(
      (article) =>
        article.id !== currentArticle.id &&
        (article.category === currentArticle.category || article.tags.some((tag) => currentArticle.tags.includes(tag))),
    )
    .slice(0, 4)

  if (related.length === 0) return null

  return (
    <section className="py-12 border-t border-border">
      <h2 className="text-2xl font-bold text-foreground mb-8">Related Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((article) => (
          <ArticleCard key={article.id} article={article} variant="grid" />
        ))}
      </div>
    </section>
  )
}
