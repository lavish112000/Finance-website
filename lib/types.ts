export interface ArticleFrontmatter {
  title: string
  description: string
  date: string
  author: string
  category: string
  tags: string[]
  featured: boolean
  priority: number
  breaking: boolean
  impact_level: 'low' | 'medium' | 'high'
  regulated: boolean
  disclaimer_required: boolean
  premium: boolean
  preview_paragraphs?: number
  image?: string
  summary?: string
}

export interface MarketData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  lastUpdated: string
}

export interface PaidReport {
  slug: string
  title: string
  description: string
  price: number
  category: string
  thumbnail?: string
  isPremium: boolean
  previewAvailable: boolean
  preview_paragraphs?: number
}

export interface Article {
  slug: string
  frontmatter: ArticleFrontmatter
  /** Raw markdown/MDX body (without frontmatter). */
  content: string
  /** Rendered HTML for display. */
  contentHtml: string
  readingTime: string
}

export interface Category {
  name: string
  slug: string
  description: string
  icon: string
  color: string
}

export interface TrendingScore {
  slug: string
  score: number
  frontmatter: ArticleFrontmatter
}

export interface User {
  id: string
  email: string
  role: 'admin' | 'editor' | 'analyst' | 'public'
  name: string
}

export interface AnalyticsData {
  mostReadArticles: {
    slug: string
    title: string
    views: number
    category: string
  }[]
  categoryPerformance: {
    category: string
    articles: number
    views: number
  }[]
  trendingTopics: string[]
  breakingNews: number
}
