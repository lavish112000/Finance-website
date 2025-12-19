import type { Metadata } from 'next'
import { ArticleFrontmatter } from './types'

interface SEOProps {
  title: string
  description: string
  canonical?: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  tags?: string[]
}

export function generateMetadata(props: SEOProps): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'
  const siteName =
    process.env.NEXT_PUBLIC_SITE_NAME || 'Finance Media Platform'

  return {
    title: props.title,
    description: props.description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: props.canonical || siteUrl,
    },
    openGraph: {
      title: props.title,
      description: props.description,
      url: props.canonical || siteUrl,
      siteName: siteName,
      images: [
        {
          url: props.image || `${siteUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: props.title,
        },
      ],
      locale: 'en_IN',
      type: props.type || 'website',
      ...(props.publishedTime && { publishedTime: props.publishedTime }),
      ...(props.modifiedTime && { modifiedTime: props.modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title: props.title,
      description: props.description,
      images: [props.image || `${siteUrl}/og-image.jpg`],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export function generateArticleSchema(
  article: ArticleFrontmatter,
  slug: string
) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'
  const siteName =
    process.env.NEXT_PUBLIC_SITE_NAME || 'Finance Media Platform'

  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.description,
    image: article.image || `${siteUrl}/og-image.jpg`,
    datePublished: article.date,
    dateModified: article.date,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/${slug}`,
    },
    articleSection: article.category,
    keywords: article.tags.join(', '),
  }
}

export function generateOrganizationSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'
  const siteName =
    process.env.NEXT_PUBLIC_SITE_NAME || 'Finance Media Platform'

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    sameAs: [
      // Add social media URLs
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Editorial',
      email: 'editorial@yourdomain.com',
    },
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateCollectionPageSchema(
  category: string,
  description: string,
  url: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category,
    description: description,
    url: url,
  }
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * Generate FinancialProduct schema for fintech tools, SaaS platforms, payments
 */
export function generateFinancialProductSchema(product: {
  name: string
  description: string
  category: string
  provider: string
  url: string
  rating?: number
  reviewCount?: number
  price?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FinancialProduct',
    name: product.name,
    description: product.description,
    category: product.category,
    provider: {
      '@type': 'Organization',
      name: product.provider,
    },
    url: product.url,
    ...(product.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewCount || 0,
        bestRating: 5,
        worstRating: 1,
      },
    }),
    ...(product.price && {
      offers: {
        '@type': 'Offer',
        price: product.price,
        priceCurrency: 'INR',
      },
    }),
  }
}
