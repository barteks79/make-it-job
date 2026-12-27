import type { JobType, WorkType } from '@/types/job-post';

// The database keeps these values in English, so the search also knows how people type them in Polish
export const WORK_TYPE_WORDS: Readonly<Record<WorkType, string>> = {
  Remote: 'praca zdalna zdalnie',
  Hybrid: 'praca hybrydowa hybrydowo',
  'On-site': 'praca stacjonarna stacjonarnie'
};

export const JOB_TYPE_WORDS: Readonly<Record<JobType, string>> = {
  'Full time': 'pełny etat',
  'Part-time': 'część etatu pół etatu',
  Freelance: 'zlecenie',
  Internship: 'staż praktyki'
};
