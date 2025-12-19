'use client'

import Link from 'next/link'
import { Article } from '@/lib/types'
import { AlertCircle } from 'lucide-react'

interface BreakingNewsProps {
  articles: Article[]
}

export default function BreakingNews({ articles }: BreakingNewsProps) {
  if (articles.length === 0) return null

  return (
    <div className="bg-finance-danger text-white py-3 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <AlertCircle className="w-5 h-5 animate-pulse" />
            <span className="font-bold uppercase text-sm tracking-wider">
              Breaking
            </span>
          </div>
          
          <div className="flex-1 overflow-hidden">
            <div className="ticker flex gap-8">
              {[...articles, ...articles].map((article, idx) => (
                <Link
                  key={idx}
                  href={`/${article.slug}`}
                  className="whitespace-nowrap hover:underline transition-all"
                >
                  {article.frontmatter.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
