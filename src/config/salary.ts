import type { AppLocale } from '@/i18n/routing';

type SalaryUnit = {
  currency: 'USD' | 'PLN';
  paymentsPerYear: number;
  exchangeRate: number; // how much one US dollar costs
  min: number;
  max: number;
  example: number; // shown in the empty field
};

// Each language of an offer has its own salary, typed and saved the way people talk about pay there.
// The exchange rate is only for offers without a salary in the language of the page. It is fixed,
// close to the one of the NBP (4.15 on 2026-12-23), and 4.2 / 12 = 0.35 turns round dollars into
// round zlotys
export const SALARY_UNITS: Readonly<Record<AppLocale, SalaryUnit>> = {
  en: {
    currency: 'USD',
    paymentsPerYear: 1,
    exchangeRate: 1,
    min: 1_000,
    max: 1_000_000,
    example: 85_000
  },
  pl: {
    currency: 'PLN',
    paymentsPerYear: 12,
    exchangeRate: 4.2,
    min: 300,
    max: 400_000,
    example: 25_000
  }
};
