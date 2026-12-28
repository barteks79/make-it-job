import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import * as rootParams from 'next/root-params';

import { getFormats } from './formats';
import { routing } from './routing';

export default getRequestConfig(async ({ locale }) => {
  // Server Actions can't read the address, so they pass the language (get-action-locale.ts)
  const currentLocale = locale ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, currentLocale)) notFound();

  return {
    locale: currentLocale,
    messages: (await import(`../../messages/${currentLocale}.json`)).default,
    timeZone: 'UTC',
    formats: getFormats(currentLocale)
  };
});
