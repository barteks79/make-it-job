import type { Messages } from 'next-intl';
import type { ApplicationStatus } from '@/config/application-status';
import type { Experience, JobType, WorkType } from '@/types/job-post';

// `id` is the key of the label in the translations

export const LANDING_LINKS = [
  { id: 'offers', href: '/offers' },
  { id: 'salaries', href: '/#salaries' },
  { id: 'applying', href: '/#applying' },
  { id: 'companies', href: '/#companies' },
  { id: 'pricing', href: '/pricing' }
] as const;

// Words of the sentence in the job finder. `id` is the key of the label in the translations,
// `param` is the filter in the address of the offers page. Options without it do not filter anything.
// Salaries are in US dollars per year, for every language
type FinderOption<T> = {
  id: keyof Messages['Landing']['finder']['options'];
  value?: T;
  param?: string;
};

export const FINDER_OPTIONS = {
  experience: [
    { id: 'anyExperience' },
    { id: 'junior', value: 'Junior', param: 'junior=true' },
    { id: 'mid', value: 'Mid', param: 'mid=true' },
    { id: 'senior', value: 'Senior', param: 'senior=true' }
  ] satisfies FinderOption<Experience>[],
  workType: [
    { id: 'anywhere' },
    { id: 'remote', value: 'Remote', param: 'remote=true' },
    { id: 'onSite', value: 'On-site', param: 'on-site=true' },
    { id: 'hybrid', value: 'Hybrid', param: 'hybrid=true' }
  ] satisfies FinderOption<WorkType>[],
  jobType: [
    { id: 'anyJobType' },
    { id: 'fullTime', value: 'Full time', param: 'full-time=true' },
    { id: 'partTime', value: 'Part-time', param: 'part-time=true' },
    { id: 'freelance', value: 'Freelance', param: 'freelance=true' },
    { id: 'internship', value: 'Internship', param: 'internship=true' }
  ] satisfies FinderOption<JobType>[],
  minSalary: [
    { id: 'anySalary' },
    { id: 'minSalary', value: 50_000, param: 'salary-min=50000' },
    { id: 'minSalary', value: 80_000, param: 'salary-min=80000' },
    { id: 'minSalary', value: 100_000, param: 'salary-min=100000' }
  ] satisfies FinderOption<number>[]
} as const;

export type FinderField = keyof typeof FINDER_OPTIONS;

export const APPLYING_FEATURES = ['save', 'apply', 'answer'] as const; // keys of the translations

// Examples shown in the illustrations. The companies exist, but the offers and people are made up
export type SampleApplication = {
  position: string;
  company: string;
  logo: string; // file in /public
  salary: number;
  workType: WorkType;
  daysAgo: number;
  status: ApplicationStatus;
};

export const SAMPLE_APPLICATIONS: Readonly<SampleApplication[]> = [
  {
    position: 'Backend Developer',
    company: 'Google',
    logo: '/images/companies/google.webp',
    salary: 96_000,
    workType: 'Remote',
    daysAgo: 0,
    status: 'Pending'
  },
  {
    position: 'Frontend Developer',
    company: 'Netflix',
    logo: '/images/companies/netflix.webp',
    salary: 88_000,
    workType: 'Hybrid',
    daysAgo: 3,
    status: 'Accepted'
  },
  {
    position: 'DevOps Engineer',
    company: 'Amazon',
    logo: '/images/companies/amazon.webp',
    salary: 112_000,
    workType: 'Remote',
    daysAgo: 5,
    status: 'Pending'
  },
  {
    position: 'Software Engineer',
    company: 'Uber',
    logo: '/images/companies/uber.webp',
    salary: 104_000,
    workType: 'On-site',
    daysAgo: 7,
    status: 'Rejected'
  }
];

export const SAMPLE_CANDIDATE = {
  name: 'Maya Lindqvist',
  // by Vitaly Gariev, Unsplash License: https://unsplash.com/photos/TrFzLftMEms
  photo: '/images/maya-lindqvist.webp',
  skills: ['React', 'TypeScript', 'Next.js', 'Accessibility', 'Figma'],
  resume: 'maya-lindqvist.pdf'
} as const;
