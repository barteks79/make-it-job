import { routing, type AppLocale } from './routing';

// Splits "/pl/offers" into the language and the "/offers" part
export function splitLocale(pathname: string): { locale: AppLocale; path: string } {
  const [, segment] = pathname.split('/');
  const locale = routing.locales.find(value => value === segment);

  return locale
    ? { locale, path: pathname.slice(locale.length + 1) || '/' }
    : { locale: routing.defaultLocale, path: pathname };
}

// English is the default, so its addresses have no language in them
export const addLocale = (path: string, locale: AppLocale) =>
  locale === routing.defaultLocale ? path : `/${locale}${path}`;
