'use client'

import { AlertCircle, Send, Zap } from 'lucide-react'
import { useState } from 'react'

export default function BreakingAlerts() {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('markets')
  const [impactLevel, setImpactLevel] = useState<'high' | 'medium' | 'low'>('high')
  const [message, setMessage] = useState('')

  const activeAlerts = [
    {
      id: 1,
      title: 'RBI Announces Emergency Policy Meeting',
      category: 'policy-rbi',
      time: '2 hours ago',
      active: true,
    },
    {
      id: 2,
      title: 'Nifty 50 Crosses 21,500 Mark',
      category: 'markets',
      time: '4 hours ago',
      active: true,
    },
    {
      id: 3,
      title: 'Major Banking Merger Announced',
      category: 'markets',
      time: '6 hours ago',
      active: false,
    },
  ]

  const handleSendAlert = () => {
    alert('Breaking alert sent! (Demo - would trigger push notifications, WhatsApp, etc.)')
    setTitle('')
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <AlertCircle className="w-8 h-8 text-finance-danger" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Breaking News Alerts
              </h1>
              <p className="text-sm text-gray-600">
                Create and manage breaking market alerts
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Create Alert */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Zap className="w-6 h-6 text-finance-danger" />
              Create Breaking Alert
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Alert Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Breaking: Nifty crosses 22,000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-danger focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-danger focus:border-transparent"
                >
                  <option value="markets">Markets</option>
                  <option value="economy">Economy</option>
                  <option value="policy-rbi">RBI / Policy</option>
                  <option value="fintech">Fintech</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Impact Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['high', 'medium', 'low'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setImpactLevel(level)}
                      className={`px-4 py-2 rounded-lg font-semibold capitalize transition-colors ${
                        impactLevel === level
                          ? level === 'high'
                            ? 'bg-red-500 text-white'
                            : level === 'medium'
                            ? 'bg-yellow-500 text-white'
                            : 'bg-green-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Alert Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="Brief description of the breaking news..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-danger focus:border-transparent"
                />
              </div>

              <button
                onClick={handleSendAlert}
                disabled={!title || !message}
                className="w-full bg-finance-danger hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Breaking Alert
              </button>

              {/* Alert Channels */}
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                <p className="text-sm text-yellow-800 font-semibold mb-2">
                  📢 Alert Channels
                </p>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>✓ Website Breaking News Ticker</li>
                  <li>✓ Push Notifications</li>
                  <li>✓ WhatsApp Broadcast (Future)</li>
                  <li>✓ Telegram Channel (Future)</li>
                  <li>✓ Email Alerts (Future)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Active Alerts */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6">Active Alerts</h2>

            <div className="space-y-4">
              {activeAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border-2 ${
                    alert.active
                      ? 'border-red-200 bg-red-50'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">
                      {alert.title}
                    </h3>
                    {alert.active && (
                      <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">
                        LIVE
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 capitalize">
                      {alert.category}
                    </span>
                    <span className="text-gray-500">{alert.time}</span>
                  </div>
                  {alert.active && (
                    <button className="mt-3 text-sm text-red-600 hover:text-red-700 font-semibold">
                      Deactivate Alert
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Total Today</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Currently Active</p>
                <p className="text-2xl font-bold text-red-600">2</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
