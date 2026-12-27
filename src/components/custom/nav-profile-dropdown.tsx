'use client';

import { authClient } from '@/lib/auth/client';
import { unauthorized } from 'next/navigation';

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
  ChartNoAxesColumnIcon,
  ClipboardListIcon,
  InboxIcon,
  PlusIcon,
  UserIcon,
  SettingsIcon
} from 'lucide-react';

export default function NavProfileDropdown() {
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
            <UserAvatar
              src={getProfileImage(user)}
              className="size-10"
              alt="Profile Picture"
            />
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
            Applications
          </DropdownLink>

          <DropdownLink href="/dashboard/inbox">
            <InboxIcon />
            Inbox
          </DropdownLink>

          <DropdownLink href="/dashboard/my-offers">
            <ClipboardListIcon />
            My offers
          </DropdownLink>

          <DropdownLink href="/dashboard/new-offer">
            <PlusIcon />
            New offer
          </DropdownLink>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownLink href="/dashboard/profile">
            <UserIcon />
            Profile
          </DropdownLink>

          <DropdownLink href="/dashboard/usage">
            <ChartNoAxesColumnIcon />
            Usage
          </DropdownLink>

          <DropdownLink href="/dashboard/settings">
            <SettingsIcon />
            Settings
          </DropdownLink>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownLogout />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
