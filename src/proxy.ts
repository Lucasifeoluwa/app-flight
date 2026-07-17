import { NextResponse } from 'next/server';

import { auth } from '@/auth';

export default auth((req) => {
  const isAuthed = !!req.auth;
  const { pathname } = req.nextUrl;

  const isAuthPage = pathname.startsWith('/sign-in');

  if (isAuthPage && isAuthed) {
    return NextResponse.redirect(new URL('/dashboard/inbox', req.nextUrl));
  }

  if (pathname.startsWith('/dashboard') && !isAuthed) {
    const url = new URL('/sign-in', req.nextUrl);
    url.searchParams.set('redirect_url', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/dashboard/:path*', '/sign-in'],
};
