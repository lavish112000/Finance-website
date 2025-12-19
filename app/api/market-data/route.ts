import { getMarketData } from '@/lib/market-data'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
export const revalidate = 60 // Cache for 60 seconds

export async function GET() {
  try {
    const data = await getMarketData()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Market data API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch market data' },
      { status: 500 }
    )
  }
}
