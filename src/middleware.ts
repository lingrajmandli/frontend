// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import path from 'path';

export function middleware(request: NextRequest) {
  // 1. Get the token from cookies
  const token = request.cookies.get('token')?.value;

  // 2. Define which paths are "Public" (Login/Signup)
  const isPublicPath = request.nextUrl.pathname === '/login' ||  request.nextUrl.pathname === '/register';


  // 3. Logic: If no token and trying to access a private page, redirect to Login
  if (!token && !isPublicPath) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 4. Logic: If logged in and trying to go to Login page, send to Home
  if (token && isPublicPath) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  return NextResponse.next();
}

// 5. Tell Next.js which routes to run this global check on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - background.png (your background image)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|background.png).*)',
  ],
};