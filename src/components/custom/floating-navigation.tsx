'use client';

import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { Logo } from './logo';
import MobileNav from './mobile-nav';
import { NavAccount, SignedOutLinks } from './nav-account';

import { LANDING_LINKS } from '@/config/landing';
import { LanguageSwitch } from './language-switch';
import { ThemeSwitch } from './theme-switch';

type FloatingNavigationProps = {
  // `hasSessionCookie()` passed without `await`: shows the sign-up button without waiting for the
  // session. Client components, such as error.tsx, can't give it
  hasSession?: Promise<boolean>;
};

// Floats over the landing and the pricing page. It has to be the first child of the element
// that scrolls, and the section below goes under it with a negative margin
export function FloatingNavigation({ hasSession }: FloatingNavigationProps) {
  const t = useTranslations('Navigation');
  const pathname = usePathname();

  return (
    <header className="sticky top-3 z-40 px-3 md:px-6">
      <nav
        aria-label={t('main')}
        className="grid grid-cols-[1fr_auto] items-center max-w-7xl h-14 mx-auto pr-2.5 pl-3 rounded-full bg-background/70 shadow-raised backdrop-blur-xl lg:grid-cols-[1fr_auto_1fr] lg:pl-6"
      >
        <div className="flex items-center gap-2">
          <div className="lg:hidden">
            <MobileNav />
          </div>

          <Link href="/" className="rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
            <Logo />
          </Link>
        </div>

        <ul className="hidden items-center lg:flex">
          {LANDING_LINKS.map(({ id, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={href === pathname ? 'page' : undefined}
                className="px-3 py-2 rounded-full text-sm whitespace-nowrap text-muted-foreground outline-none transition-colors hover:text-foreground aria-[current=page]:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 xl:px-4"
              >
                {t(`landing.${id}`)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex justify-end items-center gap-2">
          <LanguageSwitch className="hidden md:flex" />
          <ThemeSwitch className="hidden size-7.5 md:inline-flex" />

          <Suspense fallback={<SignedOutLinks isHidden />}>
            <NavAccount hasSession={hasSession} />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
