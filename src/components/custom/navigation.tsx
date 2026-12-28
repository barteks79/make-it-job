'use client';

import { useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

import { Logo } from './logo';
import MainNavigation from './main-navigation';
import NavProfileDropdown from './nav-profile-dropdown';
import MobileNav from './mobile-nav';
import { LanguageSwitch } from './language-switch';
import { ThemeSwitch } from './theme-switch';

export default function Navigation() {
  const t = useTranslations('Navigation');
  const { data: auth } = authClient.useSession();

  return (
    <nav className="flex justify-between items-center shrink-0 border-b bg-sidebar px-3 md:px-5 h-14">
      <div className="flex items-center gap-3 md:gap-5">
        <div className="md:hidden">
          <MobileNav />
        </div>

        <Link href="/" className="rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
          <Logo />
        </Link>

        <MainNavigation />
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <LanguageSwitch className="hidden md:flex" />
        <ThemeSwitch className="hidden size-7.5 md:inline-flex" />

        {auth ? (
          <>
            <Button asChild className="size-8" variant="outline" size="icon">
              <Link href="/dashboard/new-offer" aria-label={t('newOffer')}>
                <Plus />
              </Link>
            </Button>

            <NavProfileDropdown />
          </>
        ) : (
          <Button asChild variant="outline" size="sm">
            <Link href="/sign-in">{t('signIn')}</Link>
          </Button>
        )}
      </div>
    </nav>
  );
}
