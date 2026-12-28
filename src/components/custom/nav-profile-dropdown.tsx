'use client';

import { authClient } from '@/lib/auth/client';
import { unauthorized } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/components/custom/user-avatar';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup
} from '@/components/ui/dropdown-menu';
import DropdownLink from '@/components/custom/dropdown-link';
import DropdownLogout from './dropdown-logout';
import { getProfileImage } from '@/lib/storage/get-profile-image';

import {
  BriefcaseBusinessIcon,
  Building2Icon,
  ChartNoAxesColumnIcon,
  ClipboardListIcon,
  InboxIcon,
  PlusIcon,
  UserIcon,
  SettingsIcon
} from 'lucide-react';

export default function NavProfileDropdown() {
  const t = useTranslations('Navigation');
  const { data } = authClient.useSession();

  const user = data?.user;
  if (!user) unauthorized();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="size-8">
          <UserIcon />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="min-w-60" align="end" sideOffset={6}>
        <DropdownMenuLabel className="p-0 font-normal">
          <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
            <UserAvatar src={getProfileImage(user)} className="size-10" alt={t('profilePicture')} />
            <div className="grid flex-1 text-sm">
              <span className="truncate font-semibold">{user.name}</span>
              <span className="truncate text-foreground/80">{user.email}</span>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownLink href="/dashboard/applications">
            <BriefcaseBusinessIcon />
            {t('applications')}
          </DropdownLink>

          <DropdownLink href="/dashboard/inbox">
            <InboxIcon />
            {t('inbox')}
          </DropdownLink>

          <DropdownLink href="/dashboard/my-offers">
            <ClipboardListIcon />
            {t('myOffers')}
          </DropdownLink>

          <DropdownLink href="/dashboard/new-offer">
            <PlusIcon />
            {t('newOffer')}
          </DropdownLink>

          <DropdownLink href="/dashboard/my-companies">
            <Building2Icon />
            {t('myCompanies')}
          </DropdownLink>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownLink href="/dashboard/profile">
            <UserIcon />
            {t('profile')}
          </DropdownLink>

          <DropdownLink href="/dashboard/usage">
            <ChartNoAxesColumnIcon />
            {t('usage')}
          </DropdownLink>

          <DropdownLink href="/dashboard/settings">
            <SettingsIcon />
            {t('settings')}
          </DropdownLink>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownLogout />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
