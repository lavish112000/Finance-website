import Link from 'next/link'
import Image from 'next/image'
import { Article } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { Clock, ArrowRight } from 'lucide-react'

interface LatestArticlesProps {
  articles: Article[]
}

export default function LatestArticles({ articles }: LatestArticlesProps) {
  if (articles.length === 0) return null

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-bold">Latest Updates</h2>
        <Link
          href="/all"
          className="flex items-center gap-2 text-finance-primary hover:text-finance-secondary font-semibold group"
        >
          View All
          <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article, idx) => (
          <article
            key={article.slug}
            className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all animate-fade-in"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            {/* Image */}
            <Link href={`/${article.slug}`} className="block relative h-48 overflow-hidden">
              {article.frontmatter.image ? (
                <Image
                  src={article.frontmatter.image}
                  alt={article.frontmatter.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-3xl font-bold text-gray-400 opacity-20">FP</span>
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-finance-primary text-white px-2 py-1 rounded text-xs font-semibold uppercase">
                  {article.frontmatter.category}
                </span>
                {article.frontmatter.breaking && (
                  <span className="breaking-badge">Breaking</span>
                )}
              </div>
            </Link>

            {/* Content */}
            <div className="p-5">
              <Link href={`/${article.slug}`}>
                <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-finance-primary transition-colors">
                  {article.frontmatter.title}
                </h3>
              </Link>

              <p className="text-gray-600 text-sm mb-3 line-clamp-2 leading-relaxed">
                {article.frontmatter.description}
              </p>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{formatDate(article.frontmatter.date)}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {article.readingTime}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
