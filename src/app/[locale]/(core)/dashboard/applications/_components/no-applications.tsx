import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { BriefcaseBusinessIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import type { Application } from '@/db/schema';

export function NoApplications({ status }: { status: Application['status'] | undefined }) {
  const t = useTranslations('Applications');

  return (
    <Empty className="py-20">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BriefcaseBusinessIcon />
        </EmptyMedia>
        <EmptyTitle>
          {status ? t(`emptyWithStatus.${status}`) : t('empty')}
        </EmptyTitle>
        <EmptyDescription>
          {status
            ? t('emptyWithStatusHint')
            : t('emptyHint')}
        </EmptyDescription>
      </EmptyHeader>

      {status ? undefined : (
        <EmptyContent>
          <Button asChild>
            <Link href="/offers">{t('browseOffers')}</Link>
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}
