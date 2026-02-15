import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Public routes that don't require auth
const PUBLIC_ROUTES = ['/login', '/auth/callback', '/auth/confirm'];

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  // Refresh session if expired
  const { data: { session } } = await supabase.auth.getSession();

  const { pathname } = req.nextUrl;
  const isPublicRoute = PUBLIC_ROUTES.some(r => pathname.startsWith(r));

  // Not logged in trying to access private page → redirect to login
  if (!session && !isPublicRoute) {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = '/login';
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Logged in trying to access login → redirect to dashboard
  if (session && pathname === '/login') {
    const dashUrl = req.nextUrl.clone();
    dashUrl.pathname = '/dashboard';
    return NextResponse.redirect(dashUrl);
  }

  // Redirect root to dashboard or login
  if (pathname === '/') {
    const targetUrl = req.nextUrl.clone();
    targetUrl.pathname = session ? '/dashboard' : '/login';
    return NextResponse.redirect(targetUrl);
  }

  return res;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
