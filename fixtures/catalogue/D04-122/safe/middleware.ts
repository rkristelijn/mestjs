// catalogue D04-122, safe form: path normalised before the prefix match.
import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const path = decodeURIComponent(req.nextUrl.pathname).toLowerCase().replace(/\/+$/, '');
  if ((path === '/admin' || path.startsWith('/admin/')) && !req.cookies.get('session')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
}
