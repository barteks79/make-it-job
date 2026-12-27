import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { InboxIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { InboxNotice } from './inbox-notice';

export function NoMessages() {
  const t = useTranslations('Inbox');

  return (
    <InboxNotice
      icon={InboxIcon}
      title={t('empty.title')}
      description={t('empty.text')}
    >
      <Button asChild>
        <Link href="/dashboard/applications">{t('empty.applications')}</Link>
      </Button>
    </InboxNotice>
  );
}
