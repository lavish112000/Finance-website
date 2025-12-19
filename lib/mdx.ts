import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import { Article, ArticleFrontmatter } from './types'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypeStringify from 'rehype-stringify'

const contentDirectory = path.join(process.cwd(), 'content')

function markdownToHtml(markdown: string): string {
  return String(
    unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeRaw)
      .use(rehypeStringify, { allowDangerousHtml: true })
      .processSync(markdown)
  )
}

export function getArticleSlugs(category?: string): string[] {
  const dir = category
    ? path.join(contentDirectory, category)
    : contentDirectory

  if (!fs.existsSync(dir)) {
    return []
  }

  const files = fs.readdirSync(dir, { withFileTypes: true })
  const slugs: string[] = []

  for (const file of files) {
    if (file.isDirectory() && !category) {
      const subFiles = fs
        .readdirSync(path.join(dir, file.name))
        .filter((f) => f.endsWith('.mdx'))
      subFiles.forEach((f) => {
        slugs.push(`${file.name}/${f.replace(/\.mdx$/, '')}`)
      })
    } else if (file.name.endsWith('.mdx')) {
      slugs.push(
        category
          ? `${category}/${file.name.replace(/\.mdx$/, '')}`
          : file.name.replace(/\.mdx$/, '')
      )
    }
  }

  return slugs
}

export function getArticleBySlug(slug: string): Article | null {
  try {
    const fullPath = path.join(contentDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    const readTime = readingTime(content)
    const contentHtml = markdownToHtml(content)

    return {
      slug,
      frontmatter: data as ArticleFrontmatter,
      content,
      contentHtml,
      readingTime: readTime.text,
    }
  } catch (error) {
    console.error('Error loading article:', error)
    return null
  }
}

export function getAllArticles(category?: string): Article[] {
  const slugs = getArticleSlugs(category)
  const articles = slugs
    .map((slug) => getArticleBySlug(slug))
    .filter((article): article is Article => article !== null)
    .sort((a, b) => {
      return (
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
      )
    })

  return articles
}

export function getFeaturedArticles(): Article[] {
  return getAllArticles().filter((article) => article.frontmatter.featured)
}

export function getBreakingNews(): Article[] {
  return getAllArticles()
    .filter((article) => article.frontmatter.breaking)
    .slice(0, 5)
}

export function getArticlesByTag(tag: string): Article[] {
  return getAllArticles().filter((article) =>
    article.frontmatter.tags.includes(tag)
  )
}

export function getAllTags(): string[] {
  const articles = getAllArticles()
  const tags = new Set<string>()
  articles.forEach((article) => {
    article.frontmatter.tags.forEach((tag) => tags.add(tag))
  })
  return Array.from(tags).sort()
}

export function getRelatedArticles(
  currentSlug: string,
  category: string,
  limit: number = 3
): Article[] {
  return getAllArticles(category)
    .filter((article) => article.slug !== currentSlug)
    .slice(0, limit)
}
