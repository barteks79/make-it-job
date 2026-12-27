'use client';

import { useSyncExternalStore } from 'react';

type LocalTimeProps = {
  date: Date;
  variant?: 'short' | 'full';
  className?: string;
};

// The server does not know the time zone of the user, so it renders UTC and the browser corrects it
export function LocalTime({ date, variant = 'full', className }: LocalTimeProps) {
  const label = useSyncExternalStore(
    subscribe,
    () => (variant === 'full' ? formatFull(date) : formatShort(date, new Date())),
    () => (variant === 'full' ? formatFull(date, 'UTC') : formatDay(date, 'UTC'))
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

function formatFull(date: Date, timeZone?: string) {
  return date.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone });
}

function formatDay(date: Date, timeZone?: string) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone });
}

// The hour for today, the day for this year, the whole date for anything older
function formatShort(date: Date, now: Date) {
  if (date.toDateString() === now.toDateString())
    return date.toLocaleTimeString('en-US', { timeStyle: 'short' });

  if (date.getFullYear() === now.getFullYear()) return formatDay(date);

  return date.toLocaleDateString('en-US', { dateStyle: 'medium' });
}
