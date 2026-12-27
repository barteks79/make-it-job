import type { Formats } from 'next-intl';

export const formats = {
  number: {
    salary: {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'narrowSymbol', // "$" also in Polish, where the default is "USD"
      maximumFractionDigits: 0
    }
  },
  dateTime: {
    // The limits of the plans start over at midnight UTC, so their days are also given in UTC
    utcDay: { month: 'long', day: 'numeric', timeZone: 'UTC' },
    utcShortDay: { month: 'short', day: 'numeric', timeZone: 'UTC' }
  }
} satisfies Formats;
