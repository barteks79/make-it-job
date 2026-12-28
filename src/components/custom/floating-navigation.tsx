'use client';

import { useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { Link, usePathname } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { Logo } from './logo';
import MobileNav from './mobile-nav';
import NavProfileDropdown from './nav-profile-dropdown';

import { LANDING_LINKS } from '@/config/landing';
import { cn } from '@/lib/utils';
import { LanguageSwitch } from './language-switch';
import { ThemeSwitch } from './theme-switch';

// Floats over the landing and the pricing page. It has to be the first child of the element
// that scrolls, and the section below goes under it with a negative margin
export function FloatingNavigation() {
  const t = useTranslations('Navigation');
  const { data: auth, isPending } = authClient.useSession();
  const pathname = usePathname();

  return (
    <header className="sticky top-3 z-40 px-3 md:px-6">
      <nav
        aria-label={t('main')}
        className="grid grid-cols-[1fr_auto] items-center max-w-7xl h-14 mx-auto pr-2.5 pl-3 rounded-full bg-background/70 shadow-raised backdrop-blur-xl md:grid-cols-[1fr_auto_1fr] md:pl-4 lg:pl-6"
      >
        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <MobileNav />
          </div>

          <Link href="/" className="rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
            <Logo />
          </Link>
        </div>

        <ul className="hidden items-center md:flex">
          {LANDING_LINKS.map(({ id, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={href === pathname ? 'page' : undefined}
                className="p-2 rounded-full text-sm whitespace-nowrap text-muted-foreground outline-none transition-colors hover:text-foreground aria-[current=page]:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 lg:px-4"
              >
                {t(`landing.${id}`)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex justify-end items-center gap-2">
          <LanguageSwitch className="hidden md:flex" />
          <ThemeSwitch className="hidden size-7.5 md:inline-flex" />

          {/* Hidden until the session is known, so the buttons don't change after loading */}
          <div
            className={cn(
              'flex items-center gap-1 transition-opacity',
              isPending ? 'invisible opacity-0' : 'opacity-100'
            )}
          >
            {auth ? (
              <>
                <Button asChild variant="ghost" className="hidden lg:inline-flex">
                  <Link href="/dashboard/applications">{t('myApplications')}</Link>
                </Button>
                <NavProfileDropdown />
              </>
            ) : (
              <>
                <Button asChild variant="ghost" className="hidden lg:inline-flex">
                  <Link href="/sign-in">{t('signIn')}</Link>
                </Button>
                <Button asChild>
                  <Link href="/sign-up">{t('createAccount')}</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
