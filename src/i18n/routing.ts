import { defineRouting } from 'next-intl/routing';

const ONE_YEAR = 60 * 60 * 24 * 365;

export const routing = defineRouting({
  locales: ['en', 'pl'],
  defaultLocale: 'en',
  // English pages have no prefix: /offers and /pl/offers
  localePrefix: 'as-needed',
  // Keeps the chosen language between visits. The first visit follows the browser
  localeCookie: { maxAge: ONE_YEAR }
});

export type AppLocale = (typeof routing.locales)[number];
