'use client';

import { Fragment } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SlashIcon } from 'lucide-react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb';

const ID_PATTERN = /^[0-9a-f]{8}-/;

export function DashboardBreadcrumb() {
  const segments = usePathname().split('/').slice(2); // without the "/dashboard" part

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>

        <BreadcrumbItem>
          <BreadcrumbPage className="text-muted-foreground">Dashboard</BreadcrumbPage>
        </BreadcrumbItem>

        {segments.map((segment, idx) => (
          <Fragment key={segment}>
            <BreadcrumbSeparator>
              <SlashIcon />
            </BreadcrumbSeparator>

            <BreadcrumbItem>
              {idx === segments.length - 1 ? (
                <BreadcrumbPage>{createLabel(segment)}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link href={`/dashboard/${segments.slice(0, idx + 1).join('/')}`}>
                    {createLabel(segment)}
                  </Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function createLabel(segment: string) {
  if (ID_PATTERN.test(segment)) return 'Offer';

  const label = segment.replaceAll('-', ' ');
  return label.charAt(0).toUpperCase() + label.slice(1);
}
