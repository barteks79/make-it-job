'use client';

import { useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';

type LocalTimeProps = {
  date: Date;
  variant?: 'short' | 'full';
  className?: string;
};

// The server does not know the time zone of the user, so it renders UTC and the browser corrects it
export function LocalTime({ date, variant = 'full', className }: LocalTimeProps) {
  const locale = useLocale();

  const label = useSyncExternalStore(
    subscribe,
    () => (variant === 'full' ? formatFull(date, locale) : formatShort(date, locale, new Date())),
    () => (variant === 'full' ? formatFull(date, locale, 'UTC') : formatDay(date, locale, 'UTC'))
  );

  return (
    <time dateTime={date.toISOString()} className={className}>
      {label}
    </time>
  );
}

function subscribe() {
  return () => {};
}

function formatFull(date: Date, locale: string, timeZone?: string) {
  return date.toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone });
}

function formatDay(date: Date, locale: string, timeZone?: string) {
  return date.toLocaleDateString(locale, { month: 'short', day: 'numeric', timeZone });
}

// The hour for today, the day for this year, the whole date for anything older
function formatShort(date: Date, locale: string, now: Date) {
  if (date.toDateString() === now.toDateString())
    return date.toLocaleTimeString(locale, { timeStyle: 'short' });

  if (date.getFullYear() === now.getFullYear()) return formatDay(date, locale);

  return date.toLocaleDateString(locale, { dateStyle: 'medium' });
}
