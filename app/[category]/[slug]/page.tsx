import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getArticleBySlug, getArticleSlugs, getRelatedArticles } from '@/lib/mdx'
import { generateMetadata as generateSEO, generateArticleSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { formatDate } from '@/lib/utils'
import { Clock, Calendar, User, Tag, Share2, ArrowLeft } from 'lucide-react'

interface ArticlePageProps {
  params: {
    category: string
    slug: string
  }
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const fullSlug = `${params.category}/${params.slug}`
  const article = getArticleBySlug(fullSlug)

  if (!article) {
    return {}
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'

  return generateSEO({
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    canonical: `${siteUrl}/${fullSlug}`,
    image:
      article.frontmatter.image ||
      `${siteUrl}/api/og?title=${encodeURIComponent(article.frontmatter.title)}&category=${params.category}`,
    type: 'article',
    publishedTime: article.frontmatter.date,
    author: article.frontmatter.author,
    tags: article.frontmatter.tags,
  })
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const fullSlug = `${params.category}/${params.slug}`
  const article = getArticleBySlug(fullSlug)

  if (!article) {
    notFound()
  }

  const { frontmatter, contentHtml, readingTime } = article
  const relatedArticles = getRelatedArticles(fullSlug, params.category, 3)

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'
  const articleSchema = generateArticleSchema(frontmatter, fullSlug)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: siteUrl },
    { name: frontmatter.category, url: `${siteUrl}/${frontmatter.category}` },
    { name: frontmatter.title, url: `${siteUrl}/${fullSlug}` },
  ])

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        {/* Breadcrumb */}
        <div className="bg-gray-50 py-4 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <Link href="/" className="hover:text-finance-primary">
                Home
              </Link>
              <span>/</span>
              <Link
                href={`/${frontmatter.category}`}
                className="hover:text-finance-primary capitalize"
              >
                {frontmatter.category}
              </Link>
              <span>/</span>
              <span className="text-gray-900 dark:text-gray-100">{params.slug}</span>
            </div>
          </div>
        </div>

        {/* Article Header */}
        <header className="bg-white py-12 dark:bg-gray-950">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Back button */}
            <Link
              href={`/${frontmatter.category}`}
              className="inline-flex items-center gap-2 text-finance-primary hover:text-finance-secondary mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
              Back to {frontmatter.category}
            </Link>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Link
                href={`/${frontmatter.category}`}
                className="bg-finance-primary text-white px-4 py-2 rounded-full text-sm font-semibold uppercase hover:bg-finance-secondary transition-colors"
              >
                {frontmatter.category}
              </Link>
              
              {frontmatter.breaking && (
                <span className="breaking-badge">🔴 Breaking News</span>
              )}
              
              {frontmatter.impact_level === 'high' && (
                <span className="impact-badge impact-high">High Impact</span>
              )}
              
              {frontmatter.regulated && (
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">
                  Regulated
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-5xl font-bold mb-6 leading-tight animate-fade-in">
              {frontmatter.title}
            </h1>

            {/* AI Summary (for Google AI Overviews) */}
            {frontmatter.summary && (
              <div className="bg-blue-50 border-l-4 border-finance-primary p-6 mb-6 rounded-r-lg animate-slide-up">
                <div className="font-semibold text-finance-primary mb-2 flex items-center gap-2">
                  <span>📝</span>
                  Summary
                </div>
                <p className="text-gray-700 leading-relaxed dark:text-gray-200">
                  {frontmatter.summary}
                </p>
              </div>
            )}

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 dark:text-gray-300">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span className="font-medium">{frontmatter.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <time dateTime={frontmatter.date}>
                  {formatDate(frontmatter.date)}
                </time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{readingTime}</span>
              </div>
            </div>

            {/* Featured Image */}
            {frontmatter.image && (
              <div className="relative h-[500px] rounded-2xl overflow-hidden mb-8 shadow-2xl animate-scale-in">
                <Image
                  src={frontmatter.image}
                  alt={frontmatter.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Tags */}
            {frontmatter.tags && frontmatter.tags.length > 0 && (
              <div className="flex items-center gap-3 flex-wrap">
                <Tag className="w-5 h-5 text-gray-500" />
                {frontmatter.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tag/${tag}`}
                    className="text-sm bg-gray-100 hover:bg-finance-primary hover:text-white px-3 py-1 rounded-full transition-colors dark:bg-gray-800"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Article Content */}
        <div className="bg-gray-50 py-12 dark:bg-gray-900">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg dark:bg-gray-950">
              <div
                className="article-content prose prose-lg max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              {/* Share buttons */}
              <div className="mt-12 pt-8 border-t">
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">Share:</span>
                  <button
                    type="button"
                    aria-label="Share this article"
                    className="p-3 bg-gray-100 hover:bg-finance-primary hover:text-white rounded-full transition-colors dark:bg-gray-800"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="py-16 bg-white dark:bg-gray-950">
            <div className="container mx-auto px-4 max-w-6xl">
              <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/${article.slug}`}
                    className="group block bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all dark:bg-gray-900"
                  >
                    <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-finance-primary transition-colors">
                      {article.frontmatter.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-3 dark:text-gray-300">
                      {article.frontmatter.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  )
}

export async function generateStaticParams() {
  const slugs = getArticleSlugs()
  return slugs.map((slug) => {
    const [category, ...rest] = slug.split('/')
    return {
      category,
      slug: rest.join('/'),
    }
  })
}
