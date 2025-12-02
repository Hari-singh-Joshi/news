"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import type { Article } from "@/lib/types"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface AnimatedCarouselProps {
  articles: Article[]
}

export function AnimatedCarousel({ articles }: AnimatedCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<"left" | "right">("right")

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection("right")
      setCurrentIndex((prev) => (prev + 1) % articles.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [articles.length])

  const handlePrev = () => {
    setDirection("left")
    setCurrentIndex((prev) => (prev - 1 + articles.length) % articles.length)
  }

  const handleNext = () => {
    setDirection("right")
    setCurrentIndex((prev) => (prev + 1) % articles.length)
  }

  const currentArticle = articles[currentIndex]

  return (
    <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden group">
      {/* Main carousel */}
      <div className="relative w-full h-full">
        {articles.map((article, index) => (
          <div
            key={article.id}
            className={`absolute inset-0 transition-all duration-500 ease-in-out ${
              index === currentIndex
                ? "opacity-100 translate-x-0"
                : index < currentIndex
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
            }`}
          >
            <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-white">
              <span className="inline-block w-fit px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm font-semibold mb-3">
                {article.category}
              </span>
              <Link href={`/article/${article.id}`}>
                <h3 className="text-2xl md:text-3xl font-bold mb-2 hover:text-accent transition line-clamp-2">
                  {article.title}
                </h3>
              </Link>
              <p className="text-sm md:text-base text-gray-200 line-clamp-2">{article.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm transition opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm transition opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {articles.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? "right" : "left")
              setCurrentIndex(index)
            }}
            className={`h-2 rounded-full transition ${
              index === currentIndex ? "w-8 bg-accent" : "w-2 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
