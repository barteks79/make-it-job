import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Building2Icon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { InboxNotice } from '../../inbox/_components/inbox-notice';

export function CompanyNotFound() {
  const t = useTranslations('MyCompanies');

  return (
    <InboxNotice icon={Building2Icon} title={t('missing.title')} description={t('missing.text')}>
      <Button asChild variant="outline">
        <Link href="/dashboard/my-companies">{t('missing.back')}</Link>
      </Button>
    </InboxNotice>
  );
}
