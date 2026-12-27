import type { Messages } from 'next-intl';

// The ids are keys of the translations
export type FooterLinkT = { id: keyof Messages['Footer']['links']; href: string };
type FooterSection = { id: keyof Messages['Footer']['sections']; links: FooterLinkT[] };

export const FOOTER_SECTIONS: Readonly<FooterSection[]> = [
  {
    id: 'jobs',
    links: [
      { id: 'offers', href: '/offers' },
      { id: 'remote', href: '/offers?remote=true' },
      { id: 'junior', href: '/offers?junior=true' },
      { id: 'internships', href: '/offers?internship=true' },
      { id: 'saved', href: '/bookmarks' }
    ]
  },
  {
    id: 'companies',
    links: [
      { id: 'post', href: '/dashboard/new-offer' },
      { id: 'pricing', href: '/pricing' },
      // The pages below, down to the end of the file, don't exist yet
      { id: 'hiringGuide', href: '/hiring-guide' },
      { id: 'customers', href: '/customers' }
    ]
  },
  {
    id: 'resources',
    links: [
      { id: 'blog', href: '/blog' },
      { id: 'salaryReport', href: '/salary-report' },
      { id: 'interviewPrep', href: '/interview-prep' },
      { id: 'help', href: '/help' },
      { id: 'changelog', href: '/changelog' }
    ]
  },
  {
    id: 'company',
    links: [
      { id: 'about', href: '/about' },
      { id: 'careers', href: '/careers' },
      { id: 'press', href: '/press' },
      { id: 'contact', href: '/contact' }
    ]
  }
];

export const LEGAL_LINKS: Readonly<FooterLinkT[]> = [
  { id: 'privacy', href: '/privacy' },
  { id: 'terms', href: '/terms' },
  { id: 'cookies', href: '/cookies' },
  { id: 'security', href: '/security' }
];
