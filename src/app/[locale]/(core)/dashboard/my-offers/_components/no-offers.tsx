import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ClipboardListIcon, PlusIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { InboxNotice } from '../../inbox/_components/inbox-notice';

export function NoOffers() {
  const t = useTranslations('MyOffers');

  return (
    <InboxNotice
      icon={ClipboardListIcon}
      title={t('empty.title')}
      description={t('empty.text')}
    >
      <Button asChild>
        <Link href="/dashboard/new-offer">
          <PlusIcon />
          {t('newOffer')}
        </Link>
      </Button>
    </InboxNotice>
  );
}
