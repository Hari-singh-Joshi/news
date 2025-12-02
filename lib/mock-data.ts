import type { Article, Category } from "./types"

export const CATEGORIES: Category[] = [
  { id: "1", name: "Home", slug: "home" },
  { id: "2", name: "News", slug: "news" },
  { id: "3", name: "Business", slug: "business" },
  { id: "4", name: "Entertainment", slug: "entertainment" },
  { id: "5", name: "Sports", slug: "sports" },
  { id: "6", name: "Opinion", slug: "opinion" },
  { id: "7", name: "Technology", slug: "technology" },
  { id: "8", name: "World", slug: "world" },
]

export const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "Tech Giants Announce Revolutionary AI Breakthrough",
    description:
      "Leading technology companies unveil groundbreaking artificial intelligence system that promises to transform industries worldwide.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://images.unsplash.com/photo-1677442d019ca3dba374eb46f990f48e5ee266b0d7eb340ec3626c1f30bbf5b9?w=800&q=80",
    category: "Technology",
    author: "Sarah Johnson",
    date: "2024-12-02",
    readTime: 5,
    tags: ["AI", "Technology", "Innovation"],
    views: 12450,
    featured: true,
    likes: 324,
    commentsCount: 48,
  },
  {
    id: "2",
    title: "Global Markets Rally on Optimistic Economic Outlook",
    description: "Stock markets worldwide surge as economists predict steady growth through next fiscal year.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    category: "Business",
    author: "Michael Chen",
    date: "2024-12-01",
    readTime: 4,
    tags: ["Markets", "Economy", "Business"],
    views: 8920,
    featured: true,
    likes: 256,
    commentsCount: 32,
  },
  {
    id: "3",
    title: "Championship Final: Historic Victory in Major League Tournament",
    description: "Underdogs emerge victorious in thrilling match that captures hearts of millions of fans worldwide.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1624526267942-ab67cb38a25f?w=800&q=80",
    category: "Sports",
    author: "James Williams",
    date: "2024-11-30",
    readTime: 3,
    tags: ["Sports", "Tournament", "Victory"],
    views: 15680,
    featured: true,
    likes: 512,
    commentsCount: 156,
  },
  {
    id: "4",
    title: "New Film Breaks Box Office Records in Opening Weekend",
    description: "Blockbuster movie shatters expectations with record-breaking ticket sales globally.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&q=80",
    category: "Entertainment",
    author: "Emma Davis",
    date: "2024-11-28",
    readTime: 3,
    tags: ["Movies", "Entertainment", "Box Office"],
    views: 9340,
    likes: 178,
    commentsCount: 42,
  },
  {
    id: "5",
    title: "Climate Summit Reaches Historic Agreement on Carbon Emissions",
    description: "World leaders commit to ambitious targets for reducing greenhouse gas emissions.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    category: "News",
    author: "Dr. Lisa Anderson",
    date: "2024-11-27",
    readTime: 6,
    tags: ["Climate", "Environment", "Policy"],
    views: 11250,
    likes: 398,
    commentsCount: 64,
  },
  {
    id: "6",
    title: "Opinion: Why Digital Transformation is Essential for Businesses",
    description: "Industry experts debate the necessity of embracing digital technologies in the modern economy.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    category: "Opinion",
    author: "Robert Thompson",
    date: "2024-11-26",
    readTime: 7,
    tags: ["Opinion", "Business", "Digital"],
    views: 5420,
    likes: 145,
    commentsCount: 28,
  },
  {
    id: "7",
    title: "International Cooperation Advances Space Exploration Mission",
    description: "Multiple nations join forces for landmark mission to expand human knowledge beyond Earth.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&q=80",
    category: "World",
    author: "Dr. Elena Rodriguez",
    date: "2024-11-25",
    readTime: 5,
    tags: ["Space", "Science", "World"],
    views: 13870,
    likes: 456,
    commentsCount: 92,
  },
  {
    id: "8",
    title: "Startup Secures Major Funding for Healthcare Innovation",
    description: "Tech startup raises substantial capital to revolutionize healthcare delivery and patient care.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    category: "Business",
    author: "Michael Chen",
    date: "2024-11-24",
    readTime: 4,
    tags: ["Startup", "Healthcare", "Technology"],
    views: 7650,
    likes: 289,
    commentsCount: 38,
  },
  {
    id: "9",
    title: "New Renewable Energy Plant Reduces City's Carbon Footprint by 40%",
    description: "State-of-the-art solar installation provides clean energy to over 50,000 households.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1509391366360-2e938286db4c?w=800&q=80",
    category: "Technology",
    author: "Sara Lee",
    date: "2024-11-23",
    readTime: 5,
    tags: ["Energy", "Climate", "Technology"],
    views: 9800,
    likes: 567,
    commentsCount: 118,
  },
  {
    id: "10",
    title: "Education Reform: New Curriculum Emphasizes Critical Thinking Skills",
    description: "Educational institutions worldwide adopt innovative teaching methods for 21st-century learners.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1427504494785-cdff167cbf64?w=800&q=80",
    category: "News",
    author: "Professor Mark Wilson",
    date: "2024-11-22",
    readTime: 6,
    tags: ["Education", "Reform", "Learning"],
    views: 6540,
    likes: 234,
    commentsCount: 45,
  },
  {
    id: "11",
    title: "Major Sports League Expands with New International Teams",
    description: "Historic expansion brings professional sports to emerging markets across continents.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1632391710530-ef1ded27e63c?w=800&q=80",
    category: "Sports",
    author: "James Williams",
    date: "2024-11-21",
    readTime: 4,
    tags: ["Sports", "Expansion", "Global"],
    views: 11234,
    likes: 445,
    commentsCount: 76,
  },
  {
    id: "12",
    title: "Music Festival Announces Record-Breaking Lineup for Next Year",
    description: "World's largest music event to feature over 200 artists from 40 different countries.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80",
    category: "Entertainment",
    author: "Emma Davis",
    date: "2024-11-20",
    readTime: 3,
    tags: ["Music", "Festival", "Entertainment"],
    views: 14560,
    likes: 678,
    commentsCount: 142,
  },
  {
    id: "13",
    title: "Medical Breakthrough: New Treatment Shows Promise for Rare Disease",
    description: "Researchers announce successful clinical trials for revolutionary treatment approach.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    category: "News",
    author: "Dr. Lisa Anderson",
    date: "2024-11-19",
    readTime: 5,
    tags: ["Medicine", "Health", "Research"],
    views: 8765,
    likes: 345,
    commentsCount: 62,
  },
  {
    id: "14",
    title: "Tech Company Launches AI-Powered Personal Assistant",
    description:
      "New artificial intelligence system learns from user behavior to provide personalized recommendations.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65b?w=800&q=80",
    category: "Technology",
    author: "Sarah Johnson",
    date: "2024-11-18",
    readTime: 4,
    tags: ["AI", "Tech", "Assistant"],
    views: 13420,
    likes: 524,
    commentsCount: 89,
  },
  {
    id: "15",
    title: "Community Initiative Provides Clean Water to Rural Regions",
    description: "Nonprofit organization brings safe drinking water infrastructure to underserved areas.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80",
    category: "World",
    author: "Elena Rodriguez",
    date: "2024-11-17",
    readTime: 5,
    tags: ["Community", "Water", "Development"],
    views: 7234,
    likes: 456,
    commentsCount: 71,
  },
  {
    id: "16",
    title: "Cryptocurrency Market Shows Signs of Stabilization",
    description: "Digital asset volatility decreases as institutional investors increase positions.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c3ca4b9f4?w=800&q=80",
    category: "Business",
    author: "Michael Chen",
    date: "2024-11-16",
    readTime: 6,
    tags: ["Crypto", "Finance", "Markets"],
    views: 9876,
    likes: 267,
    commentsCount: 94,
  },
]

const articleCache = new Map<string, Article>()

export const getArticles = (limit?: number): Article[] => {
  const articles = limit ? MOCK_ARTICLES.slice(0, limit) : MOCK_ARTICLES
  articles.forEach((article) => {
    articleCache.set(article.id, article)
  })
  return articles
}

export const getArticleById = (id: string): Article | undefined => {
  if (articleCache.has(id)) {
    return articleCache.get(id)
  }
  const article = MOCK_ARTICLES.find((article) => article.id === id)
  if (article) {
    articleCache.set(id, article)
  }
  return article
}

export const getArticlesByCategory = (category: string): Article[] => {
  return MOCK_ARTICLES.filter((article) => article.category.toLowerCase() === category.toLowerCase())
}

export const searchArticles = (query: string): Article[] => {
  const lowerQuery = query.toLowerCase()
  return MOCK_ARTICLES.filter(
    (article) =>
      article.title.toLowerCase().includes(lowerQuery) ||
      article.description.toLowerCase().includes(lowerQuery) ||
      article.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)),
  )
}

export const getFeaturedArticles = (): Article[] => {
  return MOCK_ARTICLES.filter((article) => article.featured).slice(0, 3)
}

export const getTrendingArticles = (limit = 5): Article[] => {
  return [...MOCK_ARTICLES]
    .sort((a, b) => {
      const viewScore = b.views - a.views
      const dateScore = new Date(b.date).getTime() - new Date(a.date).getTime()
      return viewScore * 0.6 + (dateScore / 1000000000) * 0.4
    })
    .slice(0, limit)
}
