import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Building2Icon, PlusIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { InboxNotice } from '../../inbox/_components/inbox-notice';

export function NoCompanies() {
  const t = useTranslations('MyCompanies');

  return (
    <InboxNotice icon={Building2Icon} title={t('empty.title')} description={t('empty.text')}>
      <Button asChild>
        <Link href="/dashboard/my-companies/new">
          <PlusIcon />
          {t('add')}
        </Link>
      </Button>
    </InboxNotice>
  );
}
