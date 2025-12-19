'use client'

import { Settings, Bell, Shield, Database, Globe, Users, TrendingUp, MessageCircle, Smartphone, Zap } from 'lucide-react'
import { useState } from 'react'

export default function SettingsDashboard() {
  const [settings, setSettings] = useState({
    siteName: 'Finance Media Platform',
    siteUrl: 'https://yourdomain.com',
    autoPublish: false,
    enableBreakingAlerts: true,
    googleNewsEnabled: true,
    maxArticlesPerDay: 10,
    complianceMode: 'strict',
    // Widget Settings
    marketTickerEnabled: true,
    niftyWidgetEnabled: true,
    sensexWidgetEnabled: true,
    bankNiftyWidgetEnabled: true,
    usdInrWidgetEnabled: true,
    tickerSpeed: 'normal',
    // Alert Channels
    pushNotificationsEnabled: true,
    telegramAlertsEnabled: false,
    whatsappAlertsEnabled: false,
    slackAlertsEnabled: false,
  })

  const handleSave = () => {
    // In production, save to database/API
    localStorage.setItem('platform_settings', JSON.stringify(settings))
    alert('Settings saved successfully!')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Settings className="w-8 h-8 text-finance-primary" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Platform Settings
              </h1>
              <p className="text-sm text-gray-600">
                Configure your finance media platform
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="space-y-6">
          {/* General Settings */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Globe className="w-6 h-6 text-finance-primary" />
              General Settings
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Site Name
                </label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) =>
                    setSettings({ ...settings, siteName: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Site URL
                </label>
                <input
                  type="url"
                  value={settings.siteUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, siteUrl: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Max Articles Per Day
                </label>
                <input
                  type="number"
                  value={settings.maxArticlesPerDay}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      maxArticlesPerDay: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Publishing Settings */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Database className="w-6 h-6 text-finance-primary" />
              Publishing Settings
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                <div>
                  <p className="font-semibold">Auto-Publish Articles</p>
                  <p className="text-sm text-gray-600">
                    Automatically publish approved articles
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.autoPublish}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        autoPublish: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-finance-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-finance-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                <div>
                  <p className="font-semibold">Google News Sitemap</p>
                  <p className="text-sm text-gray-600">
                    Enable Google News sitemap generation
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.googleNewsEnabled}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        googleNewsEnabled: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-finance-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-finance-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Compliance Settings */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6 text-finance-primary" />
              Compliance & Security
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Compliance Mode
                </label>
                <select
                  value={settings.complianceMode}
                  onChange={(e) =>
                    setSettings({ ...settings, complianceMode: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-primary focus:border-transparent"
                >
                  <option value="strict">Strict (RBI + SEBI)</option>
                  <option value="moderate">Moderate (Basic only)</option>
                  <option value="relaxed">Relaxed (Minimal)</option>
                </select>
                <p className="text-sm text-gray-500 mt-2">
                  Strict mode enforces mandatory disclaimers on regulated
                  content
                </p>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                <p className="text-sm text-yellow-800">
                  ⚠️ <strong>Important:</strong> Strict compliance mode is
                  recommended for all finance content to meet RBI/SEBI
                  guidelines.
                </p>
              </div>
            </div>
          </div>

          {/* Alert Settings */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Bell className="w-6 h-6 text-finance-primary" />
              Breaking Alert Settings
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                <div>
                  <p className="font-semibold">Enable Breaking Alerts</p>
                  <p className="text-sm text-gray-600">
                    Send push notifications for breaking news
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.enableBreakingAlerts}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        enableBreakingAlerts: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-finance-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-finance-primary"></div>
                </label>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                <p className="text-sm text-blue-800 mb-2">
                  📢 <strong>Alert Channels:</strong>
                </p>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>✓ Website Breaking News Ticker</li>
                  <li>✓ Push Notifications (Future)</li>
                  <li>✓ WhatsApp Broadcast (Future)</li>
                  <li>✓ Telegram Channel (Future)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Market Widget Controls */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-finance-primary" />
              Live Market Widgets
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                <div>
                  <p className="font-semibold">Market Ticker</p>
                  <p className="text-sm text-gray-600">
                    Show live market ticker at top of page
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.marketTickerEnabled}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        marketTickerEnabled: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-finance-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-finance-primary"></div>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <span className="font-medium">NIFTY 50</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.niftyWidgetEnabled}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          niftyWidgetEnabled: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <span className="font-medium">SENSEX</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.sensexWidgetEnabled}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          sensexWidgetEnabled: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <span className="font-medium">Bank NIFTY</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.bankNiftyWidgetEnabled}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          bankNiftyWidgetEnabled: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <span className="font-medium">USD/INR</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.usdInrWidgetEnabled}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          usdInrWidgetEnabled: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ticker Speed
                </label>
                <select
                  value={settings.tickerSpeed}
                  onChange={(e) =>
                    setSettings({ ...settings, tickerSpeed: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-primary focus:border-transparent"
                >
                  <option value="slow">Slow</option>
                  <option value="normal">Normal</option>
                  <option value="fast">Fast</option>
                </select>
              </div>
            </div>
          </div>

          {/* Alert Channel Configuration */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-finance-primary" />
              Alert Channel Configuration
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="font-semibold">Push Notifications</p>
                    <p className="text-sm text-gray-600">
                      Browser push notifications for breaking news
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.pushNotificationsEnabled}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        pushNotificationsEnabled: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-finance-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-finance-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="font-semibold">Telegram Channel</p>
                    <p className="text-sm text-gray-600">
                      Send alerts to Telegram channel
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.telegramAlertsEnabled}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        telegramAlertsEnabled: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-finance-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-finance-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="font-semibold">WhatsApp Broadcast</p>
                    <p className="text-sm text-gray-600">
                      Send alerts via WhatsApp Business
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.whatsappAlertsEnabled}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        whatsappAlertsEnabled: e.target.checked,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-finance-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-finance-primary"></div>
                </label>
              </div>

              <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg">
                <p className="text-sm text-amber-800">
                  <strong>💡 Tip:</strong> Configure API keys in your environment variables to enable Telegram and WhatsApp integrations.
                </p>
              </div>
            </div>
          </div>

          {/* User Management */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-finance-primary" />
              User Management
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Total Users</p>
                  <p className="text-2xl font-bold">124</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Admins</p>
                  <p className="text-2xl font-bold text-finance-primary">3</p>
                </div>
              </div>

              <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-3 rounded-lg font-semibold transition-colors">
                Manage User Roles
              </button>
            </div>
          </div>

          {/* Save Button */}
          <div className="sticky bottom-4">
            <button
              onClick={handleSave}
              className="w-full bg-finance-primary hover:bg-finance-secondary text-white px-6 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg"
            >
              Save All Settings
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
