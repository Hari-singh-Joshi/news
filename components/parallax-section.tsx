"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface ParallaxSectionProps {
  children: React.ReactNode
  speed?: number
  backgroundImage?: string
}

export function ParallaxSection({ children, speed = 0.5, backgroundImage }: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const elementTop = ref.current.offsetTop
        const scrollPosition = window.scrollY
        const difference = scrollPosition - elementTop
        setOffset(difference * speed)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [speed])

  return (
    <div
      ref={ref}
      className="relative overflow-hidden"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: `center ${offset}px`,
      }}
    >
      {children}
    </div>
  )
}
