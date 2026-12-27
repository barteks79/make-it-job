type FooterLink = { label: string; href: string };
type FooterSection = { title: string; links: FooterLink[] };

export const FOOTER_SECTIONS: Readonly<FooterSection[]> = [
  {
    title: 'Find a job',
    links: [
      { label: 'All offers', href: '/offers' },
      { label: 'Remote jobs', href: '/offers?remote=true' },
      { label: 'Junior roles', href: '/offers?junior=true' },
      { label: 'Internships', href: '/offers?internship=true' },
      { label: 'Saved offers', href: '/bookmarks' }
    ]
  },
  {
    title: 'For companies',
    links: [
      { label: 'Post an offer', href: '/dashboard/new-offer' },
      { label: 'Pricing', href: '/pricing' },
      // The pages below, down to the end of the file, don't exist yet
      { label: 'Hiring guide', href: '/hiring-guide' },
      { label: 'Customer stories', href: '/customers' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Salary report', href: '/salary-report' },
      { label: 'Interview prep', href: '/interview-prep' },
      { label: 'Help center', href: '/help' },
      { label: 'Changelog', href: '/changelog' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press kit', href: '/press' },
      { label: 'Contact', href: '/contact' }
    ]
  }
];

export const LEGAL_LINKS: Readonly<FooterLink[]> = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Security', href: '/security' }
];
