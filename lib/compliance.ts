import { ArticleFrontmatter } from './types'

/**
 * Standard financial disclaimer for regulated content
 */
export const FINANCIAL_DISCLAIMER = `
**Disclaimer:** This content is for informational purposes only and does not constitute financial, investment, or legal advice. Please consult a SEBI-registered advisor before making investment decisions. Past performance does not guarantee future results. Investments in securities markets are subject to market risks. Read all scheme-related documents carefully.
`.trim()

/**
 * RBI/Policy specific disclaimer
 */
export const RBI_POLICY_DISCLAIMER = `
**Disclaimer:** This analysis is based on publicly available information and does not constitute financial advice. RBI policies are subject to change. Please refer to official RBI notifications for accurate information. Consult a qualified advisor before making financial decisions.
`.trim()

/**
 * Fintech/Payments disclaimer
 */
export const FINTECH_DISCLAIMER = `
**Disclaimer:** This information is provided for educational purposes only. Fintech products and services are subject to terms and conditions of respective providers. Please read all documents carefully and assess risks before adoption. This is not an endorsement of any product or service.
`.trim()

/**
 * Markets disclaimer
 */
export const MARKETS_DISCLAIMER = `
**Disclaimer:** This content is for informational purposes only and should not be considered as investment advice. Stock market investments are subject to market risks. Consult a SEBI-registered investment advisor before investing. Past performance is not indicative of future returns.
`.trim()

/**
 * Get appropriate disclaimer based on category and flags
 */
export function getDisclaimer(
  frontmatter: ArticleFrontmatter
): string | null {
  // If disclaimer explicitly not required, return null
  if (!frontmatter.disclaimer_required && !frontmatter.regulated) {
    return null
  }

  // Category-specific disclaimers
  switch (frontmatter.category) {
    case 'markets':
      return MARKETS_DISCLAIMER
    case 'policy-rbi':
      return RBI_POLICY_DISCLAIMER
    case 'fintech':
    case 'payments-saas':
      return FINTECH_DISCLAIMER
    case 'personal-finance':
      return FINANCIAL_DISCLAIMER
    default:
      // If regulated but no specific category, use general disclaimer
      return frontmatter.regulated ? FINANCIAL_DISCLAIMER : null
  }
}

/**
 * Check if content requires regulatory compliance markers
 */
export function requiresCompliance(
  frontmatter: ArticleFrontmatter
): boolean {
  return (
    frontmatter.regulated ||
    frontmatter.disclaimer_required ||
    frontmatter.category === 'policy-rbi' ||
    frontmatter.category === 'markets' ||
    frontmatter.impact_level === 'high'
  )
}

/**
 * Generate compliance metadata for search engines
 */
export function getComplianceMetadata(frontmatter: ArticleFrontmatter): {
  isRegulated: boolean
  requiresDisclaimer: boolean
  complianceLevel: 'high' | 'medium' | 'low'
  advisoryRequired: boolean
} {
  return {
    isRegulated: frontmatter.regulated,
    requiresDisclaimer: frontmatter.disclaimer_required || frontmatter.regulated,
    complianceLevel:
      frontmatter.category === 'policy-rbi' || frontmatter.regulated
        ? 'high'
        : frontmatter.category === 'markets'
        ? 'medium'
        : 'low',
    advisoryRequired:
      frontmatter.regulated ||
      frontmatter.impact_level === 'high' ||
      frontmatter.category === 'markets',
  }
}

/**
 * RBI & SEBI compliance keywords for content monitoring
 */
export const COMPLIANCE_KEYWORDS = {
  rbi: [
    'repo rate',
    'monetary policy',
    'cash reserve ratio',
    'crr',
    'slr',
    'statutory liquidity ratio',
    'reverse repo',
    'policy rate',
    'inflation targeting',
  ],
  sebi: [
    'securities',
    'stock recommendation',
    'buy',
    'sell',
    'target price',
    'investment advice',
    'portfolio',
    'mutual fund',
    'ipo',
  ],
  high_risk: [
    'guaranteed returns',
    'risk-free',
    'double your money',
    'insider information',
    'sure shot',
    'tip',
  ],
}

/**
 * Validate content for compliance issues
 * Returns array of warnings if any high-risk keywords found
 */
export function validateCompliance(
  content: string
): { warnings: string[]; requiresReview: boolean } {
  const warnings: string[] = []
  const lowerContent = content.toLowerCase()

  // Check for high-risk keywords
  for (const keyword of COMPLIANCE_KEYWORDS.high_risk) {
    if (lowerContent.includes(keyword)) {
      warnings.push(
        `High-risk keyword detected: "${keyword}". This may violate SEBI guidelines.`
      )
    }
  }

  return {
    warnings,
    requiresReview: warnings.length > 0,
  }
}
