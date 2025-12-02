import type { Article } from "@/lib/types"
import Link from "next/link"
import { Calendar } from "lucide-react"

interface FeaturedSectionProps {
  articles: Article[]
}

export function FeaturedSection({ articles }: FeaturedSectionProps) {
  if (articles.length === 0) return null

  const main = articles[0]
  const secondary = articles.slice(1)

  return (
    <section className="py-16 md:py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Editor's Picks</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main featured */}
          <Link
            href={`/article/${main.id}`}
            className="lg:col-span-2 group relative h-80 md:h-96 rounded-lg overflow-hidden hover:shadow-2xl transition-shadow"
          >
            <img
              src={main.image || "/placeholder.svg"}
              alt={main.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <span className="inline-block w-fit px-3 py-1 bg-accent/90 text-accent-foreground rounded text-xs font-semibold mb-3">
                {main.category}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold mb-2 line-clamp-3 group-hover:text-accent transition">
                {main.title}
              </h3>
              <p className="text-sm text-gray-200 line-clamp-2">{main.description}</p>
            </div>
          </Link>

          {/* Secondary featured */}
          <div className="space-y-4">
            {secondary.map((article) => (
              <Link
                key={article.id}
                href={`/article/${article.id}`}
                className="group flex gap-4 p-4 bg-card border border-border rounded-lg hover:bg-secondary transition"
              >
                <div className="relative w-24 h-24 flex-shrink-0 rounded overflow-hidden">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <h4 className="font-bold text-foreground line-clamp-2 group-hover:text-primary transition">
                    {article.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {new Date(article.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
