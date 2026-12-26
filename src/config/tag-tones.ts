import type { JobType, WorkType } from '@/types/job-post';

export const TAG_TONES: Readonly<Record<JobType | WorkType, string>> = {
  'On-site': 'border-sky-600/20 bg-sky-500/10 text-sky-800 dark:border-sky-400/25 dark:text-sky-200',
  Remote:
    'border-emerald-600/20 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-200',
  Hybrid:
    'border-amber-600/25 bg-amber-500/12 text-amber-800 dark:border-amber-400/25 dark:text-amber-200',
  'Full time':
    'border-indigo-600/20 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200',
  'Part-time':
    'border-rose-600/20 bg-rose-500/10 text-rose-800 dark:border-rose-400/25 dark:text-rose-200',
  Freelance:
    'border-orange-600/20 bg-orange-500/10 text-orange-800 dark:border-orange-400/25 dark:text-orange-200',
  Internship:
    'border-fuchsia-600/20 bg-fuchsia-500/10 text-fuchsia-800 dark:border-fuchsia-400/25 dark:text-fuchsia-200'
};
