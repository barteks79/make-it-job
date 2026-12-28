'use client';

import { useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { Link } from '@/i18n/navigation';

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuList,
  navigationMenuTriggerStyle
} from '@/components/ui/navigation-menu';
import { UnfinishedLink } from './unfinished-link';

import {
  Settings,
  User,
  Inbox,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesColumn,
  ClipboardList,
  Plus
} from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';

export default function MainNavigation() {
  const t = useTranslations('Navigation');
  const { data: auth, isPending } = authClient.useSession();

  return (
    <NavigationMenu className="hidden md:flex" viewport={false}>
      <NavigationMenuList className="gap-1">
        {isPending ? (
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t('dashboard')}</NavigationMenuTrigger>
          </NavigationMenuItem>
        ) : auth ? (
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t('dashboard')}</NavigationMenuTrigger>

            <NavigationMenuContent>
              <ul className="grid grid-cols-2 gap-1 w-[450px]">
                <ListItem title={t('profile')} href="/dashboard/profile" icon={User}>
                  {t('menu.profile')}
                </ListItem>

                <ListItem title={t('settings')} href="/dashboard/settings" icon={Settings}>
                  {t('menu.settings')}
                </ListItem>

                <ListItem title={t('inbox')} href="/dashboard/inbox" icon={Inbox}>
                  {t('menu.inbox')}
                </ListItem>

                <ListItem
                  title={t('applications')}
                  href="/dashboard/applications"
                  icon={BriefcaseBusiness}
                >
                  {t('menu.applications')}
                </ListItem>

                <ListItem title={t('myOffers')} href="/dashboard/my-offers" icon={ClipboardList}>
                  {t('menu.myOffers')}
                </ListItem>

                <ListItem title={t('newOffer')} href="/dashboard/new-offer" icon={Plus}>
                  {t('menu.newOffer')}
                </ListItem>

                <ListItem title={t('myCompanies')} href="/dashboard/my-companies" icon={Building2}>
                  {t('menu.myCompanies')}
                </ListItem>

                <ListItem title={t('usage')} href="/dashboard/usage" icon={ChartNoAxesColumn}>
                  {t('menu.usage')}
                </ListItem>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ) : undefined}

        <NavigationMenuItem>
          <NavigationMenuTrigger>{t('offers')}</NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul className="grid grid-cols-2 gap-1 w-[450px]">
              <li className="row-span-3">
                <NavigationMenuLink asChild className="grid place-items-center h-full">
                  <Link href="/offers">
                    <div className="flex flex-col gap-1 text-center">
                      <span className="text-base leading-none font-medium">{t('allOffers')}</span>
                      <p className="text-muted-foreground text-sm leading-snug">
                        {t('menu.allOffers')}
                      </p>
                    </div>
                  </Link>
                </NavigationMenuLink>
              </li>

              <ListItem title={t('menu.webTitle')}>
                {t('menu.web')}
              </ListItem>

              <ListItem title={t('menu.designTitle')}>
                {t('menu.design')}
              </ListItem>

              <ListItem title={t('menu.securityTitle')}>
                {t('menu.security')}
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {isPending ? (
          <NavigationMenuItem>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              {t('bookmarks')}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ) : auth ? (
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link href="/bookmarks">{t('bookmarks')}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ) : undefined}

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/pricing">{t('pricing')}</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

// Without an address it leads to something that doesn't exist yet, so it shows a tooltip instead
function ListItem({
  title,
  children,
  href,
  icon,
  ...props
}: React.ComponentPropsWithoutRef<'li'> & {
  href?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
}) {
  const Icon = icon;

  const content = (
    <>
      <div className="flex items-center gap-1.5">
        {Icon ? <Icon className="inline-block size-3.5 text-foreground" /> : undefined}
        <span className="text-sm leading-none font-medium">{title}</span>
      </div>
      <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">{children}</p>
    </>
  );

  return (
    <li {...props}>
      {href ? (
        <NavigationMenuLink asChild>
          <Link href={href}>{content}</Link>
        </NavigationMenuLink>
      ) : (
        // Choosing a link closes the menu, here it would hide the tooltip
        <NavigationMenuLink asChild onSelect={event => event.preventDefault()}>
          <UnfinishedLink side="right" className="w-full">
            {content}
          </UnfinishedLink>
        </NavigationMenuLink>
      )}
    </li>
  );
}
