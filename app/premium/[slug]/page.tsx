import { getArticleSlugs, getArticleBySlug } from '@/lib/mdx'
import { generateMetadata as generateSEO } from '@/lib/seo'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Lock, Download, Check } from 'lucide-react'

export async function generateStaticParams() {
  const slugs = getArticleSlugs('premium')
  return slugs.map((slug) => ({ slug: slug.replace(/^premium\//, '') }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}) {
  const article = getArticleBySlug(`premium/${params.slug}`)

  if (!article) {
    return {}
  }

  return generateSEO({
    title: `${article.frontmatter.title} | Premium Research`,
    description: article.frontmatter.description,
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/premium/${params.slug}`,
    image: article.frontmatter.image,
    type: 'article',
  })
}

export default function PremiumReportPage({
  params,
}: {
  params: { slug: string }
}) {
  const article = getArticleBySlug(`premium/${params.slug}`)

  if (!article) {
    notFound()
  }

  const { frontmatter, contentHtml } = article
  const isPremium = (frontmatter as any).isPremium
  const price = (frontmatter as any).price
  const previewAvailable = (frontmatter as any).previewAvailable

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* Premium Header */}
      <div className="bg-gradient-to-r from-finance-primary to-finance-secondary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Lock className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Premium Research Report
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {frontmatter.title}
            </h1>
            <p className="text-xl text-white/90 mb-6">
              {frontmatter.description}
            </p>
            <div className="flex items-center gap-6 text-sm">
              <span>By {frontmatter.author}</span>
              <span>•</span>
              <span>{new Date(frontmatter.date).toLocaleDateString()}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Download className="w-4 h-4" />
                PDF Download
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Pricing Card */}
          {isPremium && (
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-finance-primary dark:bg-gray-950">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">
                    Unlock Full Report
                  </h2>
                  <p className="text-gray-600 mb-4 dark:text-gray-300">
                    Get lifetime access to the complete research report with
                    detailed analysis, charts, and recommendations.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-finance-secondary" />
                      <span>60+ pages of in-depth analysis</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-finance-secondary" />
                      <span>Downloadable PDF format</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-finance-secondary" />
                      <span>Quarterly updates included</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">One-time payment</p>
                  <p className="text-5xl font-bold text-finance-primary mb-4">
                    ₹{price?.toLocaleString()}
                  </p>
                  <button className="bg-finance-primary hover:bg-finance-secondary text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors w-full shadow-lg">
                    Purchase Now
                  </button>
                  <p className="text-xs text-gray-500 mt-2">
                    Secure payment • Instant access
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Content Preview */}
          <div className="bg-white rounded-xl shadow-md p-8 dark:bg-gray-950">
            {previewAvailable ? (
              <>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
                  <p className="text-sm text-blue-800">
                    📖 <strong>Preview Mode:</strong> You're viewing a preview
                    of this report. Purchase to unlock the full content.
                  </p>
                </div>
                <div
                  className="prose prose-lg max-w-none dark:prose-invert"
                  dangerouslySetInnerHTML={{ __html: contentHtml }}
                />
              </>
            ) : (
              <div className="text-center py-12">
                <Lock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">
                  Premium Content Locked
                </h3>
                <p className="text-gray-600 mb-6 dark:text-gray-300">
                  Purchase this report to access the full content.
                </p>
                <button className="bg-finance-primary hover:bg-finance-secondary text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                  Unlock for ₹{price?.toLocaleString()}
                </button>
              </div>
            )}
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-xl shadow-md p-8 mt-8 dark:bg-gray-950">
            <h2 className="text-2xl font-bold mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-gray-600 text-sm dark:text-gray-300">
                  We accept all major credit/debit cards, UPI, net banking, and
                  wallets through our secure payment gateway.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">
                  Do I get lifetime access?
                </h3>
                <p className="text-gray-600 text-sm dark:text-gray-300">
                  Yes! Once purchased, you get lifetime access to the report
                  including all future updates.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">
                  Can I download the report?
                </h3>
                <p className="text-gray-600 text-sm dark:text-gray-300">
                  Yes, you can download the report as a PDF for offline access.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Is this investment advice?</h3>
                <p className="text-gray-600 text-sm dark:text-gray-300">
                  No, this is a research report for informational purposes only.
                  Please consult a SEBI-registered advisor before investing.
                </p>
              </div>
            </div>
          </div>

          {/* Back to Reports */}
          <div className="mt-8 text-center">
            <Link
              href="/premium"
              className="text-finance-primary hover:text-finance-secondary font-semibold"
            >
              ← Back to All Premium Reports
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
