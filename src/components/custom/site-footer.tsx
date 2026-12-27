import Link from 'next/link';

import { Reveal } from './reveal';
import { Spotlight } from './spotlight';
import { SpotlightWordmark } from './spotlight-wordmark';

import { FOOTER_SECTIONS, LEGAL_LINKS } from '@/config/footer';

// Closes the landing and the pricing page
export function SiteFooter() {
  return (
    <footer className="px-3 pt-12 md:px-6">
      <Reveal className="relative isolate max-w-7xl mx-auto overflow-clip rounded-t-3xl bg-card shadow-raised">
        <Spotlight hasPixels />

        <div className="grid gap-12 px-5 pt-10 md:px-12 md:pt-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="reveal flex flex-col items-start gap-4">
            <Link href="/" className="font-flavors text-2xl tracking-wider uppercase">
              MakeITJob
            </Link>
            <p className="max-w-64 text-muted-foreground text-pretty">
              Job offers for people who build software, with the salary on every one.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {FOOTER_SECTIONS.map(({ title, links }, index) => (
              <section
                key={title}
                className="reveal flex flex-col gap-4 text-sm"
                style={{ '--delay': `${(index + 1) * 80}ms` } as React.CSSProperties}
              >
                <h2 className="font-medium">{title}</h2>
                <ul className="flex flex-col gap-3">
                  {links.map(link => (
                    <li key={link.href}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 mx-5 mt-12 pt-6 border-t text-sm text-muted-foreground sm:flex-row sm:justify-between md:mx-12 md:mt-16">
          <p>© 2026 Make IT Job</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {LEGAL_LINKS.map(link => (
              <li key={link.href}>
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
        </div>

        <SpotlightWordmark />
      </Reveal>
    </footer>
  );
}

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    // Not loaded ahead, because some of the pages don't exist yet
    <Link
      href={href}
      prefetch={false}
      className="rounded-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {label}
    </Link>
  );
}
