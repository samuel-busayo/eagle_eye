import { NextRequest, NextResponse } from 'next/server';

/**
 * Eagle Eye 2027 — Route Protection Middleware
 *
 * Authentication token is stored in localStorage (client-side only).
 * For server-side route protection, we use a cookie called `eagle_auth`
 * that the login page sets alongside localStorage.
 *
 * Protected routes: all /dashboard/** paths
 * Public routes: /login, / (redirects to /login)
 */

const PROTECTED_PREFIX = '/dashboard';
const LOGIN_PATH = '/login';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check for the auth cookie (set at login, cleared at logout)
  const authCookie = request.cookies.get('eagle_auth');
  const isAuthenticated = !!authCookie?.value;

  // Redirect unauthenticated users away from protected routes
  if (pathname.startsWith(PROTECTED_PREFIX) && !isAuthenticated) {
    const loginUrl = new URL(LOGIN_PATH, request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from the login page
  if (pathname === LOGIN_PATH && isAuthenticated) {
    return NextResponse.redirect(new URL(PROTECTED_PREFIX, request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Run middleware on all routes except static assets and API routes
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.png|.*\\.jpg|.*\\.svg|.*\\.ico).*)',
  ],
};
