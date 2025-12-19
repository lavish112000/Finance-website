'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getCurrentUser, logoutUser } from '@/lib/auth'
import { User } from '@/lib/types'
import {
  LayoutDashboard,
  TrendingUp,
  AlertCircle,
  BarChart3,
  FileText,
  Settings,
  LogOut,
  Bell,
  Sparkles,
} from 'lucide-react'

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setUser(getCurrentUser())
  }, [])

  const handleLogout = () => {
    logoutUser()
    window.location.href = '/'
  }

  const stats = [
    {
      title: 'Total Articles',
      value: '1,245',
      change: '+12%',
      trend: 'up',
      icon: FileText,
      color: 'bg-blue-500',
    },
    {
      title: 'Breaking News',
      value: '3',
      change: 'Active',
      trend: 'neutral',
      icon: AlertCircle,
      color: 'bg-red-500',
    },
    {
      title: 'Trending Stories',
      value: '24',
      change: '+5',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-green-500',
    },
    {
      title: 'High Impact',
      value: '18',
      change: 'Today',
      trend: 'neutral',
      icon: Bell,
      color: 'bg-orange-500',
    },
  ]

  const quickActions = [
    {
      title: 'Analytics Dashboard',
      description: 'View detailed performance metrics',
      href: '/admin-dashboard/analytics',
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Market Updates',
      description: 'Manage market news and alerts',
      href: '/admin-dashboard/markets',
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Breaking Alerts',
      description: 'Create and manage breaking news',
      href: '/admin-dashboard/breaking-alerts',
      icon: AlertCircle,
      color: 'from-red-500 to-red-600',
    },
    {
      title: 'AI Content Assistant',
      description: 'Generate article drafts with AI',
      href: '/admin-dashboard/ai-drafts',
      icon: Sparkles,
      color: 'from-purple-500 to-purple-600',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <LayoutDashboard className="w-8 h-8 text-finance-primary" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Admin Dashboard
                </h1>
                <p className="text-sm text-gray-600">
                  Welcome back, {user?.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="text-gray-600 hover:text-finance-primary"
              >
                View Site
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow animate-scale-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span
                  className={`text-sm font-semibold ${
                    stat.trend === 'up'
                      ? 'text-green-600'
                      : 'text-gray-600'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, idx) => (
              <Link
                key={idx}
                href={action.href}
                className="group relative bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all overflow-hidden animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                />
                
                <action.icon className="w-10 h-10 text-finance-primary mb-4 transform group-hover:scale-110 transition-transform" />
                
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {action.title}
                </h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              {
                action: 'Published article',
                title: 'RBI Announces New Monetary Policy',
                time: '2 hours ago',
                type: 'publish',
              },
              {
                action: 'Breaking news alert',
                title: 'Nifty 50 crosses 21,000 mark',
                time: '4 hours ago',
                type: 'alert',
              },
              {
                action: 'Updated article',
                title: 'UPI Transactions Hit Record High',
                time: '6 hours ago',
                type: 'update',
              },
            ].map((activity, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'publish'
                      ? 'bg-green-100 text-green-600'
                      : activity.type === 'alert'
                      ? 'bg-red-100 text-red-600'
                      : 'bg-blue-100 text-blue-600'
                  }`}
                >
                  {activity.type === 'publish' ? (
                    <FileText className="w-5 h-5" />
                  ) : activity.type === 'alert' ? (
                    <AlertCircle className="w-5 h-5" />
                  ) : (
                    <Settings className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">{activity.action}</p>
                  <p className="font-semibold text-gray-900">
                    {activity.title}
                  </p>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
