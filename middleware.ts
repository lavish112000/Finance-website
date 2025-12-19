import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { authMiddleware, getRequiredRole } from '@/lib/auth-middleware';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  
  // Skip static assets and API routes that handle their own auth
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/') ||
    pathname.includes('.') ||
    pathname === '/admin-login' ||
    pathname === '/unauthorized'
  ) {
    return NextResponse.next();
  }
  
  // Check if route requires authentication
  const requiredRole = getRequiredRole(pathname);
  
  if (requiredRole) {
    const authResult = authMiddleware(request);
    if (authResult) {
      return authResult;
    }
  }
  
  // Add noindex header for admin routes
  if (pathname.startsWith('/admin-dashboard')) {
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
