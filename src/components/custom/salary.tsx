import { useFormatter, useLocale } from 'next-intl';
import { convertSalary } from '@/lib/salary';
import type { AppLocale } from '@/i18n/routing';

type SalaryProps = {
  value: number; // from localizePost or selectSalary, already the way the page shows it
  writtenIn?: AppLocale; // for amounts that exist in one language only
};

export function Salary({ value, writtenIn }: SalaryProps) {
  const locale = useLocale();
  const format = useFormatter();

  return format.number(convertSalary(value, writtenIn ?? locale, locale), 'salary');
}
