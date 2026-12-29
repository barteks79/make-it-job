import 'server-only';

import { headers } from 'next/headers';
import { getSessionCookie } from 'better-auth/cookies';

// Quick check without the database: without this cookie nobody is signed in. With it the session
// can still turn out to be expired, so never use this to give access to anything
export async function hasSessionCookie() {
  return getSessionCookie(await headers()) !== null;
}
