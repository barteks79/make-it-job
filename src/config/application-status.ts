import type { Application } from '@/db/schema';

export type ApplicationStatus = Application['status'];

export const APPLICATION_STATUSES: Readonly<ApplicationStatus[]> = [
  'Pending',
  'Accepted',
  'Rejected'
];

export const APPLICATION_STATUS_TONES: Readonly<Record<ApplicationStatus, string>> = {
  Pending:
    'border-amber-600/25 bg-amber-500/12 text-amber-800 dark:border-amber-400/25 dark:text-amber-200',
  Accepted:
    'border-emerald-600/20 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-200',
  Rejected:
    'border-rose-600/20 bg-rose-500/10 text-rose-800 dark:border-rose-400/25 dark:text-rose-200'
};
