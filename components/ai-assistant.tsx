"use client"

import { useState } from "react"
import { Send, X, Sparkles } from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
}

interface AIAssistantProps {
  articleTitle?: string
  articleContent?: string
}

export function AIAssistant({ articleTitle = "", articleContent = "" }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: `Hi! I'm your AI news assistant. I can help you understand this article better, summarize key points, or answer questions. What would you like to know?`,
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, string> = {
        summary:
          "This article discusses the latest developments in technology and innovation. The key points include recent breakthroughs and their implications for various industries.",
        opinion:
          "This is an insightful article that provides comprehensive coverage of the topic. It presents multiple perspectives and well-researched information.",
        explain:
          "The main concept here is about how technology is transforming modern society and creating new opportunities.",
      }

      let response = responses.summary
      if (input.toLowerCase().includes("summary")) response = responses.summary
      if (input.toLowerCase().includes("opinion")) response = responses.opinion
      if (input.toLowerCase().includes("explain")) response = responses.explain

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: response,
      }

      setMessages((prev) => [...prev, aiMessage])
      setLoading(false)
    }, 1000)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-110"
      >
        <Sparkles className="h-6 w-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 h-96 bg-card border border-border rounded-lg shadow-2xl flex flex-col">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          <h3 className="font-semibold">AI Assistant</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-secondary rounded transition">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                message.type === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-secondary text-foreground px-4 py-2 rounded-lg">Thinking...</div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-border flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask me about this article..."
          className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
