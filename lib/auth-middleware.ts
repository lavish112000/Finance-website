import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define role hierarchy
export type UserRole = 'admin' | 'editor' | 'analyst' | 'public';

const roleHierarchy: Record<UserRole, number> = {
  admin: 100,
  editor: 50,
  analyst: 25,
  public: 0,
};

// Route permissions
const routePermissions: Record<string, UserRole> = {
  '/admin-dashboard': 'admin',
  '/admin-dashboard/analytics': 'admin',
  '/admin-dashboard/markets': 'admin',
  '/admin-dashboard/breaking-alerts': 'admin',
  '/admin-dashboard/ai-drafts': 'admin',
  '/admin-dashboard/settings': 'admin',
  '/admin/drafts': 'analyst',
  '/admin/review': 'editor',
  '/admin/publish': 'admin',
};

// Check if user has sufficient role
export function hasPermission(userRole: UserRole, requiredRole: UserRole): boolean {
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

// Get user role from Netlify Identity JWT
export function getUserRole(request: NextRequest): UserRole {
  try {
    // Check for Netlify Identity JWT cookie
    const jwt = request.cookies.get('nf_jwt')?.value;
    
    if (!jwt) {
      return 'public';
    }

    // Decode JWT (note: in production, verify the signature)
    const parts = jwt.split('.');
    if (parts.length !== 3) {
      return 'public';
    }

    const payload = JSON.parse(atob(parts[1]));
    
    // Extract role from app_metadata (Netlify Identity stores roles here)
    const roles = payload.app_metadata?.roles || [];
    
    if (roles.includes('admin')) return 'admin';
    if (roles.includes('editor')) return 'editor';
    if (roles.includes('analyst')) return 'analyst';
    
    return 'public';
  } catch (error) {
    console.error('Error parsing JWT:', error);
    return 'public';
  }
}

// Get required role for a route
export function getRequiredRole(pathname: string): UserRole | null {
  // Check for exact match first
  if (routePermissions[pathname]) {
    return routePermissions[pathname];
  }
  
  // Check for prefix matches (e.g., /admin-dashboard/*)
  for (const [route, role] of Object.entries(routePermissions)) {
    if (pathname.startsWith(route)) {
      return role;
    }
  }
  
  return null;
}

// Auth middleware function
export function authMiddleware(request: NextRequest): NextResponse | null {
  const pathname = request.nextUrl.pathname;
  const requiredRole = getRequiredRole(pathname);
  
  // No authentication required for this route
  if (!requiredRole) {
    return null;
  }
  
  const userRole = getUserRole(request);
  
  // Check if user has permission
  if (!hasPermission(userRole, requiredRole)) {
    // Redirect to login if not authenticated
    if (userRole === 'public') {
      const loginUrl = new URL('/admin-login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    
    // Redirect to unauthorized page if insufficient permissions
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }
  
  return null;
}

// Server-side role check (for use in Server Components/API routes)
export function checkServerAuth(cookies: { get: (name: string) => { value: string } | undefined }, requiredRole: UserRole): { 
  authorized: boolean; 
  userRole: UserRole;
  error?: string;
} {
  try {
    const jwt = cookies.get('nf_jwt')?.value;
    
    if (!jwt) {
      return { authorized: false, userRole: 'public', error: 'Not authenticated' };
    }

    const parts = jwt.split('.');
    if (parts.length !== 3) {
      return { authorized: false, userRole: 'public', error: 'Invalid token' };
    }

    const payload = JSON.parse(atob(parts[1]));
    const roles = payload.app_metadata?.roles || [];
    
    let userRole: UserRole = 'public';
    if (roles.includes('admin')) userRole = 'admin';
    else if (roles.includes('editor')) userRole = 'editor';
    else if (roles.includes('analyst')) userRole = 'analyst';
    
    const authorized = hasPermission(userRole, requiredRole);
    
    return { 
      authorized, 
      userRole,
      error: authorized ? undefined : 'Insufficient permissions'
    };
  } catch (error) {
    console.error('Auth middleware error:', error)
    return { authorized: false, userRole: 'public', error: 'Authentication error' };
  }
}
