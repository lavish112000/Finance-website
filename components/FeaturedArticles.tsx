import Link from 'next/link'
import Image from 'next/image'
import { Article } from '@/lib/types'
import { Clock } from 'lucide-react'

interface FeaturedArticlesProps {
  articles: Article[]
}

export default function FeaturedArticles({ articles }: FeaturedArticlesProps) {
  if (articles.length === 0) return null

  return (
    <div>
      <h2 className="text-4xl font-bold mb-8">Featured Stories</h2>
      
      <div className="grid md:grid-cols-3 gap-8">
        {articles.map((article, idx) => (
          <article
            key={article.slug}
            className="group card-hover bg-white rounded-xl overflow-hidden shadow-lg animate-fade-in"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            {/* Image */}
            <Link href={`/${article.slug}`} className="block relative h-64 overflow-hidden">
              {article.frontmatter.image ? (
                <Image
                  src={article.frontmatter.image}
                  alt={article.frontmatter.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-finance-primary to-finance-secondary flex items-center justify-center">
                  <span className="text-4xl font-bold text-white opacity-20">FP</span>
                </div>
              )}
              
              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-finance-primary text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
                  {article.frontmatter.category}
                </span>
              </div>

              {/* Breaking badge */}
              {article.frontmatter.breaking && (
                <div className="absolute top-4 right-4">
                  <span className="breaking-badge">Breaking</span>
                </div>
              )}
            </Link>

            {/* Content */}
            <div className="p-6">
              <Link href={`/${article.slug}`}>
                <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-finance-primary transition-colors">
                  {article.frontmatter.title}
                </h3>
              </Link>
              
              <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                {article.frontmatter.description}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <span>{article.frontmatter.author}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {article.readingTime}
                  </span>
                </div>
              </div>

              {/* Impact level */}
              {article.frontmatter.impact_level === 'high' && (
                <div className="mt-4 pt-4 border-t">
                  <span className="impact-badge impact-high">High Impact</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
