import { auth } from '@/lib/auth';

import { headers } from 'next/headers';
import { io } from 'next/cache';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';

export async function HeroAction() {
  const t = await getTranslations('Pricing');
  await io(); // the session check depends on the current time
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) return <HeroSignUpButton />;

  return (
    <Button asChild size="lg">
      <Link href="/offers">{t('browseOffers')}</Link>
    </Button>
  );
}

export function HeroSignUpButton() {
  const t = useTranslations('Pricing');

  return (
    <Button asChild size="lg">
      <Link href="/sign-up">{t('createAccount')}</Link>
    </Button>
  );
}
