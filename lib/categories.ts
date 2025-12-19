import { Category } from './types'

export const categories: Category[] = [
  {
    name: 'Markets',
    slug: 'markets',
    description:
      'Stock market news, BSE, NSE, equity analysis, and market trends',
    icon: 'TrendingUp',
    color: '#0066FF',
  },
  {
    name: 'Economy',
    slug: 'economy',
    description:
      'Economic indicators, GDP, inflation, and macroeconomic analysis',
    icon: 'BarChart3',
    color: '#00C48C',
  },
  {
    name: 'RBI / Policy',
    slug: 'policy-rbi',
    description:
      'Reserve Bank of India updates, monetary policy, and regulatory changes',
    icon: 'Building2',
    color: '#FF4757',
  },
  {
    name: 'Fintech',
    slug: 'fintech',
    description:
      'Digital payments, fintech innovation, UPI, and financial technology',
    icon: 'Smartphone',
    color: '#FFA502',
  },
  {
    name: 'Personal Finance',
    slug: 'personal-finance',
    description:
      'Investment tips, tax planning, mutual funds, and wealth management',
    icon: 'Wallet',
    color: '#7B68EE',
  },
  {
    name: 'Payments & SaaS',
    slug: 'payments-saas',
    description:
      'Payment gateways, SaaS platforms, digital infrastructure, and enterprise fintech',
    icon: 'CreditCard',
    color: '#9C27B0',
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((cat) => cat.slug === slug)
}

export function getCategoryColor(slug: string): string {
  const category = getCategoryBySlug(slug)
  return category?.color || '#0066FF'
}
