"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Search, Menu, X, Moon, Sun, LogOut, User } from "lucide-react"
import { CATEGORIES } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { AuthModal } from "./auth-modal"

interface HeaderProps {
  onDarkModeToggle?: () => void
  isDark?: boolean
}

export function Header({ onDarkModeToggle, isDark = false }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showAuthModal, setShowAuthModal] = useState(false)
  const { isLoggedIn, user, logout } = useAuth()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        {/* Top bar with logo and utilities */}
        <div className="px-4 md:px-8 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-xl">
                OK
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-foreground">OnlineKhabar</h1>
                <p className="text-xs text-muted-foreground">Premium News Portal</p>
              </div>
            </Link>

            {/* Search bar - desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8 max-w-md">
              <div className="w-full relative">
                <input
                  type="text"
                  placeholder="Search news..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button type="submit" className="absolute right-3 top-2.5 p-0">
                  <Search className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
            </form>

            {/* Right utilities */}
            <div className="flex items-center gap-3">
              {isLoggedIn && user ? (
                <div className="hidden md:flex items-center gap-3">
                  <img
                    src={user.avatar || "/placeholder.svg"}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-border"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-foreground">{user.name}</p>
                  </div>
                  <button
                    onClick={logout}
                    className="p-2 hover:bg-secondary rounded-lg transition-colors"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                >
                  <User className="h-4 w-4" />
                  Sign In
                </button>
              )}

              {/* Dark mode toggle */}
              <button
                onClick={onDarkModeToggle}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun className="h-5 w-5 text-accent" /> : <Moon className="h-5 w-5 text-primary" />}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 hover:bg-secondary rounded-lg"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation bar */}
        <nav className={`border-t border-border bg-background ${isMenuOpen ? "block" : "hidden"} md:block`}>
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-center md:gap-1 py-2">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="px-4 py-3 md:py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-secondary rounded transition-colors whitespace-nowrap"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile search bar */}
        <div className="md:hidden px-4 py-3 border-t border-border">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button type="submit" className="absolute right-3 top-2.5 p-0">
              <Search className="h-5 w-5 text-muted-foreground" />
            </button>
          </form>
        </div>

        {/* Mobile user menu */}
        {isMenuOpen && (
          <div className="md:hidden px-4 py-3 border-t border-border space-y-2">
            {isLoggedIn && user ? (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={user.avatar || "/placeholder.svg"}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-border"
                  />
                  <div>
                    <p className="font-semibold text-foreground text-sm">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2 hover:bg-secondary rounded transition text-sm"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setShowAuthModal(true)
                  setIsMenuOpen(false)
                }}
                className="w-full px-3 py-2 bg-primary text-primary-foreground rounded transition text-sm"
              >
                Sign In
              </button>
            )}
          </div>
        )}
      </header>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
