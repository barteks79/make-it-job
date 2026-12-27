import { useTranslations } from 'next-intl';
import { countDaysAgo, getRelativeDay } from '@/lib/date';

type RelativeDateProps =
  { date: Date; daysAgo?: undefined } | { date?: undefined; daysAgo: number };

export function RelativeDate({ date, daysAgo }: RelativeDateProps) {
  const t = useTranslations('Dates');
  const { key, count } = getRelativeDay(date ? countDaysAgo(new Date(date)) : daysAgo);

  return t(key, { count });
}
