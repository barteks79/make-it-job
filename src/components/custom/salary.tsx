import { useFormatter, useLocale } from 'next-intl';
import { toLocalSalary } from '@/lib/salary';

// `value` is in US dollars per year, as in the database. Polish pages show zlotys per month
export function Salary({ value }: { value: number }) {
  const locale = useLocale();
  const format = useFormatter();

  return format.number(toLocalSalary(value, locale), 'salary');
}
