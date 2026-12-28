import type { Messages } from 'next-intl';

// The ids are keys of the translations. A link without an address leads to a page that doesn't
// exist yet, so it shows a tooltip instead
export type FooterLinkT = { id: keyof Messages['Footer']['links']; href?: string };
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
      { id: 'hiringGuide' },
      { id: 'customers' }
    ]
  },
  {
    id: 'resources',
    links: [
      { id: 'blog' },
      { id: 'salaryReport' },
      { id: 'interviewPrep' },
      { id: 'help' },
      { id: 'changelog' }
    ]
  },
  {
    id: 'company',
    links: [
      { id: 'about' },
      { id: 'careers' },
      { id: 'press' },
      { id: 'contact' }
    ]
  }
];

export const LEGAL_LINKS: Readonly<FooterLinkT[]> = [
  { id: 'privacy', href: '/privacy' },
  { id: 'terms' },
  { id: 'cookies', href: '/privacy#cookies' },
  { id: 'security' }
];
