import { auth } from '@/lib/auth';

import { headers } from 'next/headers';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';

export async function HeroAction() {
  const t = await getTranslations('Pricing');
  await io(); // the session check depends on the current time
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <Button asChild size="lg">
      {session ? (
        <Link href="/offers">{t('browseOffers')}</Link>
      ) : (
        <Link href="/sign-up">{t('createAccount')}</Link>
      )}
    </Button>
  );
}
