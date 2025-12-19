import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MarketTicker from '@/components/MarketTicker'
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister'
import { generateMetadata as generateSEO, generateOrganizationSchema } from '@/lib/seo'
import { getMarketData } from '@/lib/market-data'

const inter = Inter({ subsets: ['latin'] })

const baseMetadata = generateSEO({
  title: "Finance Media Platform - India's Premier Market News",
  description:
    'Breaking market news, economy updates, RBI policy, fintech innovation, and personal finance insights. Stay ahead with real-time financial intelligence.',
  canonical: process.env.NEXT_PUBLIC_SITE_URL,
})

export const metadata: Metadata = {
  ...baseMetadata,
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  verification: {
    google: 'your-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#0066FF',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const orgSchema = generateOrganizationSchema()
  const marketData = await getMarketData()

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <ServiceWorkerRegister />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <div className="min-h-screen flex flex-col">
          <MarketTicker data={marketData} />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
