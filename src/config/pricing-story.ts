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

// They go around the carousel in this order, small screens show only the first ones
export const CAROUSEL_OFFERS: Readonly<DemoOffer[]> = [
  DEMO_OFFERS.frontend,
  DEMO_OFFERS.backend,
  DEMO_OFFERS.design,
  {
    position: 'DevOps Engineer',
    company: 'Hooli',
    salary: 112000,
    workType: 'Remote',
    jobType: 'Freelance'
  },
  {
    position: 'QA Engineer',
    company: 'Vandelay',
    salary: 68000,
    workType: 'On-site',
    jobType: 'Full time'
  },
  {
    position: 'Data Engineer',
    company: 'Northwind',
    salary: 105000,
    workType: 'Hybrid',
    jobType: 'Full time'
  },
  {
    position: 'iOS Developer',
    company: 'Piedmont',
    salary: 99000,
    workType: 'Remote',
    jobType: 'Part-time'
  },
  {
    position: 'Java Intern',
    company: 'Contoso',
    salary: 38000,
    workType: 'On-site',
    jobType: 'Internship'
  },
  {
    position: 'Security Analyst',
    company: 'Umbrella',
    salary: 101000,
    workType: 'Hybrid',
    jobType: 'Full time'
  },
  {
    position: 'Cloud Architect',
    company: 'Tyrell',
    salary: 128000,
    workType: 'Remote',
    jobType: 'Full time'
  },
  {
    position: 'Android Developer',
    company: 'Wonka',
    salary: 94000,
    workType: 'Hybrid',
    jobType: 'Freelance'
  },
  {
    position: 'Game Developer',
    company: 'Aperture',
    salary: 87000,
    workType: 'On-site',
    jobType: 'Full time'
  },
  {
    position: 'ML Engineer',
    company: 'Cyberdyne',
    salary: 121000,
    workType: 'Remote',
    jobType: 'Part-time'
  }
];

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
