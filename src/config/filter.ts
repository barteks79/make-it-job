import { type FilterCategoriesT } from '@/lib/post/get-filter-categories';

export const fallbackCategories = {
  jobType: [
    {
      type: 'Full time',
      count: 0
    },
    {
      type: 'Part-time',
      count: 0
    },
    {
      type: 'Freelance',
      count: 0
    },
    {
      type: 'Internship',
      count: 0
    }
  ],
  workType: [
    {
      type: 'On-site',
      count: 0
    },
    {
      type: 'Remote',
      count: 0
    },
    {
      type: 'Hybrid',
      count: 0
    }
  ],
  experience: [
    {
      type: 'Junior',
      count: 0
    },
    {
      type: 'Mid',
      count: 0
    },
    {
      type: 'Senior',
      count: 0
    }
  ],
  language: [
    {
      type: 'en',
      count: 0
    },
    {
      type: 'pl',
      count: 0
    }
  ]
} satisfies Awaited<FilterCategoriesT>;
