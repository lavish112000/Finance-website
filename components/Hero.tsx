'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Article } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { ArrowRight, Clock } from 'lucide-react'

interface HeroProps {
  featuredArticle: Article
}

export default function Hero({ featuredArticle }: HeroProps) {
  if (!featuredArticle) return null

  const { frontmatter, slug, readingTime } = featuredArticle

  return (
    <section className="relative bg-gradient-to-br from-finance-dark via-gray-900 to-finance-dark text-white overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            {frontmatter.breaking && (
              <div className="inline-block mb-4">
                <span className="breaking-badge">
                  🔴 Breaking News
                </span>
              </div>
            )}
            
            <div className="mb-4">
              <Link
                href={`/${frontmatter.category}`}
                className="inline-block text-finance-secondary hover:text-finance-primary transition-colors font-semibold uppercase text-sm tracking-wider"
              >
                {frontmatter.category}
              </Link>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              {frontmatter.title}
            </h1>

            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              {frontmatter.description}
            </p>

            <div className="flex items-center gap-6 mb-8 text-sm text-gray-400">
              <span>{frontmatter.author}</span>
              <span>•</span>
              <span>{formatDate(frontmatter.date)}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {readingTime}
              </span>
            </div>

            <Link
              href={`/${slug}`}
              className="inline-flex items-center gap-2 bg-finance-primary hover:bg-finance-secondary text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 group"
            >
              Read Full Story
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Image */}
          <div className="relative animate-scale-in">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              {frontmatter.image ? (
                <Image
                  src={frontmatter.image}
                  alt={frontmatter.title}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-finance-primary to-finance-secondary flex items-center justify-center">
                  <span className="text-6xl font-bold opacity-20">FP</span>
                </div>
              )}
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-6 bg-white text-finance-dark p-6 rounded-xl shadow-2xl animate-slide-up">
              <div className="text-3xl font-bold text-finance-primary">
                {frontmatter.impact_level === 'high' ? '🔥' : '📈'}
              </div>
              <div className="text-sm font-semibold mt-2">
                {frontmatter.impact_level === 'high' ? 'High Impact' : 'Market Update'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
