'use client'

import { BarChart3, TrendingUp, Eye, Clock, ArrowUp } from 'lucide-react'

export default function AnalyticsDashboard() {
  const topArticles = [
    {
      title: 'RBI Monetary Policy: Key Highlights',
      category: 'policy-rbi',
      views: 45672,
      change: '+23%',
      trending: true,
    },
    {
      title: 'Nifty 50 Analysis: Market Outlook',
      category: 'markets',
      views: 38921,
      change: '+18%',
      trending: true,
    },
    {
      title: 'UPI Crosses 10 Billion Transactions',
      category: 'fintech',
      views: 32456,
      change: '+12%',
      trending: false,
    },
    {
      title: 'Top 5 Mutual Funds for 2024',
      category: 'personal-finance',
      views: 28934,
      change: '+8%',
      trending: false,
    },
    {
      title: 'GDP Growth Forecast Revised',
      category: 'economy',
      views: 25678,
      change: '+15%',
      trending: true,
    },
  ]

  const categoryPerformance = [
    { category: 'Markets', articles: 342, views: 1250000, engagement: '85%' },
    { category: 'Economy', articles: 256, views: 980000, engagement: '78%' },
    { category: 'RBI / Policy', articles: 189, views: 850000, engagement: '92%' },
    { category: 'Fintech', articles: 298, views: 720000, engagement: '81%' },
    { category: 'Personal Finance', articles: 160, views: 580000, engagement: '76%' },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <BarChart3 className="w-8 h-8 text-finance-primary" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Analytics Dashboard
              </h1>
              <p className="text-sm text-gray-600">
                Performance metrics and insights
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Overview Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Views', value: '4.5M', change: '+12%', icon: Eye },
            { label: 'Avg. Read Time', value: '3:45', change: '+8%', icon: Clock },
            { label: 'Trending', value: '24', change: '+5', icon: TrendingUp },
            { label: 'Engagement', value: '82%', change: '+3%', icon: BarChart3 },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 shadow-md animate-scale-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-finance-primary" />
                <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                  <ArrowUp className="w-4 h-4" />
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Top Performing Articles */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-6">Top Performing Articles</h2>
          <div className="space-y-4">
            {topArticles.map((article, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="text-2xl font-bold text-gray-400">
                  #{idx + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {article.title}
                  </h3>
                  <span className="text-sm text-gray-600 capitalize">
                    {article.category}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{article.views.toLocaleString()}</p>
                  <p className="text-sm text-green-600">{article.change}</p>
                </div>
                {article.trending && (
                  <div className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
                    🔥 Trending
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Category Performance */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-2xl font-bold mb-6">Category Performance</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Category</th>
                  <th className="text-right py-3 px-4">Articles</th>
                  <th className="text-right py-3 px-4">Total Views</th>
                  <th className="text-right py-3 px-4">Engagement</th>
                </tr>
              </thead>
              <tbody>
                {categoryPerformance.map((cat, idx) => (
                  <tr
                    key={idx}
                    className="border-b hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-4 font-semibold">{cat.category}</td>
                    <td className="py-4 px-4 text-right">{cat.articles}</td>
                    <td className="py-4 px-4 text-right font-bold">
                      {(cat.views / 1000000).toFixed(2)}M
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {cat.engagement}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
