'use client';

import { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type SidebarLinkProps = { href: string; children: React.ReactNode };

// On pages with an id in the address the pathname is known only at request time
export function SidebarLink(props: SidebarLinkProps) {
  return (
    <li>
      <Suspense fallback={<StyledLink {...props} isActive={false} />}>
        <CurrentLink {...props} />
      </Suspense>
    </li>
  );
}

function CurrentLink(props: SidebarLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === props.href || pathname.startsWith(`${props.href}/`);

  return <StyledLink {...props} isActive={isActive} />;
}

function StyledLink({ href, isActive, children }: SidebarLinkProps & { isActive: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center text-muted-foreground gap-2.5 h-8 px-2 text-sm font-medium rounded-lg hover:bg-sidebar-accent/60 hover:text-foreground transition-colors duration-75',
        {
          'text-foreground bg-sidebar-accent shadow-raised hover:bg-sidebar-accent': isActive
        }
      )}
    >
      {children}
    </Link>
  );
}
