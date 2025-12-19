'use client'

import { MarketData } from '@/lib/types'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { useEffect, useState } from 'react'

interface MarketTickerProps {
  data: MarketData[]
}

export default function MarketTicker({ data: initialData }: MarketTickerProps) {
  const [data, setData] = useState<MarketData[]>(initialData)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)

    // Update market data every 60 seconds
    const interval = setInterval(async () => {
      try {
        const response = await fetch('/api/market-data')
        if (response.ok) {
          const newData = await response.json()
          setData(newData)
        }
      } catch (error) {
        console.error('Failed to fetch market data:', error)
      }
    }, 60000) // 60 seconds

    return () => clearInterval(interval)
  }, [])

  if (!isClient) {
    return null // Avoid hydration mismatch
  }

  return (
    <div className="bg-finance-dark text-white py-2 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide">
          {data.map((item) => (
            <div
              key={item.symbol}
              className="flex items-center gap-3 min-w-fit"
            >
              <span className="font-semibold text-sm">{item.name}</span>
              <span className="text-lg font-bold">
                {item.symbol === 'USDINR' ? '₹' : ''}
                {item.price.toFixed(2)}
              </span>
              <span
                className={`flex items-center gap-1 text-sm font-semibold ${
                  item.change >= 0 ? 'text-finance-secondary' : 'text-finance-danger'
                }`}
              >
                {item.change >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {item.change >= 0 ? '+' : ''}
                {item.change.toFixed(2)} ({item.changePercent.toFixed(2)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
