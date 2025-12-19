'use client'

import { useState } from 'react'
import { Sparkles, Wand2, FileText, Copy, Check } from 'lucide-react'

export default function AIDrafts() {
  const [topic, setTopic] = useState('')
  const [category, setCategory] = useState('markets')
  const [loading, setLoading] = useState(false)
  const [draft, setDraft] = useState<any>(null)
  const [copied, setCopied] = useState(false)

  const generateDraft = async () => {
    setLoading(true)
    
    // Simulate AI generation
    setTimeout(() => {
      setDraft({
        title: `${topic} - Market Analysis and Key Insights`,
        summary: `Analysis of ${topic} and its impact on Indian financial markets. Key stakeholders and investors should take note of the regulatory implications and market opportunities.`,
        description: `Comprehensive analysis of ${topic}, covering market trends, regulatory updates, and investment implications for Indian investors.`,
        content: `# ${topic} - Detailed Analysis

## Summary
Analysis of ${topic} and its significant impact on the Indian financial markets.

## Key Highlights

### Market Impact
The ${topic} has created substantial ripples across various market segments, with notable movements in equity markets and sectoral indices.

### Regulatory Perspective
From a regulatory standpoint, this development aligns with recent policy frameworks and shows the direction of financial governance in India.

### Investment Implications
Investors should consider the following key points:
- Short-term volatility expected
- Long-term structural changes
- Sector-specific opportunities

## Conclusion
The ${topic} represents a significant development in the Indian financial landscape, requiring careful monitoring and strategic positioning.

*This is an AI-generated draft. Human review and fact-checking required before publication.*`,
        tags: ['markets', 'analysis', 'india', 'investment'],
      })
      setLoading(false)
    }, 2000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Sparkles className="w-8 h-8 text-finance-primary" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                AI Content Assistant
              </h1>
              <p className="text-sm text-gray-600">
                Generate article drafts with AI - Review required before publish
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Wand2 className="w-6 h-6 text-finance-primary" />
              Generate Article Draft
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Topic / Event
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., RBI repo rate change, Nifty 50 crosses 21,000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-primary focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="draft-category"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Category
                </label>
                <select
                  id="draft-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-finance-primary focus:border-transparent"
                >
                  <option value="markets">Markets</option>
                  <option value="economy">Economy</option>
                  <option value="policy-rbi">RBI / Policy</option>
                  <option value="fintech">Fintech</option>
                  <option value="personal-finance">Personal Finance</option>
                </select>
              </div>

              <button
                onClick={generateDraft}
                disabled={!topic || loading}
                className="w-full bg-finance-primary hover:bg-finance-secondary text-white px-6 py-3 rounded-lg font-semibold transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Draft
                  </>
                )}
              </button>
            </div>

            {/* Important Notice */}
            <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
              <p className="text-sm text-yellow-800 font-semibold">
                ⚠️ Important: AI-Generated Content
              </p>
              <p className="text-sm text-yellow-700 mt-1">
                All AI-generated drafts MUST be reviewed, fact-checked, and
                edited by a human editor before publication. This ensures
                accuracy and maintains editorial standards.
              </p>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6 text-finance-primary" />
              Generated Draft
            </h2>

            {!draft ? (
              <div className="text-center py-12 text-gray-400">
                <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Enter a topic and click Generate to create a draft</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Title
                    </label>
                    <button
                      onClick={() => copyToClipboard(draft.title)}
                      className="text-finance-primary hover:text-finance-secondary"
                    >
                      {copied ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <p className="text-gray-900 font-semibold">{draft.title}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Summary (AI Overview)
                  </label>
                  <p className="text-gray-700 text-sm bg-blue-50 p-3 rounded-lg">
                    {draft.summary}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Description
                  </label>
                  <p className="text-gray-700 text-sm">{draft.description}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {draft.tags.map((tag: string, idx: number) => (
                      <span
                        key={idx}
                        className="bg-gray-100 px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Article Content
                    </label>
                    <button
                      onClick={() => copyToClipboard(draft.content)}
                      className="text-finance-primary hover:text-finance-secondary flex items-center gap-1 text-sm"
                    >
                      <Copy className="w-4 h-4" />
                      Copy
                    </button>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg max-h-96 overflow-y-auto">
                    <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans">
                      {draft.content}
                    </pre>
                  </div>
                </div>

                <button className="w-full bg-finance-primary hover:bg-finance-secondary text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                  Create Article in CMS
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
