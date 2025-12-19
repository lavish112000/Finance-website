import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { getAllArticles } from '@/lib/mdx'
import { getCategoryBySlug } from '@/lib/categories'
import { generateMetadata as generateSEO, generateCollectionPageSchema } from '@/lib/seo'
import { getTrendingByCategory } from '@/lib/trending'
import LatestArticles from '@/components/LatestArticles'
import * as Icons from 'lucide-react'

interface CategoryPageProps {
  params: {
    category: string
  }
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.category)
  
  if (!category) {
    return {}
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'

  return generateSEO({
    title: `${category.name} News & Analysis - Finance Platform`,
    description: category.description,
    canonical: `${siteUrl}/${category.slug}`,
    image: `${siteUrl}/api/og?title=${encodeURIComponent(category.name)}&category=${category.slug}`,
  })
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.category)
  
  if (!category) {
    notFound()
  }

  const articles = getAllArticles(params.category)
  const trendingArticles = getTrendingByCategory(articles, params.category, 4)
  const IconComponent = Icons[category.icon as keyof typeof Icons] as any

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'
  const collectionSchema = generateCollectionPageSchema(
    category.name,
    category.description,
    `${siteUrl}/${category.slug}`
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="min-h-screen">
        {/* Category Header */}
        <section
          className="py-20 text-white relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)`,
          }}
        >
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="flex items-center gap-6 mb-6 animate-fade-in">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                {IconComponent && <IconComponent className="w-10 h-10" />}
              </div>
              <div>
                <h1 className="text-5xl font-bold mb-2">{category.name}</h1>
                <p className="text-xl text-white/90">{category.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-white/80 animate-slide-up">
              <span>{articles.length} Articles</span>
              <span>•</span>
              <span>Updated Daily</span>
              <span>•</span>
              <span>Expert Analysis</span>
            </div>
          </div>
        </section>

        {/* Trending in Category */}
        {trendingArticles.length > 0 && (
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold mb-8">
                Trending in {category.name}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {trendingArticles.map((article, idx) => (
                  <div
                    key={article.slug}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all"
                  >
                    <div className="text-2xl font-bold text-finance-primary mb-2">
                      #{idx + 1}
                    </div>
                    <h3 className="font-bold text-lg mb-2 line-clamp-3">
                      {article.frontmatter.title}
                    </h3>
                    <div className="text-xs text-gray-500">
                      Trending Score: {Math.round(article.score)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Articles */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <LatestArticles articles={articles} />
          </div>
        </section>
      </div>
    </>
  )
}

export async function generateStaticParams() {
  const { categories } = await import('@/lib/categories')
  return categories.map((category) => ({
    category: category.slug,
  }))
}
