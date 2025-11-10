import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const productInfo = await request.json()

    // Generate comprehensive GTM strategy using AI logic
    const strategy = generateGTMStrategy(productInfo)

    return NextResponse.json({ strategy })
  } catch (error) {
    console.error('Error generating strategy:', error)
    return NextResponse.json(
      { error: 'Failed to generate strategy' },
      { status: 500 }
    )
  }
}

function generateGTMStrategy(productInfo: any) {
  const { name, description, targetAudience, stage, budget, timeline } = productInfo

  // Market Analysis
  const marketAnalysis = generateMarketAnalysis(description, targetAudience, stage)

  // Target Segments
  const targetSegments = generateTargetSegments(targetAudience, description)

  // Positioning
  const positioning = generatePositioning(name, description, targetAudience)

  // Channels
  const channels = generateChannels(budget, targetAudience, stage)

  // Pricing
  const pricing = generatePricing(description, stage, targetAudience)

  // Launch Plan
  const launchPlan = generateLaunchPlan(timeline, stage, budget)

  // Metrics
  const metrics = generateMetrics(stage, description)

  // Risks
  const risks = generateRisks(stage, budget, description)

  return {
    marketAnalysis,
    targetSegments,
    positioning,
    channels,
    pricing,
    launchPlan,
    metrics,
    risks
  }
}

function generateMarketAnalysis(description: string, targetAudience: string, stage: string): string {
  const isAI = description.toLowerCase().includes('ai') || description.toLowerCase().includes('artificial intelligence')
  const isSaaS = description.toLowerCase().includes('saas') || description.toLowerCase().includes('software')

  let analysis = `**Market Opportunity:**\n`

  if (isAI) {
    analysis += `The AI market is experiencing explosive growth, with the global AI software market expected to reach $126B by 2025. Your product enters a rapidly evolving landscape with strong demand for automation and intelligent solutions.\n\n`
  } else if (isSaaS) {
    analysis += `The SaaS market continues to grow at 18% CAGR, with increasing adoption across all business sizes. Cloud-based solutions are now the default choice for modern businesses.\n\n`
  } else {
    analysis += `Your market shows strong potential for innovation and digital transformation. Early adopters are actively seeking solutions that address their specific pain points.\n\n`
  }

  analysis += `**Competitive Landscape:**\n`
  analysis += `Based on your product stage (${stage}), you'll face competition from:\n`
  analysis += `• Established players with market share and brand recognition\n`
  analysis += `• Emerging startups with innovative approaches\n`
  analysis += `• DIY solutions and in-house alternatives\n\n`

  analysis += `**Key Differentiators:**\n`
  analysis += `• Focus on solving specific pain points for ${targetAudience}\n`
  analysis += `• Agility and faster iteration cycles than incumbents\n`
  analysis += `• Modern technology stack and user experience\n`
  analysis += `• Specialized expertise in your niche`

  return analysis
}

function generateTargetSegments(targetAudience: string, description: string): string {
  let segments = `**Primary Segment:**\n`
  segments += `${targetAudience}\n\n`

  segments += `**Segment Characteristics:**\n`
  segments += `• Pain Points: Actively seeking solutions to improve efficiency, reduce costs, or drive growth\n`
  segments += `• Buying Behavior: Research-driven, seeking ROI validation and proof points\n`
  segments += `• Decision Criteria: Value, ease of implementation, support, and scalability\n\n`

  segments += `**Secondary Segments to Explore:**\n`
  segments += `• Adjacent industries with similar pain points\n`
  segments += `• Different company sizes (SMB vs. Enterprise)\n`
  segments += `• Geographic expansion opportunities\n\n`

  segments += `**Segment Prioritization:**\n`
  segments += `Focus on the segment with:\n`
  segments += `1. Highest pain point intensity\n`
  segments += `2. Easiest access and lowest CAC\n`
  segments += `3. Best product-market fit signals\n`
  segments += `4. Strongest word-of-mouth potential`

  return segments
}

function generatePositioning(name: string, description: string, targetAudience: string): string {
  let positioning = `**Value Proposition:**\n`
  positioning += `${name} helps ${targetAudience} by ${description.toLowerCase()}\n\n`

  positioning += `**Positioning Statement:**\n`
  positioning += `For ${targetAudience} who need [key benefit], ${name} is [category] that [unique differentiator]. Unlike [competitors], ${name} provides [key advantage].\n\n`

  positioning += `**Brand Messaging:**\n`
  positioning += `• Core Message: Emphasize transformation and outcomes, not just features\n`
  positioning += `• Tone: Professional yet approachable, confident but not arrogant\n`
  positioning += `• Key Themes: Innovation, reliability, customer success, ROI\n\n`

  positioning += `**Competitive Positioning:**\n`
  positioning += `• Better: Highlight specific areas where you excel\n`
  positioning += `• Different: Emphasize unique approach or methodology\n`
  positioning += `• Faster: Show speed to value and implementation\n`
  positioning += `• Smarter: Demonstrate intelligence and automation capabilities`

  return positioning
}

function generateChannels(budget: string, targetAudience: string, stage: string): string {
  const isLowBudget = budget.includes('<$10k') || budget.includes('$10k-$50k')
  const isMidBudget = budget.includes('$50k-$100k') || budget.includes('$100k-$500k')

  let channels = `**Primary Channels (80% of focus):**\n\n`

  if (isLowBudget) {
    channels += `1. **Content Marketing & SEO**\n`
    channels += `   • Create high-value blog posts, guides, and tutorials\n`
    channels += `   • Target long-tail keywords with buyer intent\n`
    channels += `   • Build organic traffic foundation\n\n`

    channels += `2. **Social Media & Community**\n`
    channels += `   • LinkedIn for B2B, Twitter for tech audiences\n`
    channels += `   • Engage in relevant communities and forums\n`
    channels += `   • Share insights and build thought leadership\n\n`

    channels += `3. **Email Marketing**\n`
    channels += `   • Build email list through lead magnets\n`
    channels += `   • Nurture sequences and product updates\n`
    channels += `   • High ROI channel for early stage\n\n`
  } else if (isMidBudget) {
    channels += `1. **Paid Advertising**\n`
    channels += `   • Google Ads for intent-based keywords\n`
    channels += `   • LinkedIn Ads for B2B targeting\n`
    channels += `   • Retargeting campaigns for website visitors\n\n`

    channels += `2. **Content Marketing & SEO**\n`
    channels += `   • Comprehensive content strategy\n`
    channels += `   • Guest posting and PR opportunities\n`
    channels += `   • Video content and webinars\n\n`

    channels += `3. **Partnership & Integrations**\n`
    channels += `   • Strategic partnerships with complementary tools\n`
    channels += `   • Integration marketplace presence\n`
    channels += `   • Co-marketing opportunities\n\n`
  } else {
    channels += `1. **Multi-Channel Paid Acquisition**\n`
    channels += `   • Google, LinkedIn, Facebook/Instagram ads\n`
    channels += `   • Display and programmatic advertising\n`
    channels += `   • Sponsored content and influencer partnerships\n\n`

    channels += `2. **Events & Field Marketing**\n`
    channels += `   • Conference sponsorships and speaking opportunities\n`
    channels += `   • Virtual and in-person events\n`
    channels += `   • Executive dinners and roundtables\n\n`

    channels += `3. **Sales Development**\n`
    channels += `   • Outbound SDR team for enterprise\n`
    channels += `   • Account-based marketing (ABM)\n`
    channels += `   • Sales enablement and tools\n\n`
  }

  channels += `**Secondary Channels (20% of focus):**\n`
  channels += `• Product Hunt and launch platforms\n`
  channels += `• Affiliate and referral programs\n`
  channels += `• Podcast sponsorships and appearances\n`
  channels += `• Review sites and directories`

  return channels
}

function generatePricing(description: string, stage: string, targetAudience: string): string {
  let pricing = `**Pricing Model Recommendation:**\n\n`

  const isSaaS = description.toLowerCase().includes('saas') || description.toLowerCase().includes('software')
  const isAI = description.toLowerCase().includes('ai')

  if (isSaaS) {
    pricing += `**Tiered SaaS Pricing:**\n`
    pricing += `• Starter: $29-49/month - For individuals and small teams\n`
    pricing += `• Professional: $99-149/month - For growing businesses\n`
    pricing += `• Business: $299-499/month - For larger teams\n`
    pricing += `• Enterprise: Custom - For large organizations\n\n`
  } else if (isAI) {
    pricing += `**Usage-Based Pricing:**\n`
    pricing += `• Free Tier: Limited usage to drive adoption\n`
    pricing += `• Pay-As-You-Go: $0.XX per API call/token\n`
    pricing += `• Monthly Plans: Bundled usage with discounts\n`
    pricing += `• Enterprise: Custom pricing with SLAs\n\n`
  } else {
    pricing += `**Value-Based Pricing:**\n`
    pricing += `• Price based on value delivered to customer\n`
    pricing += `• Consider seat-based, usage-based, or outcome-based models\n`
    pricing += `• Test different price points with early customers\n\n`
  }

  pricing += `**Pricing Strategy:**\n`
  pricing += `• Start with simple, transparent pricing\n`
  pricing += `• Offer annual plans with 15-20% discount\n`
  pricing += `• Consider freemium or free trial (14-30 days)\n`
  pricing += `• Build upgrade paths and expansion revenue\n\n`

  pricing += `**Discounting Policy:**\n`
  pricing += `• Early adopter pricing (20-30% off for first 100 customers)\n`
  pricing += `• No heavy discounting - protects brand value\n`
  pricing += `• Non-profit/education discounts (30-50%)\n`
  pricing += `• Strategic partner pricing on case-by-case basis`

  return pricing
}

function generateLaunchPlan(timeline: string, stage: string, budget: string): string {
  let plan = `**Pre-Launch Phase (Weeks 1-4):**\n`
  plan += `• Finalize MVP and core features\n`
  plan += `• Set up analytics and tracking\n`
  plan += `• Create landing page and sign-up flow\n`
  plan += `• Prepare launch materials (deck, one-pager, demo video)\n`
  plan += `• Build email list and waitlist\n`
  plan += `• Identify beta testers and early adopters\n\n`

  plan += `**Beta Launch (Weeks 5-8):**\n`
  plan += `• Onboard 20-50 beta users\n`
  plan += `• Collect feedback and iterate rapidly\n`
  plan += `• Develop case studies and testimonials\n`
  plan += `• Refine messaging based on user language\n`
  plan += `• Test pricing and packaging\n`
  plan += `• Build FAQ and support resources\n\n`

  plan += `**Public Launch (Weeks 9-12):**\n`
  plan += `• Soft launch to existing audience\n`
  plan += `• Product Hunt launch (if applicable)\n`
  plan += `• Press outreach and media kit\n`
  plan += `• Social media campaign\n`
  plan += `• Launch webinar or demo sessions\n`
  plan += `• Activate partnerships and affiliates\n\n`

  plan += `**Post-Launch Growth (Month 4+):**\n`
  plan += `• Scale winning acquisition channels\n`
  plan += `• Implement onboarding optimization\n`
  plan += `• Build content marketing engine\n`
  plan += `• Expand feature set based on feedback\n`
  plan += `• Focus on retention and expansion revenue\n`
  plan += `• Build community and customer advocacy program\n\n`

  plan += `**Key Launch Activities:**\n`
  plan += `• Week 1: Beta access to waitlist\n`
  plan += `• Week 4: Gather and implement feedback\n`
  plan += `• Week 8: Public launch announcement\n`
  plan += `• Week 12: First metrics review and pivot/persevere decision`

  return plan
}

function generateMetrics(stage: string, description: string): string {
  let metrics = `**North Star Metric:**\n`

  if (description.toLowerCase().includes('saas') || description.toLowerCase().includes('software')) {
    metrics += `Weekly Active Users (WAU) or key value action completion\n\n`
  } else {
    metrics += `Customer value delivered (measured by key outcome metric)\n\n`
  }

  metrics += `**Acquisition Metrics:**\n`
  metrics += `• Website Traffic: Unique visitors, page views, bounce rate\n`
  metrics += `• Lead Generation: Sign-ups, demo requests, trial starts\n`
  metrics += `• Conversion Rate: Visitor → Lead → Customer\n`
  metrics += `• Customer Acquisition Cost (CAC): Total marketing spend / new customers\n`
  metrics += `• Channel Performance: CAC, conversion rate by channel\n\n`

  metrics += `**Activation Metrics:**\n`
  metrics += `• Trial-to-Paid Conversion Rate\n`
  metrics += `• Time to First Value\n`
  metrics += `• Onboarding Completion Rate\n`
  metrics += `• Product Adoption Score\n\n`

  metrics += `**Retention Metrics:**\n`
  metrics += `• Monthly/Annual Churn Rate\n`
  metrics += `• Net Revenue Retention (NRR)\n`
  metrics += `• Customer Lifetime Value (LTV)\n`
  metrics += `• LTV:CAC Ratio (target 3:1 or higher)\n`
  metrics += `• Product Usage: DAU/MAU, feature adoption\n\n`

  metrics += `**Revenue Metrics:**\n`
  metrics += `• Monthly Recurring Revenue (MRR)\n`
  metrics += `• Annual Recurring Revenue (ARR)\n`
  metrics += `• Average Revenue Per User (ARPU)\n`
  metrics += `• Expansion Revenue\n`
  metrics += `• Revenue Growth Rate\n\n`

  metrics += `**Leading Indicators:**\n`
  metrics += `• Product Qualified Leads (PQLs)\n`
  metrics += `• User engagement scores\n`
  metrics += `• NPS and customer satisfaction\n`
  metrics += `• Pipeline velocity and deal size`

  return metrics
}

function generateRisks(stage: string, budget: string, description: string): string {
  let risks = `**Market Risks:**\n\n`

  risks += `**Risk: Market Timing**\n`
  risks += `Too early or too late to market\n`
  risks += `Mitigation: Validate demand through customer conversations, measure early traction signals\n\n`

  risks += `**Risk: Competition**\n`
  risks += `Incumbent or well-funded competitor dominates\n`
  risks += `Mitigation: Focus on specific niche, build differentiation, move fast on product\n\n`

  risks += `**Risk: Product-Market Fit**\n`
  risks += `Building something people don't want\n`
  risks += `Mitigation: Continuous customer feedback, rapid iteration, measure retention metrics\n\n`

  risks += `**Execution Risks:**\n\n`

  risks += `**Risk: Resource Constraints**\n`
  risks += `Limited budget and team bandwidth\n`
  risks += `Mitigation: Focus on highest-ROI activities, leverage no-code tools, outsource strategically\n\n`

  risks += `**Risk: Customer Acquisition**\n`
  risks += `CAC too high or channels don't perform\n`
  risks += `Mitigation: Test multiple channels, optimize conversion funnels, build organic channels early\n\n`

  risks += `**Risk: Churn**\n`
  risks += `Customers leave before achieving ROI\n`
  risks += `Mitigation: Strong onboarding, proactive customer success, measure and act on churn signals\n\n`

  risks += `**Strategic Risks:**\n\n`

  risks += `**Risk: Scaling Too Fast**\n`
  risks += `Burning cash before achieving PMF\n`
  risks += `Mitigation: Phase growth investments, achieve unit economics before scaling\n\n`

  risks += `**Risk: Technical Debt**\n`
  risks += `Product doesn't scale or maintain\n`
  risks += `Mitigation: Balance speed with quality, plan refactoring sprints, monitor technical metrics\n\n`

  risks += `**Risk Monitoring:**\n`
  risks += `• Weekly review of key metrics and early warning signals\n`
  risks += `• Monthly strategic review of market changes\n`
  risks += `• Quarterly scenario planning and contingency updates\n`
  risks += `• Maintain 6-12 month runway buffer`

  return risks
}
