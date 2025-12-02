"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RelatedArticles } from "@/components/related-articles"
import { SocialShare } from "@/components/social-share"
import { EngagementActions } from "@/components/engagement-actions"
import { AIAssistant } from "@/components/ai-assistant"
import { TrendingSection } from "@/components/trending-section"
import { getArticleById, MOCK_ARTICLES } from "@/lib/mock-data"
import { Calendar, Clock, Eye, User, ArrowLeft } from "lucide-react"

export default function ArticlePage() {
  const params = useParams()
  const articleId = params.id as string
  const article = getArticleById(articleId)
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [comments, setComments] = useState<Array<{ id: string; name: string; text: string; time: string }>>([
    {
      id: "1",
      name: "Reader One",
      text: "This is a great article with valuable insights!",
      time: "2 hours ago",
    },
    {
      id: "2",
      name: "Reader Two",
      text: "Really enjoyed reading this. Looking forward to more.",
      time: "1 day ago",
    },
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header isDark={isDark} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Article not found</h1>
            <Link href="/" className="text-primary hover:underline">
              Return to home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  const handleAddComment = () => {
    if (commentText.trim()) {
      setComments((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          name: "You",
          text: commentText,
          time: "just now",
        },
      ])
      setCommentText("")
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isDark={isDark} onDarkModeToggle={() => setIsDark(!isDark)} />

      <main className="flex-1">
        {/* Article header with back button */}
        <div className="bg-secondary/50 border-b border-border sticky top-16 z-30 py-4">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/80 transition">
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">Back to home</span>
            </Link>
          </div>
        </div>

        {/* Main article content with sidebar */}
        <article className="py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Category and metadata */}
              <div className="mb-6 flex flex-wrap items-center gap-4">
                <span className="inline-block px-4 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                  {article.category}
                </span>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formattedDate}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {article.readTime} min read
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {article.views.toLocaleString()} views
                  </div>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
                {article.title}
              </h1>

              {/* Description */}
              <p className="text-xl text-muted-foreground mb-8 text-balance">{article.description}</p>

              {/* Author info */}
              <div className="flex items-center gap-3 pb-8 border-b border-border">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full"></div>
                <div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="font-semibold text-foreground">{article.author}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{article.category} Correspondent</p>
                </div>
              </div>

              {/* Featured image */}
              <div className="my-12 rounded-lg overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Article content */}
              <div className="prose prose-invert max-w-none mb-12">
                <div className="text-lg leading-relaxed text-foreground space-y-6">
                  <p>
                    {article.content} Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>

                  <h2 className="text-2xl font-bold text-foreground mt-8">Key Highlights</h2>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Significant development in the {article.category} sector</li>
                    <li>Impact on industry stakeholders and consumers</li>
                    <li>Future implications and outlook</li>
                    <li>Expert analysis and perspectives</li>
                  </ul>

                  <p>
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
                    anim id est laborum.
                  </p>

                  <h2 className="text-2xl font-bold text-foreground mt-8">Analysis</h2>
                  <p>
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,
                    totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae
                    dicta sunt explicabo.
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-8 pb-8 border-b border-border">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/?search=${tag}`}
                      className="px-3 py-1 bg-secondary text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-full text-sm transition"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mb-12 pb-8 border-b border-border">
                <SocialShare title={article.title} url={typeof window !== "undefined" ? window.location.href : ""} />
                <div className="mt-6">
                  <EngagementActions
                    articleId={article.id}
                    initialLikes={article.likes}
                    initialComments={article.commentsCount}
                  />
                </div>
              </div>

              {/* Comments section */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-6">Comments ({comments.length})</h2>
                <div className="space-y-6">
                  {/* Comment form */}
                  <div className="bg-secondary/50 border border-border rounded-lg p-6">
                    <h3 className="font-semibold mb-4">Leave a comment</h3>
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share your thoughts..."
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      rows={4}
                    />
                    <button
                      onClick={handleAddComment}
                      className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                    >
                      Post Comment
                    </button>
                  </div>

                  {/* Comments list */}
                  <div className="space-y-4">
                    {comments.map((comment) => (
                      <div key={comment.id} className="bg-card border border-border rounded-lg p-6">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-semibold text-foreground">{comment.name}</div>
                          <span className="text-xs text-muted-foreground">{comment.time}</span>
                        </div>
                        <p className="text-muted-foreground text-sm">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Related articles */}
              <RelatedArticles currentArticle={article} allArticles={MOCK_ARTICLES} />
            </div>

            {/* Sidebar with trending */}
            <div className="hidden lg:block">
              <TrendingSection />
            </div>
          </div>
        </article>
      </main>

      {/* AI Assistant */}
      <AIAssistant articleTitle={article.title} articleContent={article.content} />

      <Footer />
    </div>
  )
}
