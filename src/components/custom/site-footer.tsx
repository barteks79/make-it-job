import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { Logo } from './logo';
import { Reveal } from './reveal';
import { Spotlight } from './spotlight';
import { SpotlightWordmark } from './spotlight-wordmark';
import { UnfinishedLink } from './unfinished-link';

import { FOOTER_SECTIONS, LEGAL_LINKS, type FooterLinkT } from '@/config/footer';

// Closes the pages outside of the app itself, such as the landing
export function SiteFooter() {
  const t = useTranslations('Footer');

  return (
    <footer className="px-3 pt-12 md:px-6">
      <Reveal className="relative isolate max-w-7xl mx-auto overflow-clip rounded-t-3xl bg-card shadow-raised">
        <Spotlight />

        <div className="grid gap-12 px-5 pt-10 md:px-12 md:pt-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="reveal flex flex-col items-start gap-4">
            <Link href="/" className="rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
              <Logo size="lg" />
            </Link>
            <p className="max-w-64 text-muted-foreground text-pretty">{t('about')}</p>
          </div>

          <nav aria-label={t('label')} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {FOOTER_SECTIONS.map(({ id, links }, index) => (
              <section
                key={id}
                className="reveal flex flex-col gap-4 text-sm"
                style={{ '--delay': `${(index + 1) * 80}ms` } as React.CSSProperties}
              >
                <h2 className="font-medium">{t(`sections.${id}`)}</h2>
                <ul className="flex flex-col gap-3">
                  {links.map(link => (
                    <li key={link.id}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 mx-5 mt-12 pt-6 border-t text-sm text-muted-foreground sm:flex-row sm:justify-between md:mx-12 md:mt-16">
          <p>© 2026 MakeITJob</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {LEGAL_LINKS.map(link => (
              <li key={link.id}>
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

function FooterLink({ id, href }: FooterLinkT) {
  const t = useTranslations('Footer');
  const className =
    'rounded-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50';

  return href ? (
    <Link href={href} prefetch={false} className={className}>
      {t(`links.${id}`)}
    </Link>
  ) : (
    <UnfinishedLink className={className}>{t(`links.${id}`)}</UnfinishedLink>
  );
}
