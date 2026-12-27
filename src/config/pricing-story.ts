import type { JobType, WorkType } from '@/types/job-post';

export type DemoOffer = {
  position: string;
  company: string;
  salary: number;
  workType: WorkType;
  jobType: JobType;
};

// Made-up offers for the illustrations on the pricing page
export const DEMO_OFFERS: Readonly<Record<'backend' | 'frontend' | 'design', DemoOffer>> = {
  backend: {
    position: 'Backend Developer',
    company: 'Globex',
    salary: 98000,
    workType: 'On-site',
    jobType: 'Full time'
  },
  frontend: {
    position: 'Frontend Developer',
    company: 'Acme',
    salary: 92000,
    workType: 'Remote',
    jobType: 'Full time'
  },
  design: {
    position: 'UI Designer',
    company: 'Initech',
    salary: 74000,
    workType: 'Hybrid',
    jobType: 'Part-time'
  }
};

// `from` and `to` say when the step is active, in percent of the scrolled section. The
// first step is active before it starts and the last one stays active until the end
export const JOURNEY_STEPS = [
  {
    title: 'Find an offer that fits',
    description: 'Filter by salary, experience and work type until only the right offers are left.',
    from: -25,
    to: 36
  },
  {
    title: 'Apply with one profile',
    description:
      'Add your bio, skills and resume once, then apply to as many offers as you like.',
    from: 32,
    to: 66
  },
  {
    title: 'Follow every answer',
    description: 'See in one list which applications are pending, accepted or rejected.',
    from: 62,
    to: 125
  }
] as const;

export const FREE_STATEMENT: Readonly<string[]> = [
  'Applying is free.',
  'Tracking is free.',
  'Your profile is free.',
  'Pay only when you want more.'
];
