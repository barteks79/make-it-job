'use client';

import { useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

export function AccountButton() {
  const t = useTranslations('Navigation');
  const { data: auth } = authClient.useSession();

  return (
    <Button asChild size="lg">
      {auth ? (
        <Link href="/dashboard/profile">{t('completeProfile')}</Link>
      ) : (
        <Link href="/sign-up">{t('createAccount')}</Link>
      )}
    </Button>
  );
}
