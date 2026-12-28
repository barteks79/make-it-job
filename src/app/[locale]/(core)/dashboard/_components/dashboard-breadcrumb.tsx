'use client';

import { Fragment } from 'react';
import { useTranslations, type Messages } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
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

// Parts of the address and the keys of their names in the translations
const SEGMENT_KEYS: Readonly<Record<string, keyof Messages['Navigation']>> = {
  applications: 'applications',
  inbox: 'inbox',
  'my-offers': 'myOffers',
  'new-offer': 'newOffer',
  'my-companies': 'myCompanies',
  new: 'new',
  profile: 'profile',
  usage: 'usage',
  settings: 'settings',
  edit: 'edit'
};

export function DashboardBreadcrumb() {
  const t = useTranslations('Navigation');
  const segments = usePathname().split('/').slice(2); // without the "/dashboard" part

  function getLabel(segment: string) {
    if (ID_PATTERN.test(segment))
      return segments[0] === 'my-companies' ? t('company') : t('offer');
    return segment in SEGMENT_KEYS ? t(SEGMENT_KEYS[segment] as 'offer') : segment;
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">{t('home')}</BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>

        <BreadcrumbItem>
          <BreadcrumbPage className="text-muted-foreground">{t('dashboard')}</BreadcrumbPage>
        </BreadcrumbItem>

        {segments.map((segment, idx) => (
          <Fragment key={segment}>
            <BreadcrumbSeparator>
              <SlashIcon />
            </BreadcrumbSeparator>

            <BreadcrumbItem>
              {idx === segments.length - 1 ? (
                <BreadcrumbPage>{getLabel(segment)}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link href={`/dashboard/${segments.slice(0, idx + 1).join('/')}`}>
                    {getLabel(segment)}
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
