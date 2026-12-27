'use client';

import { authClient } from '@/lib/auth/client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import MobileNav from './mobile-nav';
import NavProfileDropdown from './nav-profile-dropdown';

import { LANDING_LINKS } from '@/config/landing';
import { cn } from '@/lib/utils';

// Floats over the landing and the pricing page. It has to be the first child of the element
// that scrolls, and the section below goes under it with a negative margin
export function FloatingNavigation() {
  const { data: auth, isPending } = authClient.useSession();
  const pathname = usePathname();

  return (
    <header className="sticky top-3 z-40 px-3 md:px-6">
      <nav
        aria-label="Main"
        className="grid grid-cols-[1fr_auto] items-center max-w-7xl h-14 mx-auto pr-2.5 pl-3 rounded-full bg-background/70 shadow-raised backdrop-blur-xl md:grid-cols-[1fr_auto_1fr] md:pl-6"
      >
        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <MobileNav />
          </div>

          <Link href="/" className="font-flavors text-lg tracking-wider uppercase">
            MakeITJob
          </Link>
        </div>

        <ul className="hidden items-center md:flex">
          {LANDING_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={href === pathname ? 'page' : undefined}
                className="px-3 py-2 rounded-full text-sm text-muted-foreground outline-none transition-colors hover:text-foreground aria-[current=page]:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 lg:px-4"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hidden until the session is known, so the buttons don't change after loading */}
        <div
          className={cn(
            'flex justify-end items-center gap-1 transition-opacity',
            isPending ? 'invisible opacity-0' : 'opacity-100'
          )}
        >
          {auth ? (
            <>
              <Button asChild variant="ghost" className="hidden lg:inline-flex">
                <Link href="/dashboard/applications">My applications</Link>
              </Button>
              <NavProfileDropdown />
            </>
          ) : (
            <>
              <Button asChild variant="ghost" className="hidden lg:inline-flex">
                <Link href="/sign-in">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/sign-up">Create account</Link>
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
