import type { Experience, JobType, WorkType } from '@/types/job-post';
import type { AppLocale } from '@/i18n/routing';

export const EXPERIENCES = ['Junior', 'Mid', 'Senior'] as const satisfies Readonly<Experience[]>;

export const JOB_TYPES = [
  'Full time',
  'Part-time',
  'Freelance',
  'Internship'
] as const satisfies Readonly<JobType[]>;

export const WORK_TYPES = ['Remote', 'Hybrid', 'On-site'] as const satisfies Readonly<WorkType[]>;

export const OFFER_LIMITS = {
  position: 80, // characters
  location: 80,
  description: 600,
  tag: 30,
  line: 200,
  companyName: 60,
  companyDescription: 600,
  tags: 10, // number of technologies
  lines: 12, // number of responsibilities, and of requirements
  minSalary: 1_000, // US dollars per year
  maxSalary: 1_000_000
} as const;

const EMPTY_TEXT = { position: '', description: '', information: '', requirements: '' };

export const EMPTY_TEXTS: Readonly<Record<AppLocale, typeof EMPTY_TEXT>> = {
  en: EMPTY_TEXT,
  pl: EMPTY_TEXT
};

export const SUGGESTED_TAGS: Readonly<string[]> = [
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'SQL',
  'Docker',
  'AWS',
  'Figma'
];
