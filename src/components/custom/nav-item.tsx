'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

import { DrawerClose } from '@/components/ui/drawer';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

// A link in the mobile menu, which closes the menu when chosen
export default function NavItem({
  children,
  href,
  className
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <DrawerClose asChild>
      <Link
        href={href}
        className={cn(
          'text-foreground/80 transition-colors text-sm',
          { 'text-foreground hover:text-foreground/80': isActive },
          className
        )}
      >
        {children}
      </Link>
    </DrawerClose>
  );
}
