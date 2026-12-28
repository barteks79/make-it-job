import type { ApplicationStatus } from '@/config/application-status';
import type { JobType, WorkType } from '@/types/job-post';

export type DemoOffer = {
  position: string;
  company: string;
  logo: string; // file in /public
  salary: number;
  workType: WorkType;
  jobType: JobType;
};

// Examples for the illustrations on the pricing page. The companies exist, but the offers are made up
export const DEMO_OFFERS: Readonly<Record<'backend' | 'frontend' | 'design', DemoOffer>> = {
  backend: {
    position: 'Backend Developer',
    company: 'Google',
    logo: '/images/companies/google.webp',
    salary: 98000,
    workType: 'On-site',
    jobType: 'Full time'
  },
  frontend: {
    position: 'Frontend Developer',
    company: 'Netflix',
    logo: '/images/companies/netflix.webp',
    salary: 92000,
    workType: 'Remote',
    jobType: 'Full time'
  },
  design: {
    position: 'UI Designer',
    company: 'Airbnb',
    logo: '/images/companies/airbnb.webp',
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
    company: 'Amazon',
    logo: '/images/companies/amazon.webp',
    salary: 112000,
    workType: 'Remote',
    jobType: 'Freelance'
  },
  {
    position: 'QA Engineer',
    company: 'Uber',
    logo: '/images/companies/uber.webp',
    salary: 68000,
    workType: 'On-site',
    jobType: 'Full time'
  },
  {
    position: 'Data Engineer',
    company: 'Spotify',
    logo: '/images/companies/spotify.webp',
    salary: 105000,
    workType: 'Hybrid',
    jobType: 'Full time'
  },
  {
    position: 'iOS Developer',
    company: 'Slack',
    logo: '/images/companies/slack.webp',
    salary: 99000,
    workType: 'Remote',
    jobType: 'Part-time'
  },
  {
    position: 'Java Intern',
    company: 'JetBrains',
    logo: '/images/companies/jetbrains.webp',
    salary: 38000,
    workType: 'On-site',
    jobType: 'Internship'
  },
  {
    position: 'Security Analyst',
    company: 'Cloudflare',
    logo: '/images/companies/cloudflare.webp',
    salary: 101000,
    workType: 'Hybrid',
    jobType: 'Full time'
  },
  {
    position: 'Cloud Architect',
    company: 'Microsoft',
    logo: '/images/companies/microsoft.webp',
    salary: 128000,
    workType: 'Remote',
    jobType: 'Full time'
  },
  {
    position: 'Android Developer',
    company: 'Discord',
    logo: '/images/companies/discord.webp',
    salary: 94000,
    workType: 'Hybrid',
    jobType: 'Freelance'
  },
  {
    position: 'Game Developer',
    company: 'Unity',
    logo: '/images/companies/unity.webp',
    salary: 87000,
    workType: 'On-site',
    jobType: 'Full time'
  },
  {
    position: 'ML Engineer',
    company: 'NVIDIA',
    logo: '/images/companies/nvidia.webp',
    salary: 121000,
    workType: 'Remote',
    jobType: 'Part-time'
  }
];

// The stages of "From an offer to an answer"
export const JOURNEY_STEPS = ['find', 'apply', 'follow'] as const; // keys of the translations

// Only the frontend offer from DEMO_OFFERS fits all of them
export const DEMO_FILTERS = ['frontend', 'remote', 'salary'] as const;

export const DEMO_SKILLS: Readonly<string[]> = ['React', 'TypeScript', 'Next.js', 'CSS'];

// Other applications on the list, next to the one for the frontend offer
export const DEMO_APPLICATIONS: Readonly<{ offer: DemoOffer; status: ApplicationStatus }[]> = [
  {
    offer: {
      position: 'React Developer',
      company: 'Meta',
      logo: '/images/companies/meta.webp',
      salary: 96000,
      workType: 'Remote',
      jobType: 'Full time'
    },
    status: 'Pending'
  },
  {
    offer: {
      position: 'Web Developer',
      company: 'Uber',
      logo: '/images/companies/uber.webp',
      salary: 90000,
      workType: 'Remote',
      jobType: 'Full time'
    },
    status: 'Rejected'
  }
];
