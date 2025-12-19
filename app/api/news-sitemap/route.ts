import { getAllArticles } from '@/lib/mdx'

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'
  const articles = getAllArticles()

  // Get articles from last 2 days for Google News
  const twoDaysAgo = new Date()
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2)

  const recentArticles = articles.filter((article) => {
    const articleDate = new Date(article.frontmatter.date)
    return articleDate >= twoDaysAgo
  })

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${recentArticles
  .map((article) => {
    const { frontmatter, slug } = article
    return `  <url>
    <loc>${siteUrl}/${slug}</loc>
    <news:news>
      <news:publication>
        <news:name>Finance Media Platform</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${frontmatter.date}</news:publication_date>
      <news:title>${escapeXml(frontmatter.title)}</news:title>
      <news:keywords>${frontmatter.tags.join(', ')}</news:keywords>
    </news:news>
    <lastmod>${frontmatter.date}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${frontmatter.breaking ? '1.0' : frontmatter.featured ? '0.9' : '0.8'}</priority>
  </url>`
  })
  .join('\n')}
</urlset>`

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
