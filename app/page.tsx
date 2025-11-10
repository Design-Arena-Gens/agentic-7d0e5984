'use client'

import { useState } from 'react'
import { Rocket, Target, Users, TrendingUp, DollarSign, Calendar, Lightbulb, ChevronRight, Loader2 } from 'lucide-react'

interface ProductInfo {
  name: string
  description: string
  targetAudience: string
  stage: string
  budget: string
  timeline: string
}

interface GTMStrategy {
  marketAnalysis: string
  targetSegments: string
  positioning: string
  channels: string
  pricing: string
  launchPlan: string
  metrics: string
  risks: string
}

export default function Home() {
  const [step, setStep] = useState(0)
  const [productInfo, setProductInfo] = useState<ProductInfo>({
    name: '',
    description: '',
    targetAudience: '',
    stage: '',
    budget: '',
    timeline: ''
  })
  const [strategy, setStrategy] = useState<GTMStrategy | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const stages = ['Pre-launch', 'MVP', 'Early Traction', 'Growth', 'Scale']
  const budgets = ['<$10k', '$10k-$50k', '$50k-$100k', '$100k-$500k', '$500k+']
  const timelines = ['1-3 months', '3-6 months', '6-12 months', '12+ months']

  const handleInputChange = (field: keyof ProductInfo, value: string) => {
    setProductInfo(prev => ({ ...prev, [field]: value }))
  }

  const canProceedToStrategy = () => {
    return productInfo.name &&
           productInfo.description &&
           productInfo.targetAudience &&
           productInfo.stage &&
           productInfo.budget &&
           productInfo.timeline
  }

  const generateStrategy = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productInfo)
      })

      if (!response.ok) {
        throw new Error('Failed to generate strategy')
      }

      const data = await response.json()
      setStrategy(data.strategy)
      setStep(1)
    } catch (err) {
      setError('Failed to generate strategy. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const exportStrategy = () => {
    if (!strategy) return

    const content = `
# Go-To-Market Strategy for ${productInfo.name}

## Product Overview
- **Name**: ${productInfo.name}
- **Description**: ${productInfo.description}
- **Target Audience**: ${productInfo.targetAudience}
- **Stage**: ${productInfo.stage}
- **Budget**: ${productInfo.budget}
- **Timeline**: ${productInfo.timeline}

## Market Analysis
${strategy.marketAnalysis}

## Target Segments
${strategy.targetSegments}

## Positioning Strategy
${strategy.positioning}

## Distribution Channels
${strategy.channels}

## Pricing Strategy
${strategy.pricing}

## Launch Plan
${strategy.launchPlan}

## Key Metrics & KPIs
${strategy.metrics}

## Risks & Mitigation
${strategy.risks}
    `

    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `gtm-strategy-${productInfo.name.toLowerCase().replace(/\s+/g, '-')}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket className="w-12 h-12 text-blue-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              GTM AI Agent
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Your AI-powered Go-To-Market strategy assistant
          </p>
        </div>

        {step === 0 && (
          <div className="space-y-8">
            {/* Product Information Form */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Target className="w-8 h-8 text-blue-600" />
                Tell us about your product
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    value={productInfo.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="e.g., AI Marketing Assistant"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                    Product Description *
                  </label>
                  <textarea
                    value={productInfo.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Describe your product, its key features, and value proposition..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                    Target Audience *
                  </label>
                  <textarea
                    value={productInfo.targetAudience}
                    onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                    placeholder="Who is your ideal customer? Describe demographics, pain points, behaviors..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                      Product Stage *
                    </label>
                    <select
                      value={productInfo.stage}
                      onChange={(e) => handleInputChange('stage', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select stage</option>
                      {stages.map(stage => (
                        <option key={stage} value={stage}>{stage}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                      GTM Budget *
                    </label>
                    <select
                      value={productInfo.budget}
                      onChange={(e) => handleInputChange('budget', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select budget</option>
                      {budgets.map(budget => (
                        <option key={budget} value={budget}>{budget}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                      Timeline *
                    </label>
                    <select
                      value={productInfo.timeline}
                      onChange={(e) => handleInputChange('timeline', e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select timeline</option>
                      {timelines.map(timeline => (
                        <option key={timeline} value={timeline}>{timeline}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}

                <button
                  onClick={generateStrategy}
                  disabled={!canProceedToStrategy() || loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-3 hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Generating Your Strategy...
                    </>
                  ) : (
                    <>
                      Generate GTM Strategy
                      <ChevronRight className="w-6 h-6" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Features Preview */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <Users className="w-10 h-10 text-blue-600 mb-3" />
                <h3 className="font-bold text-lg mb-2">Market Analysis</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Deep dive into your target market, competition, and opportunities
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <TrendingUp className="w-10 h-10 text-purple-600 mb-3" />
                <h3 className="font-bold text-lg mb-2">Channel Strategy</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Recommended distribution channels and tactics for maximum reach
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <Calendar className="w-10 h-10 text-green-600 mb-3" />
                <h3 className="font-bold text-lg mb-2">Launch Roadmap</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Step-by-step execution plan with timelines and milestones
                </p>
              </div>
            </div>
          </div>
        )}

        {step === 1 && strategy && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setStep(0)}
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
              >
                ← Back to Form
              </button>
              <button
                onClick={exportStrategy}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg"
              >
                Export Strategy
              </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Your Go-To-Market Strategy
              </h2>

              <div className="space-y-8">
                <Section icon={<Target />} title="Market Analysis" content={strategy.marketAnalysis} />
                <Section icon={<Users />} title="Target Segments" content={strategy.targetSegments} />
                <Section icon={<Lightbulb />} title="Positioning Strategy" content={strategy.positioning} />
                <Section icon={<TrendingUp />} title="Distribution Channels" content={strategy.channels} />
                <Section icon={<DollarSign />} title="Pricing Strategy" content={strategy.pricing} />
                <Section icon={<Calendar />} title="Launch Plan" content={strategy.launchPlan} />
                <Section icon={<Target />} title="Key Metrics & KPIs" content={strategy.metrics} />
                <Section icon={<Lightbulb />} title="Risks & Mitigation" content={strategy.risks} />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

function Section({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) {
  return (
    <div className="border-l-4 border-blue-600 pl-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-blue-600">{icon}</div>
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>
      <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
        {content}
      </div>
    </div>
  )
}
