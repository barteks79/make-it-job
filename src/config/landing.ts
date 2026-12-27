import type { ApplicationStatus } from '@/config/application-status';
import type { Experience, JobType, WorkType } from '@/types/job-post';

export type LandingLink = { label: string; href: string };

export const LANDING_LINKS: Readonly<LandingLink[]> = [
  { label: 'Offers', href: '/offers' },
  { label: 'Salaries', href: '/#salaries' },
  { label: 'Applying', href: '/#applying' },
  { label: 'For companies', href: '/#companies' },
  { label: 'Pricing', href: '/pricing' }
];

export const FOOTER_LINKS: Readonly<LandingLink[]> = [
  { label: 'Offers', href: '/offers' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Sign in', href: '/sign-in' },
  { label: 'Create account', href: '/sign-up' }
];

// Words of the sentence in the job finder. `param` is the filter in the address of the
// offers page, options without it do not filter anything
type FinderOption<T> = { label: string; value?: T; param?: string };

export const FINDER_OPTIONS = {
  experience: [
    { label: 'a role at any level' },
    { label: 'a junior role', value: 'Junior', param: 'junior=true' },
    { label: 'a mid-level role', value: 'Mid', param: 'mid=true' },
    { label: 'a senior role', value: 'Senior', param: 'senior=true' }
  ] satisfies FinderOption<Experience>[],
  workType: [
    { label: 'anywhere' },
    { label: 'remotely', value: 'Remote', param: 'remote=true' },
    { label: 'on site', value: 'On-site', param: 'on-site=true' },
    { label: 'in a hybrid setup', value: 'Hybrid', param: 'hybrid=true' }
  ] satisfies FinderOption<WorkType>[],
  jobType: [
    { label: 'on any schedule' },
    { label: 'full time', value: 'Full time', param: 'full-time=true' },
    { label: 'part time', value: 'Part-time', param: 'part-time=true' },
    { label: 'as a freelancer', value: 'Freelance', param: 'freelance=true' },
    { label: 'as an intern', value: 'Internship', param: 'internship=true' }
  ] satisfies FinderOption<JobType>[],
  minSalary: [
    { label: 'any salary' },
    { label: '$50,000 or more', value: 50_000, param: 'salary-min=50000' },
    { label: '$80,000 or more', value: 80_000, param: 'salary-min=80000' },
    { label: '$100,000 or more', value: 100_000, param: 'salary-min=100000' }
  ] satisfies FinderOption<number>[]
} as const;

export type FinderField = keyof typeof FINDER_OPTIONS;

export type ApplyingFeature = { title: string; text: string };

export const APPLYING_FEATURES: Readonly<ApplyingFeature[]> = [
  {
    title: 'Save it for later',
    text: 'Bookmark the offers you like. They wait in one place until you decide.'
  },
  {
    title: 'Apply in two clicks',
    text: 'Check the summary and send it. Your profile replaces the form.'
  },
  {
    title: 'See every answer',
    text: 'Each application has a status, so you know who replied and who you are waiting for.'
  }
];

// Examples shown in the illustrations, not real people or offers
export type SampleApplication = {
  position: string;
  company: string;
  salary: number;
  workType: WorkType;
  applied: string;
  status: ApplicationStatus;
};

export const SAMPLE_APPLICATIONS: Readonly<SampleApplication[]> = [
  {
    position: 'Backend Developer',
    company: 'Northbeam',
    salary: 96_000,
    workType: 'Remote',
    applied: 'today',
    status: 'Pending'
  },
  {
    position: 'Frontend Developer',
    company: 'Lumen Labs',
    salary: 88_000,
    workType: 'Hybrid',
    applied: '3 days ago',
    status: 'Accepted'
  },
  {
    position: 'DevOps Engineer',
    company: 'Harbor Cloud',
    salary: 112_000,
    workType: 'Remote',
    applied: '5 days ago',
    status: 'Pending'
  },
  {
    position: 'Software Engineer',
    company: 'Kitebyte',
    salary: 104_000,
    workType: 'On-site',
    applied: 'week ago',
    status: 'Rejected'
  }
];

export const SAMPLE_CANDIDATE = {
  name: 'Maya Lindqvist',
  biography:
    'Frontend developer with five years in design systems. I like fast pages and small pull requests.',
  skills: ['React', 'TypeScript', 'Next.js', 'Accessibility', 'Figma'],
  resume: 'maya-lindqvist.pdf'
} as const;
