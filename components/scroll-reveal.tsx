"use client"

import { useEffect, useRef, type ReactNode } from "react"

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
}

export function ScrollReveal({ children, delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("animate-in")
            entry.target.setAttribute("data-animate", "in")   // important
          }, delay)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={ref}
      data-animate="out"
      className="opacity-0 translate-y-10 transition-all duration-700 ease-out
                 data-[animate=in]:opacity-100 data-[animate=in]:translate-y-0"
    >
      {children}
    </div>
  )
}
