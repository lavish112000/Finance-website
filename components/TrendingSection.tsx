import Link from 'next/link'
import { TrendingScore } from '@/lib/types'
import { TrendingUp, Flame } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface TrendingSectionProps {
  articles: TrendingScore[]
}

export default function TrendingSection({ articles }: TrendingSectionProps) {
  if (articles.length === 0) return null

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-finance-danger rounded-lg">
          <Flame className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-4xl font-bold">Trending Now</h2>
          <p className="text-gray-600">Most impactful stories of the moment</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {articles.slice(0, 8).map((article, idx) => (
          <article
            key={article.slug}
            className="group relative bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border-l-4 animate-slide-up"
            style={{
              borderColor: idx < 3 ? '#FF4757' : '#0066FF',
              animationDelay: `${idx * 50}ms`
            }}
          >
            {/* Rank badge */}
            <div className={`absolute -top-3 -left-3 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
              idx === 0 ? 'bg-yellow-500' : idx === 1 ? 'bg-gray-400' : idx === 2 ? 'bg-orange-600' : 'bg-finance-primary'
            }`}>
              {idx + 1}
            </div>

            {/* Category */}
            <Link
              href={`/${article.frontmatter.category}`}
              className="inline-block text-finance-primary hover:text-finance-secondary text-xs font-semibold uppercase tracking-wider mb-2"
            >
              {article.frontmatter.category}
            </Link>

            {/* Title */}
            <Link href={`/${article.slug}`}>
              <h3 className="font-bold text-lg mb-2 line-clamp-3 group-hover:text-finance-primary transition-colors">
                {article.frontmatter.title}
              </h3>
            </Link>

            {/* Meta */}
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
              <span>{formatDate(article.frontmatter.date)}</span>
              {article.frontmatter.breaking && (
                <>
                  <span>•</span>
                  <span className="text-finance-danger font-semibold">Breaking</span>
                </>
              )}
            </div>

            {/* Trending score indicator */}
            <div className="flex items-center gap-2 text-xs font-semibold text-finance-danger">
              <TrendingUp className="w-4 h-4" />
              <span>Trending Score: {Math.round(article.score)}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
