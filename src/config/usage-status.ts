export type UsageStatus = 'ok' | 'near' | 'reached';

const NEAR_LIMIT = 0.8; // part of the limit

export function getUsageStatus(used: number, limit: number): UsageStatus {
  if (used >= limit) return 'reached';
  return used / limit >= NEAR_LIMIT ? 'near' : 'ok';
}

type UsageTone = { text: string; bar: string; track: string; badge: string };

export const USAGE_TONES: Readonly<Record<UsageStatus, UsageTone>> = {
  ok: {
    text: 'text-foreground',
    bar: 'bg-primary',
    track: 'bg-primary/15 dark:bg-primary/25',
    badge: ''
  },
  near: {
    text: 'text-amber-700 dark:text-amber-300',
    bar: 'bg-amber-500 dark:bg-amber-400',
    track: 'bg-amber-500/20',
    badge:
      'border-amber-600/25 bg-amber-500/12 text-amber-800 dark:border-amber-400/25 dark:text-amber-200'
  },
  reached: {
    text: 'text-rose-700 dark:text-rose-300',
    bar: 'bg-rose-500',
    track: 'bg-rose-500/20',
    badge:
      'border-rose-600/20 bg-rose-500/10 text-rose-800 dark:border-rose-400/25 dark:text-rose-200'
  }
};
