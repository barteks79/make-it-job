import type { AppLocale } from '@/i18n/routing';

type SalaryUnit = {
  currency: 'USD' | 'PLN';
  exchangeRate: number; // how much one US dollar costs
  paymentsPerYear: number;
};

// The database keeps salaries in US dollars per year. Each language shows them the way people
// talk about pay there. The exchange rate is fixed, close to the one of the NBP (4.15 on 2026-12-23),
// and 4.2 / 12 = 0.35 turns round dollars into round zlotys. A new rate also changes the amounts
// that companies typed in zlotys
export const SALARY_UNITS: Readonly<Record<AppLocale, SalaryUnit>> = {
  en: { currency: 'USD', exchangeRate: 1, paymentsPerYear: 1 },
  pl: { currency: 'PLN', exchangeRate: 4.2, paymentsPerYear: 12 }
};

export const EXAMPLE_SALARY = 84_000; // US dollars per year
