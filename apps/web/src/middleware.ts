import { NextResponse, type NextRequest } from 'next/server';

const PROTECTED_PREFIXES = ['/admin'];
const AUTH_PAGES = ['/login'];

export function middleware(req: NextRequest): NextResponse {
  const { pathname, search } = req.nextUrl;
  const token = req.cookies.get('token')?.value;

  const isProtected = PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const isAuthPage = AUTH_PAGES.includes(pathname);

  if (isProtected && !token) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('next', pathname + search);
    return NextResponse.redirect(url);
  }

  if (isAuthPage && token) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/bookings';
    url.search = '';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/|api/|favicon.ico|.*\\..*).*)'],
};
