import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ClipboardListIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { InboxNotice } from '../../inbox/_components/inbox-notice';

export function OfferNotFound() {
  const t = useTranslations('MyOffers');

  return (
    <InboxNotice
      icon={ClipboardListIcon}
      title={t('missing.title')}
      description={t('missing.text')}
    >
      <Button asChild variant="outline">
        <Link href="/dashboard/my-offers">{t('missing.back')}</Link>
      </Button>
    </InboxNotice>
  );
}
