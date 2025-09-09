import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname.startsWith('/signin') || pathname.startsWith('/register') || pathname.startsWith('/api/auth');
  if (isAuthRoute) return NextResponse.next();

  if (!token) {
    const url = new URL('/signin', request.url);
    url.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(url);
  }

  // Role-based gating for dashboard routes
  if (pathname.startsWith('/dashboard')) {
    const role = (token as any).role as string | undefined;
    if (!role) return NextResponse.redirect(new URL('/signin', request.url));
    // Example: restrict jobs creation UI to recruiters/admin
    if (pathname.startsWith('/dashboard/jobs')) {
      if (!['ADMIN', 'RECRUITER'].includes(role)) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/:path*', '/signin'],
};



