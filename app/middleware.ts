import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const { pathname } = request.nextUrl;

  // Public paths that don't require authentication
  const publicPaths = [
    '/',
    '/auth/login',
    '/auth/register',
    '/auth/forgot-password',
    '/properties',
    '/properties/[id]',
    '/agents',
    '/agents/[id]',
    '/about',
    '/contact',
  ];
  
  const isPublicPath = publicPaths.some(path => 
    pathname === '/' || 
    pathname.startsWith('/auth/') ||
    pathname.startsWith('/properties') && !pathname.includes('/new') && !pathname.includes('/edit') ||
    pathname.startsWith('/agents') && !pathname.includes('/dashboard') ||
    pathname === '/about' ||
    pathname === '/contact'
  );

  // API routes
  const isApiRoute = pathname.startsWith('/api');

  // Dashboard routes
  const isDashboardRoute = pathname.startsWith('/dashboard');
  const isAdminRoute = pathname.startsWith('/admin');
  const isAgentRoute = pathname.startsWith('/agent/dashboard');
  const isLandlordRoute = pathname.startsWith('/landlord/dashboard');

  // Redirect to login if not authenticated and trying to access protected route
  if (!token && !isPublicPath && !isApiRoute) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based access control
  if (token) {
    const userRole = token.role as string;

    // Admin routes - only accessible by admins
    if (isAdminRoute && userRole !== 'admin') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Agent dashboard routes - only accessible by agents
    if (isAgentRoute && userRole !== 'agent') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Landlord dashboard routes - only accessible by landlords
    if (isLandlordRoute && userRole !== 'landlord') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Redirect authenticated users away from auth pages
    if (pathname.startsWith('/auth/') && pathname !== '/auth/error') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/agent/dashboard/:path*',
    '/landlord/dashboard/:path*',
    '/properties/new',
    '/properties/:path*/edit',
    '/auth/:path*',
  ],
};