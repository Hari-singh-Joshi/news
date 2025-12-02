// Article type definitions
export interface Article {
  id: string
  title: string
  description: string
  content: string
  image: string
  category: string
  author: string
  date: string
  readTime: number
  tags: string[]
  views: number
  featured?: boolean
  likes: number
  commentsCount: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Comment {
  id: string
  articleId: string
  userId: string
  userName: string
  content: string
  timestamp: string
  likes: number
}

export interface Category {
  id: string
  name: string
  slug: string
}

export type ArticleFilters = {
  category?: string
  search?: string
  page?: number
}
