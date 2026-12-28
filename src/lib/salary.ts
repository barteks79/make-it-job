import { SALARY_UNITS } from '@/config/salary';
import type { AppLocale } from '@/i18n/routing';

// From US dollars per year to the amount shown in the given language
export function toLocalSalary(salary: number, locale: AppLocale) {
  const { exchangeRate, paymentsPerYear } = SALARY_UNITS[locale];
  return Math.round((salary * exchangeRate) / paymentsPerYear);
}

// The other way round. It is not rounded, so the typed amount comes back exactly the same
export function toYearlyDollars(amount: number, locale: AppLocale) {
  const { exchangeRate, paymentsPerYear } = SALARY_UNITS[locale];
  return (amount * paymentsPerYear) / exchangeRate;
}

// The filters in the address are always in US dollars per year, so they mean the same in every
// language. Half a dollar is less than half a zloty a month, so whole dollars are exact enough
export const toSalaryParam = (amount: number, locale: AppLocale) =>
  String(Math.round(toYearlyDollars(amount, locale)));

export function parseSalaryParam(param: string | null, locale: AppLocale) {
  const salary = parseInt(param ?? '', 10);
  return isNaN(salary) ? undefined : toLocalSalary(salary, locale);
}

// "85 000", "85,000", "$85000" and "85 000,00 zł" are all the same salary
export function parseSalary(value: string) {
  const digits = value
    .replace(/zł|pln|usd|\$|\s/gi, '')
    .replace(/[.,]\d{1,2}$/, '')
    .replace(/[.,]/g, '');
  return /^\d+$/.test(digits) ? Number(digits) : NaN;
}
