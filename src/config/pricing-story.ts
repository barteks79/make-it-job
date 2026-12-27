import type { ApplicationStatus } from '@/config/application-status';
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

// The stages of "From an offer to an answer"
export const JOURNEY_STEPS = [
  {
    title: 'Find an offer that fits',
    description: 'Filter by salary, experience and work type until only the right offers are left.'
  },
  {
    title: 'Apply with one profile',
    description: 'Add your bio, skills and resume once, then apply to as many offers as you like.'
  },
  {
    title: 'Follow every answer',
    description: 'See in one list which applications are pending, accepted or rejected.'
  }
] as const;

// Only the frontend offer from DEMO_OFFERS fits all of them
export const DEMO_FILTERS: Readonly<string[]> = ['Frontend', 'Remote', '$90k+'];

export const DEMO_SKILLS: Readonly<string[]> = ['React', 'TypeScript', 'Next.js', 'CSS'];

// Other applications on the list, next to the one for the frontend offer
export const DEMO_APPLICATIONS: Readonly<{ offer: DemoOffer; status: ApplicationStatus }[]> = [
  {
    offer: {
      position: 'React Developer',
      company: 'Hooli',
      salary: 96000,
      workType: 'Remote',
      jobType: 'Full time'
    },
    status: 'Pending'
  },
  {
    offer: {
      position: 'Web Developer',
      company: 'Vandelay',
      salary: 90000,
      workType: 'Remote',
      jobType: 'Full time'
    },
    status: 'Rejected'
  }
];

export const FREE_STATEMENT: Readonly<string[]> = [
  'Applying is free.',
  'Tracking is free.',
  'Your profile is free.',
  'Pay only when you want more.'
];
