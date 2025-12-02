"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticleCard } from "@/components/article-card"
import { HeroBackground } from "@/components/hero-background"
import { AnimatedCarousel } from "@/components/animated-carousel"
import { TrendingTags } from "@/components/trending-tags"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AIAssistant } from "@/components/ai-assistant"
import { MOCK_ARTICLES, getFeaturedArticles, getArticles } from "@/lib/mock-data"
import { ChevronRight, Flame, TrendingUp } from "lucide-react"

export default function HomePage() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true)
    }
  }, [])

  const toggleDarkMode = () => {
    const html = document.documentElement
    html.classList.toggle("dark")
    setIsDark(!isDark)
    localStorage.setItem("darkMode", String(!isDark))
  }

  const featured = useMemo(() => getFeaturedArticles(), [])
  const allArticles = useMemo(() => getArticles(16), [])

  if (!mounted) return null

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header onDarkModeToggle={toggleDarkMode} isDark={isDark} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-screen md:h-[600px] flex items-center overflow-hidden">
          <HeroBackground />

          <div className="relative z-10 w-full h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 md:px-8 w-full py-16 md:py-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full md:items-center">
                {/* Main featured article */}
                {featured[0] && (
                  <Link
                    href={`/article/${featured[0].id}`}
                    className="md:col-span-2 group relative h-full md:h-auto rounded-lg overflow-hidden hover:shadow-2xl transition-shadow"
                  >
                    <img
                      src={featured[0].image || "/placeholder.svg"}
                      alt={featured[0].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-white">
                      <span className="inline-block w-fit px-4 py-1 bg-accent text-accent-foreground rounded-full text-sm font-semibold mb-4">
                        Featured
                      </span>
                      <h2 className="text-2xl md:text-4xl font-bold mb-3 leading-tight group-hover:text-accent transition">
                        {featured[0].title}
                      </h2>
                      <p className="text-sm md:text-base text-gray-200 line-clamp-2">{featured[0].description}</p>
                    </div>
                  </Link>
                )}

                {/* Secondary featured articles */}
                <div className="space-y-4">
                  {featured.slice(1).map((article) => (
                    <Link
                      key={article.id}
                      href={`/article/${article.id}`}
                      className="group block bg-black/30 backdrop-blur-sm border border-white/20 rounded-lg p-4 hover:bg-black/50 transition-colors text-white"
                    >
                      <div className="text-xs font-semibold text-accent mb-2 flex items-center gap-1">
                        <Flame className="h-3 w-3" />
                        Trending
                      </div>
                      <h3 className="font-bold text-sm md:text-base line-clamp-2 group-hover:text-accent transition mb-2">
                        {article.title}
                      </h3>
                      <p className="text-xs text-gray-300 line-clamp-1">{article.category}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Carousel Section */}
        <section className="py-16 md:py-20 px-4 md:px-8 bg-secondary/20">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Featured Stories</h2>
                <p className="text-muted-foreground">Our most compelling stories this week</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <AnimatedCarousel articles={featured.length > 0 ? featured : allArticles.slice(0, 3)} />
            </ScrollReveal>
          </div>
        </section>

        {/* Latest News Section */}
        <section className="py-16 md:py-20 px-4 md:px-8 bg-background">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    <span className="text-sm font-semibold text-accent">LATEST UPDATES</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                    Breaking News & Stories
                  </h2>
                </div>
                <Link
                  href="/all-news"
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                >
                  View All
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {allArticles.map((article, index) => (
                <ScrollReveal key={article.id} delay={index * 50}>
                  <ArticleCard article={article} variant="grid" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Tags Section */}
        <TrendingTags />

        {/* Trending Stories List Section */}
        <section className="py-16 md:py-20 px-4 md:px-8 bg-background">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-foreground mb-8 text-balance">Trending Now</h2>
            </ScrollReveal>
            <div className="space-y-4">
              {MOCK_ARTICLES.slice(0, 4).map((article, index) => (
                <ScrollReveal key={article.id} delay={index * 50}>
                  <ArticleCard article={article} variant="list" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* AI Assistant */}
      <AIAssistant />

      <Footer />
    </div>
  )
}
