'use client';

import { authClient } from '@/lib/auth/client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

import MainNavigation from './main-navigation';
import NavProfileDropdown from './nav-profile-dropdown';
import MobileNav from './mobile-nav';

export default function Navigation() {
  const { data: auth } = authClient.useSession();

  return (
    <nav className="flex justify-between items-center shrink-0 border-b bg-sidebar px-3 md:px-5 h-14">
      <div className="flex items-center gap-3 md:gap-5">
        <div className="md:hidden">
          <MobileNav />
        </div>

        <Link href="/" className="font-flavors text-lg tracking-wider uppercase text-foreground">
          MakeITJob
        </Link>

        <MainNavigation />
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        {auth ? (
          <>
            <Button asChild className="size-8" variant="outline" size="icon">
              <Link href="/dashboard/new-offer" aria-label="New offer">
                <Plus />
              </Link>
            </Button>

            <NavProfileDropdown />
          </>
        ) : (
          <Button asChild variant="outline" size="sm">
            <Link href="/sign-in">Sign In</Link>
          </Button>
        )}
      </div>
    </nav>
  );
}
