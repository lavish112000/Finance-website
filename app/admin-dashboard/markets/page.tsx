'use client'

import { TrendingUp, TrendingDown, Activity, BarChart3 } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function MarketsAdminDashboard() {
  const [marketData, setMarketData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMarketData()
  }, [])

  const fetchMarketData = async () => {
    try {
      const response = await fetch('/api/market-data')
      if (response.ok) {
        const data = await response.json()
        setMarketData(data)
      }
    } catch (error) {
      console.error('Failed to fetch market data:', error)
    } finally {
      setLoading(false)
    }
  }

  const marketNews = [
    {
      id: 1,
      title: 'Nifty 50 hits new record high',
      impact: 'high',
      time: '10 minutes ago',
      status: 'breaking',
    },
    {
      id: 2,
      title: 'FII inflows reach ₹5,000 crore',
      impact: 'medium',
      time: '1 hour ago',
      status: 'active',
    },
    {
      id: 3,
      title: 'Banking sector outperforms',
      impact: 'medium',
      time: '2 hours ago',
      status: 'active',
    },
  ]

  const topMovers = [
    { symbol: 'RELIANCE', change: 3.45, price: 2845.50, volume: '45L' },
    { symbol: 'HDFCBANK', change: 2.78, price: 1680.25, volume: '38L' },
    { symbol: 'INFY', change: -1.23, price: 1456.75, volume: '52L' },
    { symbol: 'TCS', change: 1.89, price: 3678.90, volume: '28L' },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Activity className="w-8 h-8 text-finance-primary" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Live Markets Dashboard
              </h1>
              <p className="text-sm text-gray-600">
                Real-time market data and news monitoring
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Market Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {loading ? (
            <div className="col-span-4 text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-finance-primary mx-auto" />
            </div>
          ) : (
            marketData.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600 font-semibold">
                    {item.name}
                  </span>
                  {item.change >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-finance-secondary" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-finance-danger" />
                  )}
                </div>
                <div className="text-3xl font-bold mb-2">
                  {item.symbol === 'USDINR' ? '₹' : ''}
                  {item.price.toFixed(2)}
                </div>
                <div
                  className={`text-sm font-semibold ${
                    item.change >= 0
                      ? 'text-finance-secondary'
                      : 'text-finance-danger'
                  }`}
                >
                  {item.change >= 0 ? '+' : ''}
                  {item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
                </div>
              </div>
            ))
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Top Movers */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-finance-primary" />
              Top Movers
            </h2>

            <div className="space-y-4">
              {topMovers.map((stock) => (
                <div
                  key={stock.symbol}
                  className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <p className="font-bold text-gray-900">{stock.symbol}</p>
                    <p className="text-sm text-gray-600">Vol: {stock.volume}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹{stock.price.toFixed(2)}</p>
                    <p
                      className={`text-sm font-semibold ${
                        stock.change >= 0
                          ? 'text-finance-secondary'
                          : 'text-finance-danger'
                      }`}
                    >
                      {stock.change >= 0 ? '+' : ''}
                      {stock.change.toFixed(2)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Breaking Market News */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-finance-danger" />
              Breaking Market News
            </h2>

            <div className="space-y-4">
              {marketNews.map((news) => (
                <div
                  key={news.id}
                  className="p-4 rounded-lg border-l-4 border-finance-primary bg-gray-50"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 flex-1">
                      {news.title}
                    </h3>
                    {news.status === 'breaking' && (
                      <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">
                        LIVE
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        news.impact === 'high'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {news.impact.toUpperCase()}
                    </span>
                    <span>{news.time}</span>
                  </div>
                </div>
              ))}

              <button className="w-full bg-finance-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-finance-secondary transition-colors">
                Create Breaking Alert
              </button>
            </div>
          </div>
        </div>

        {/* Market Sentiment */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold mb-6">Market Sentiment</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-finance-secondary mb-2">
                67%
              </div>
              <p className="text-gray-600">Bullish</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-500 mb-2">21%</div>
              <p className="text-gray-600">Neutral</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-finance-danger mb-2">
                12%
              </div>
              <p className="text-gray-600">Bearish</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
