import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

import { AuthShowcase } from './auth-showcase';
import { LatestOffers } from './latest-offers';

// Next to signing in and the pages opened from emails
export function OffersShowcase() {
  const t = useTranslations('Auth');

  return (
    <AuthShowcase title={t('signIn.showcaseTitle')} description={t('signIn.showcaseText')}>
      <Suspense>
        <LatestOffers />
      </Suspense>
    </AuthShowcase>
  );
}
