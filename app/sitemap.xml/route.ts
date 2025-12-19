import { getAllArticles } from '@/lib/mdx'
import { categories } from '@/lib/categories'

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'
  const articles = getAllArticles()

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>1.0</priority>
  </url>
${categories
  .map(
    (category) => `  <url>
    <loc>${siteUrl}/${category.slug}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`
  )
  .join('\n')}
${articles
  .map((article) => {
    const { frontmatter, slug } = article
    return `  <url>
    <loc>${siteUrl}/${slug}</loc>
    <lastmod>${frontmatter.date}</lastmod>
    <changefreq>${frontmatter.breaking ? 'hourly' : 'daily'}</changefreq>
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
