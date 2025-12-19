import { MarketData } from './types'

// Mock market data - Replace with actual API integration
const MOCK_DATA: MarketData[] = [
  {
    symbol: 'NIFTY50',
    name: 'NIFTY 50',
    price: 21847.5,
    change: 156.3,
    changePercent: 0.72,
    lastUpdated: new Date().toISOString(),
  },
  {
    symbol: 'SENSEX',
    name: 'SENSEX',
    price: 72240.26,
    change: 234.12,
    changePercent: 0.33,
    lastUpdated: new Date().toISOString(),
  },
  {
    symbol: 'BANKNIFTY',
    name: 'Bank Nifty',
    price: 46789.45,
    change: -89.25,
    changePercent: -0.19,
    lastUpdated: new Date().toISOString(),
  },
  {
    symbol: 'USDINR',
    name: 'USD/INR',
    price: 83.12,
    change: 0.05,
    changePercent: 0.06,
    lastUpdated: new Date().toISOString(),
  },
]

async function fetchUsdInrSpot(): Promise<number | null> {
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD', {
      next: { revalidate: 60 },
    })
    if (!response.ok) return null
    const data = (await response.json()) as {
      rates?: Record<string, number>
    }
    const inr = data.rates?.INR
    return typeof inr === 'number' ? inr : null
  } catch {
    return null
  }
}

function withMockVariation(item: MarketData): MarketData {
  return {
    ...item,
    price: item.price + (Math.random() - 0.5) * 10,
    change: item.change + (Math.random() - 0.5) * 5,
    changePercent: item.changePercent + (Math.random() - 0.5) * 0.2,
    lastUpdated: new Date().toISOString(),
  }
}

/**
 * Fetch live market data
 * In production, replace with actual API calls to NSE/BSE/RBI
 * 
 * Recommended APIs:
 * - NSE India: https://www.nseindia.com/api/
 * - Alpha Vantage: https://www.alphavantage.co/
 * - RBI Reference Rate: https://www.rbi.org.in/
 * 
 * Implementation guidelines:
 * 1. Server-side only (never expose API keys to client)
 * 2. Rate-limited (cache for 1-5 minutes)
 * 3. Error handling with fallback to cached data
 * 4. Lazy loading to avoid CLS
 */
export async function getMarketData(): Promise<MarketData[]> {
  // TODO: Replace with actual API integration
  // Example:
  // const response = await fetch('https://api.example.com/market-data', {
  //   headers: { 'X-API-Key': process.env.MARKET_API_KEY },
  //   next: { revalidate: 60 } // Cache for 1 minute
  // })
  // return response.json()

  // Partial real-time upgrade (no API key required): USD/INR spot
  const usdInrSpot = await fetchUsdInrSpot()

  return MOCK_DATA.map((item) => {
    if (item.symbol === 'USDINR' && usdInrSpot !== null) {
      return {
        ...item,
        price: usdInrSpot,
        change: 0,
        changePercent: 0,
        lastUpdated: new Date().toISOString(),
      }
    }

    // Indices remain mocked until a licensed market data provider is configured.
    return withMockVariation(item)
  })
}

export async function getNiftyData(): Promise<MarketData | null> {
  const data = await getMarketData()
  return data.find((item) => item.symbol === 'NIFTY50') || null
}

export async function getSensexData(): Promise<MarketData | null> {
  const data = await getMarketData()
  return data.find((item) => item.symbol === 'SENSEX') || null
}

export async function getBankNiftyData(): Promise<MarketData | null> {
  const data = await getMarketData()
  return data.find((item) => item.symbol === 'BANKNIFTY') || null
}

export async function getUsdInrData(): Promise<MarketData | null> {
  const data = await getMarketData()
  return data.find((item) => item.symbol === 'USDINR') || null
}

/**
 * Format market data for display
 */
export function formatMarketData(data: MarketData): {
  displayPrice: string
  displayChange: string
  displayPercent: string
  isPositive: boolean
} {
  return {
    displayPrice: data.price.toFixed(2),
    displayChange: data.change.toFixed(2),
    displayPercent: data.changePercent.toFixed(2),
    isPositive: data.change >= 0,
  }
}

/**
 * Cache configuration for market data
 * Adjust based on your needs and API rate limits
 */
export const MARKET_DATA_CACHE_CONFIG = {
  revalidate: 60, // Revalidate every 60 seconds
  tags: ['market-data'],
}
