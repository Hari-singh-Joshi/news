"use client"

import { Share2, Facebook, Twitter, Mail, LinkIcon } from "lucide-react"
import { useState } from "react"

interface SocialShareProps {
  title: string
  url: string
}

export function SocialShare({ title, url }: SocialShareProps) {
  const [copied, setCopied] = useState(false)

  const shares = [
    {
      name: "Facebook",
      icon: Facebook,
      onClick: () => window.open(`https://facebook.com/sharer/sharer.php?u=${url}`, "_blank"),
    },
    {
      name: "Twitter",
      icon: Twitter,
      onClick: () =>
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(title)}`, "_blank"),
    },
    {
      name: "Email",
      icon: Mail,
      onClick: () => window.open(`mailto:?subject=${title}&body=${url}`),
    },
    {
      name: "Copy Link",
      icon: LinkIcon,
      onClick: () => {
        navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      },
    },
  ]

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
        <Share2 className="h-4 w-4" />
        Share:
      </span>
      {shares.map((share) => (
        <button
          key={share.name}
          onClick={share.onClick}
          className="p-2 hover:bg-secondary rounded-lg transition-colors"
          title={share.name}
        >
          <share.icon className="h-5 w-5 text-muted-foreground hover:text-primary" />
        </button>
      ))}
      {copied && <span className="text-xs text-accent font-medium">Copied!</span>}
    </div>
  )
}
