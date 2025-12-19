import RSS from 'rss'
import { getAllArticles } from '@/lib/mdx'

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'
  const siteName =
    process.env.NEXT_PUBLIC_SITE_NAME || 'Finance Media Platform'

  const feed = new RSS({
    title: siteName,
    description:
      "India's premier finance and market news platform - Breaking news, market analysis, RBI policy updates, and fintech insights",
    feed_url: `${siteUrl}/api/rss`,
    site_url: siteUrl,
    language: 'en-IN',
    pubDate: new Date().toUTCString(),
    ttl: 60,
  })

  const articles = getAllArticles()

  articles.slice(0, 50).forEach((article) => {
    const { frontmatter, slug } = article

    feed.item({
      title: frontmatter.title,
      description: frontmatter.description,
      url: `${siteUrl}/${slug}`,
      guid: `${siteUrl}/${slug}`,
      categories: [frontmatter.category, ...frontmatter.tags],
      author: frontmatter.author,
      date: frontmatter.date,
      custom_elements: [
        {
          'content:encoded': frontmatter.summary || frontmatter.description,
        },
      ],
    })
  })

  return new Response(feed.xml({ indent: true }), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
