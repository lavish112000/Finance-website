import { generateMetadata as generateSEO } from '@/lib/seo'
import Link from 'next/link'
import {
  GraduationCap,
  TrendingUp,
  Building2,
  Smartphone,
  Wallet,
  ArrowRight,
  BookOpen,
} from 'lucide-react'

export const metadata = generateSEO({
  title: 'Investor Education Hub | Learn Finance & Investing',
  description:
    'Free educational resources on stock markets, RBI policy, fintech, personal finance, and investment strategies. Learn from the experts.',
  canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/education`,
})

const educationSections = [
  {
    id: 'basics',
    title: 'Market Basics',
    description: 'Understanding stock markets, exchanges, and how they work',
    icon: TrendingUp,
    color: 'from-blue-500 to-blue-600',
    slug: 'market-basics',
    topics: [
      'What is a Stock Market?',
      'How NSE & BSE Work',
      'Understanding Indices',
      'Market Orders & Trading',
      'Bull vs Bear Markets',
    ],
  },
  {
    id: 'rbi',
    title: 'RBI & Monetary Policy',
    description: 'Learn about RBI functions, policy rates, and their market impact',
    icon: Building2,
    color: 'from-red-500 to-red-600',
    slug: 'rbi-policy',
    topics: [
      'RBI Functions & Role',
      'Repo Rate Explained',
      'CRR & SLR Understanding',
      'Inflation Targeting',
      'Monetary Policy Impact',
    ],
  },
  {
    id: 'fintech',
    title: 'Fintech Explained',
    description: 'Digital payments, UPI, wallets, and financial technology basics',
    icon: Smartphone,
    color: 'from-orange-500 to-orange-600',
    slug: 'fintech',
    topics: [
      'What is Fintech?',
      'UPI & Digital Payments',
      'Neobanking Basics',
      'Blockchain & Crypto',
      'Future of Payments',
    ],
  },
  {
    id: 'personal-finance',
    title: 'Personal Finance',
    description: 'Investment strategies, tax planning, and wealth management',
    icon: Wallet,
    color: 'from-purple-500 to-purple-600',
    slug: 'personal-finance',
    topics: [
      'Budgeting & Saving',
      'Mutual Funds 101',
      'Tax Planning Basics',
      'Emergency Fund Strategy',
      'Retirement Planning',
    ],
  },
]

export default function EducationHub() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-finance-primary via-finance-secondary to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <GraduationCap className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Investor Education Hub
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Learn the fundamentals of finance, markets, and investing with our
              free educational resources
            </p>
            <div className="flex justify-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="font-semibold">100% Free</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="font-semibold">Beginner Friendly</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Education Sections */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">
            Choose Your Learning Path
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {educationSections.map((section) => {
              const Icon = section.icon
              return (
                <Link
                  key={section.id}
                  href={`/education/${section.slug}`}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
                >
                  <div
                    className={`h-32 bg-gradient-to-br ${section.color} flex items-center justify-center`}
                  >
                    <Icon className="w-16 h-16 text-white" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-finance-primary transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{section.description}</p>

                    <div className="space-y-2 mb-6">
                      {section.topics.slice(0, 3).map((topic, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-sm text-gray-700"
                        >
                          <BookOpen className="w-4 h-4 text-finance-primary" />
                          <span>{topic}</span>
                        </div>
                      ))}
                      <p className="text-sm text-gray-500">
                        +{section.topics.length - 3} more topics
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-finance-primary font-semibold">
                        Start Learning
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

      {/* Why Learn Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Financial Education Matters
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Make Informed Decisions</h3>
                <p className="text-gray-600 text-sm">
                  Understand markets and make confident investment choices based
                  on knowledge, not rumors
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wallet className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Build Wealth</h3>
                <p className="text-gray-600 text-sm">
                  Learn proven strategies for saving, investing, and growing your
                  wealth over time
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Avoid Mistakes</h3>
                <p className="text-gray-600 text-sm">
                  Understand common pitfalls and protect yourself from poor
                  investment decisions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-finance-primary to-finance-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl text-white/90 mb-8">
            Choose any topic above and begin your financial education journey today
          </p>
          <Link
            href="/education/market-basics"
            className="inline-block bg-white text-finance-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            Start with Market Basics
          </Link>
        </div>
      </div>
    </div>
  )
}
