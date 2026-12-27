import Link from 'next/link';

import { FOOTER_LINKS } from '@/config/landing';

export function LandingFooter() {
  return (
    <footer className="border-t">
      <div className="flex flex-col gap-6 max-w-7xl mx-auto px-4 py-10 sm:flex-row sm:justify-between sm:items-center md:px-8">
        <Link href="/" className="font-flavors text-lg tracking-wider uppercase">
          MakeITJob
        </Link>

        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          {FOOTER_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="transition-colors hover:text-foreground">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
