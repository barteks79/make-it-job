'use client';

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function SidebarLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <li>
      <Link
        href={href}
        className={cn(
          'flex items-center text-muted-foreground gap-2.5 h-8 px-2 text-sm font-medium rounded-lg hover:bg-sidebar-accent/60 hover:text-foreground transition-colors duration-75',
          {
            'text-foreground bg-sidebar-accent shadow-raised hover:bg-sidebar-accent': pathname === href
          }
        )}
      >
        {children}
      </Link>
    </li>
  );
}
