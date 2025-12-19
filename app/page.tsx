import { getAllArticles, getFeaturedArticles, getBreakingNews } from '@/lib/mdx'
import { getTrendingArticles } from '@/lib/trending'
import { categories } from '@/lib/categories'
import Hero from '@/components/Hero'
import BreakingNews from '@/components/BreakingNews'
import FeaturedArticles from '@/components/FeaturedArticles'
import TrendingSection from '@/components/TrendingSection'
import CategoryGrid from '@/components/CategoryGrid'
import LatestArticles from '@/components/LatestArticles'

export const revalidate = 300 // Revalidate every 5 minutes

export default function HomePage() {
  const allArticles = getAllArticles()
  const featuredArticles = getFeaturedArticles()
  const breakingNews = getBreakingNews()
  const trendingArticles = getTrendingArticles(allArticles, 8)
  const latestArticles = allArticles.slice(0, 12)

  return (
    <div className="page-transition">
      {/* Breaking News Ticker */}
      {breakingNews.length > 0 && <BreakingNews articles={breakingNews} />}

      {/* Hero Section */}
      <Hero featuredArticle={featuredArticles[0]} />

      {/* Featured Articles */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <FeaturedArticles articles={featuredArticles.slice(1, 4)} />
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <TrendingSection articles={trendingArticles} />
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-8">Explore by Category</h2>
          <CategoryGrid categories={categories} />
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <LatestArticles articles={latestArticles} />
        </div>
      </section>
    </div>
  )
}
