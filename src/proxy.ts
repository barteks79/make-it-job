import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { getSessionCookie } from 'better-auth/cookies';

import { routing } from '@/i18n/routing';
import { addLocale, splitLocale } from '@/i18n/locale-path';

const privateRoutes = ['/dashboard', '/bookmarks', '/complete-profile'];

// Chooses the language: the address, then the saved choice, then the browser
const handleLocale = createMiddleware(routing);

export function proxy(request: NextRequest) {
  const response = handleLocale(request);
  if (response.headers.has('location')) return response; // to the page in the chosen language

  const { locale, path } = splitLocale(request.nextUrl.pathname);
  const session = getSessionCookie(request);

  // redirect to "/sign-in" if not authorized
  if (!session && privateRoutes.some(route => path.startsWith(route))) {
    return NextResponse.redirect(new URL(addLocale('/sign-in', locale), request.url));
  }

  return response;
}

export const config = {
  // all routes except /api, /_next, files such as /icon.png and pictures of link previews, which
  // already have the language in their address
  matcher: ['/((?!api|_next|.*\\..*|.*/opengraph-image).*)']
};
