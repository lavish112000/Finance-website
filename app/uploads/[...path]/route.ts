import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'

function titleFromFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, '')
  const normalized = withoutExt.replace(/[-_]+/g, ' ').trim()
  return normalized.length > 0
    ? normalized.replace(/\b\w/g, (c) => c.toUpperCase())
    : 'Finance Website'
}

export function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const parts = params.path ?? []
  const last = parts.length > 0 ? parts[parts.length - 1] : 'image'
  const title = titleFromFilename(last)

  const url = request.nextUrl.clone()
  url.pathname = '/api/og'
  url.searchParams.set('title', title)
  url.searchParams.set('category', 'uploads')

  return NextResponse.redirect(url, 307)
}
