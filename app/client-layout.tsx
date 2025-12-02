"use client"

import type React from "react"
import { Analytics } from "@vercel/analytics/next"
import { useState, useEffect } from "react"
import { ReadingProgress } from "@/components/reading-progress"
import { AuthProvider } from "@/lib/auth-context"

function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)
  }, [])

  const toggleDarkMode = () => {
    const html = document.documentElement
    html.classList.toggle("dark")
    setIsDark(!isDark)
  }

  return (
    <AuthProvider>
      <ReadingProgress />
      <div className="min-h-screen flex flex-col">{children}</div>
      <Analytics />
    </AuthProvider>
  )
}

export { ClientLayout }
export default ClientLayout
