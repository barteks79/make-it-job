import { SALARY_UNITS } from '@/config/salary';
import type { AppLocale } from '@/i18n/routing';

// How much of the second language's salary makes one of the first, for example 1 dollar a year
// is 0.35 zloty a month
export function getSalaryRatio(from: AppLocale, to: AppLocale) {
  const { exchangeRate: oldRate, paymentsPerYear: oldPayments } = SALARY_UNITS[from];
  const { exchangeRate, paymentsPerYear } = SALARY_UNITS[to];
  return (oldPayments * exchangeRate) / (oldRate * paymentsPerYear);
}

export const convertSalary = (salary: number, from: AppLocale, to: AppLocale) =>
  from === to ? salary : Math.round(salary * getSalaryRatio(from, to));

// The filters in the address are always in US dollars per year, so they mean the same in every
// language. Whole dollars are exact enough, half a dollar a year is less than half a zloty a month
export const toSalaryParam = (amount: number, locale: AppLocale) =>
  String(Math.round(convertSalary(amount, locale, 'en')));

export function parseSalaryParam(param: string | null | undefined, locale: AppLocale) {
  const salary = parseInt(param ?? '', 10);
  return isNaN(salary) ? undefined : convertSalary(salary, 'en', locale);
}

// "85 000", "85,000", "$85000" and "85 000,00 zł" are all the same salary
export function parseSalary(value: string) {
  const digits = value
    .replace(/zł|pln|usd|\$|\s/gi, '')
    .replace(/[.,]\d{1,2}$/, '')
    .replace(/[.,]/g, '');
  return /^\d+$/.test(digits) ? Number(digits) : NaN;
}
