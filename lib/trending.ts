import { Article, TrendingScore } from './types'

export function calculateTrendingScore(article: Article): number {
  const now = new Date()
  const publishDate = new Date(article.frontmatter.date)
  const hoursSincePublish =
    (now.getTime() - publishDate.getTime()) / (1000 * 60 * 60)

  // Recency factor (decays over time)
  const recencyScore = Math.max(0, 100 - hoursSincePublish * 2)

  // Priority score (1-10)
  const priorityScore = article.frontmatter.priority * 10

  // Breaking news bonus
  const breakingBonus = article.frontmatter.breaking ? 50 : 0

  // Impact level bonus
  const impactBonus =
    article.frontmatter.impact_level === 'high'
      ? 30
      : article.frontmatter.impact_level === 'medium'
      ? 15
      : 5

  // Featured bonus
  const featuredBonus = article.frontmatter.featured ? 20 : 0

  // Calculate total score
  const totalScore =
    recencyScore + priorityScore + breakingBonus + impactBonus + featuredBonus

  return totalScore
}

export function getTrendingArticles(
  articles: Article[],
  limit: number = 10
): TrendingScore[] {
  return articles
    .map((article) => ({
      slug: article.slug,
      score: calculateTrendingScore(article),
      frontmatter: article.frontmatter,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

export function getTrendingByCategory(
  articles: Article[],
  category: string,
  limit: number = 5
): TrendingScore[] {
  const categoryArticles = articles.filter(
    (article) => article.frontmatter.category === category
  )
  return getTrendingArticles(categoryArticles, limit)
}

export function getMarketImpactArticles(articles: Article[]): Article[] {
  return articles
    .filter((article) => article.frontmatter.impact_level === 'high')
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    )
    .slice(0, 10)
}
