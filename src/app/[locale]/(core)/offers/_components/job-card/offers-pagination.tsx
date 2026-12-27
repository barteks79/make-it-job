'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { PAGE_PARAM } from '@/config/pagination';
import { createFilterQuery } from '@/lib/utils';

export function OffersPagination({ page, pageCount }: { page: number; pageCount: number }) {
  const t = useTranslations('Offers.pagination');

  return (
    <nav
      aria-label={t('label')}
      className="flex justify-between items-center gap-4 px-5 md:px-6 py-4"
    >
      <PageLink page={page - 1} isEnabled={page > 1}>
        <ChevronLeftIcon />
        {t('previous')}
      </PageLink>

      <p className="text-sm text-muted-foreground tabular-nums">
        {t('position', { page, pageCount })}
      </p>

      <PageLink page={page + 1} isEnabled={page < pageCount}>
        {t('next')}
        <ChevronRightIcon />
      </PageLink>
    </nav>
  );
}

type PageLinkProps = React.PropsWithChildren<{ page: number; isEnabled: boolean }>;

// Keeps the filters and the selected offer. The first page has the address without a number
function PageLink({ page, isEnabled, children }: PageLinkProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (!isEnabled)
    return (
      <Button disabled variant="outline" size="sm">
        {children}
      </Button>
    );

  const query = createFilterQuery(
    new URLSearchParams(searchParams),
    PAGE_PARAM,
    page > 1 ? String(page) : undefined
  );

  return (
    <Button asChild variant="outline" size="sm">
      <Link href={query ? `${pathname}?${query}` : pathname}>{children}</Link>
    </Button>
  );
}
