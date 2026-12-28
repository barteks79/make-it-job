import type { Formats } from 'next-intl';
import { SALARY_UNITS } from '@/config/salary';
import type { AppLocale } from './routing';

// "$" and "zł" in every language, by default the Polish texts would have "USD"
const WHOLE_AMOUNT = {
  style: 'currency',
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0
} as const;

export const getFormats = (locale: AppLocale) =>
  ({
    number: {
      salary: { ...WHOLE_AMOUNT, currency: SALARY_UNITS[locale].currency }, // see toLocalSalary
      USD: { ...WHOLE_AMOUNT, currency: 'USD' },
      PLN: { ...WHOLE_AMOUNT, currency: 'PLN' },
      price: { ...WHOLE_AMOUNT, currency: 'USD' } // plans cost the same in every language
    },
    dateTime: {
      // The limits of the plans start over at midnight UTC, so their days are also given in UTC
      utcDay: { month: 'long', day: 'numeric', timeZone: 'UTC' },
      utcShortDay: { month: 'short', day: 'numeric', timeZone: 'UTC' }
    }
  }) satisfies Formats;
