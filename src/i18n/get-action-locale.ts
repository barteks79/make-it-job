import 'server-only';

import { hasLocale } from 'next-intl';
import { headers } from 'next/headers';
import { routing, type AppLocale } from './routing';

const LOCALE_HEADER = 'X-NEXT-INTL-LOCALE'; // set by next-intl in proxy.ts

// The language of the page that called a Server Action
export async function getActionLocale(): Promise<AppLocale> {
  const locale = (await headers()).get(LOCALE_HEADER);
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}
