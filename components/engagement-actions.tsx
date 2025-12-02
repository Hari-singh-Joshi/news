"use client"

import { useState } from "react"
import { ThumbsUp, MessageCircle, Share2 } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { AuthModal } from "./auth-modal"

interface EngagementActionsProps {
  articleId: string
  initialLikes?: number
  initialComments?: number
  onCommentClick?: () => void
}

export function EngagementActions({
  articleId,
  initialLikes = 0,
  initialComments = 0,
  onCommentClick,
}: EngagementActionsProps) {
  const { isLoggedIn } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [likes, setLikes] = useState(initialLikes)
  const [hasLiked, setHasLiked] = useState(false)
  const [shared, setShared] = useState(false)

  const handleLike = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true)
      return
    }

    setHasLiked(!hasLiked)
    setLikes((prev) => (hasLiked ? prev - 1 : prev + 1))
  }

  const handleComment = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true)
      return
    }
    onCommentClick?.()
  }

  const handleShare = async () => {
    setShared(true)
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Check out this article",
          text: "Read this interesting article on OnlineKhabar",
          url: window.location.href,
        })
      } else {
        await navigator.clipboard.writeText(window.location.href)
        alert("Link copied to clipboard!")
      }
    } finally {
      setTimeout(() => setShared(false), 2000)
    }
  }

  return (
    <>
      <div className="flex gap-4">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            hasLiked ? "bg-accent text-accent-foreground" : "hover:bg-secondary"
          }`}
        >
          <ThumbsUp className="h-5 w-5" />
          <span className="text-sm">{likes}</span>
        </button>
        <button
          onClick={handleComment}
          className="flex items-center gap-2 px-4 py-2 hover:bg-secondary rounded-lg transition"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-sm">{initialComments}</span>
        </button>
        <button
          onClick={handleShare}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            shared ? "bg-accent text-accent-foreground" : "hover:bg-secondary"
          }`}
        >
          <Share2 className="h-5 w-5" />
          <span className="text-sm">{shared ? "Copied!" : "Share"}</span>
        </button>
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
