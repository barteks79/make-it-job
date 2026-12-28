'use client';

import { useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { Drawer, DrawerContent, DrawerTrigger, DrawerTitle } from '@/components/ui/drawer';
import { MenuIcon } from 'lucide-react';
import NavItem from './nav-item';
import { LanguageSwitch } from './language-switch';
import { ThemeSwitch } from './theme-switch';

export default function MobileNav() {
  const t = useTranslations('Navigation');
  const { data: auth } = authClient.useSession();

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <button
          aria-label={t('openMenu')}
          className="grid place-content-center size-8 cursor-pointer"
        >
          <MenuIcon />
        </button>
      </DrawerTrigger>

      <DrawerContent>
        {/* The menu scrolls on phones where it is higher than the drawer */}
        <div className="flex flex-col gap-5 px-6 pb-4 overflow-y-auto">
          <div className="flex flex-col gap-3">
            <NavItem className="text-xl" href="/">
              {t('home')}
            </NavItem>

            <NavItem className="text-xl" href="/offers">
              {t('offers')}
            </NavItem>

            {auth ? (
              <NavItem className="text-xl" href="/bookmarks">
                {t('bookmarks')}
              </NavItem>
            ) : undefined}

            <NavItem className="text-xl" href="/pricing">
              {t('pricing')}
            </NavItem>
          </div>

          <div className="flex flex-col gap-3">
            {auth ? (
              <>
                <DrawerTitle className="text-2xl">{t('dashboard')}</DrawerTitle>

                <NavItem className="text-xl" href="/dashboard/applications">
                  {t('applications')}
                </NavItem>

                <NavItem className="text-xl" href="/dashboard/inbox">
                  {t('inbox')}
                </NavItem>

                <NavItem className="text-xl" href="/dashboard/my-offers">
                  {t('myOffers')}
                </NavItem>

                <NavItem className="text-xl" href="/dashboard/new-offer">
                  {t('newOffer')}
                </NavItem>

                <NavItem className="text-xl" href="/dashboard/my-companies">
                  {t('myCompanies')}
                </NavItem>

                <NavItem className="text-xl" href="/dashboard/profile">
                  {t('profile')}
                </NavItem>

                <NavItem className="text-xl" href="/dashboard/usage">
                  {t('usage')}
                </NavItem>

                <NavItem className="text-xl" href="/dashboard/settings">
                  {t('settings')}
                </NavItem>
              </>
            ) : (
              <>
                <DrawerTitle className="text-2xl">{t('account')}</DrawerTitle>

                <NavItem className="text-xl" href="/sign-in">
                  {t('signIn')}
                </NavItem>

                <NavItem className="text-xl" href="/sign-up">
                  {t('signUp')}
                </NavItem>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitch variant="full" />
            <ThemeSwitch />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
