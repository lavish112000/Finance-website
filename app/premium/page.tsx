import { getArticleSlugs, getArticleBySlug } from '@/lib/mdx'
import { generateMetadata as generateSEO } from '@/lib/seo'
import Link from 'next/link'
import { Lock, TrendingUp, FileText, ArrowRight } from 'lucide-react'

export const metadata = generateSEO({
  title: 'Premium Research Reports | Finance Platform',
  description:
    'Access exclusive research reports with detailed market analysis, stock recommendations, and investment strategies from SEBI-registered analysts.',
  canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/premium`,
})

export default function PremiumReportsPage() {
  const slugs = getArticleSlugs('premium').map((slug) =>
    slug.replace(/^premium\//, '')
  )
  const reports = slugs
    .map((slug) => ({
      slug,
      article: getArticleBySlug(`premium/${slug}`),
    }))
    .filter(
      (entry): entry is {
        slug: string
        article: NonNullable<typeof entry.article>
      } => entry.article !== null
    )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-finance-dark via-finance-primary to-finance-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
              <Lock className="w-4 h-4" />
              <span className="text-sm font-semibold">Premium Research</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Institutional-Grade Research Reports
            </h1>
            <p className="text-xl text-white/90 mb-8">
              In-depth analysis, valuation models, and actionable recommendations
              from SEBI-registered research analysts
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                <span>60+ Page Reports</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <span>PDF Downloads</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                <span>Lifetime Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Available Reports</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reports.map(({ slug, article }) => {
              const { frontmatter } = article
              const price = (frontmatter as { price?: number }).price ?? 0

              return (
                <Link
                  key={slug}
                  href={`/premium/${slug}`}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
                >
                  {/* Image */}
                  {frontmatter.image && (
                    <div className="relative h-48 bg-gradient-to-br from-finance-primary to-finance-secondary">
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <span className="text-sm font-bold text-finance-primary">
                          ₹{price?.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Lock className="w-4 h-4 text-finance-primary" />
                      <span className="text-xs font-semibold text-finance-primary uppercase">
                        Premium Report
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-finance-primary transition-colors">
                      {frontmatter.title}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {frontmatter.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-xs text-gray-500">
                        By {frontmatter.author}
                      </span>
                      <ArrowRight className="w-5 h-5 text-finance-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Choose Our Premium Reports?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-finance-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-finance-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Expert Analysis</h3>
                <p className="text-gray-600 text-sm">
                  Researched by SEBI-registered analysts with 10+ years of
                  market experience
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-finance-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-finance-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Comprehensive</h3>
                <p className="text-gray-600 text-sm">
                  60+ pages of detailed analysis, charts, models, and actionable
                  insights
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Lifetime Access</h3>
                <p className="text-gray-600 text-sm">
                  One-time payment with lifetime access including quarterly
                  updates
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
