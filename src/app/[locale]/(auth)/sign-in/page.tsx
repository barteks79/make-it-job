import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

import SignInOptionsProvider from '@/store/sign-in-options';
import { AuthScreen } from '../_components/auth-screen';
import { AuthShowcase } from '../_components/auth-showcase';
import { ContinueWithSeparator } from '../_components/continue-with-separator';
import { SocialButtons } from '../_components/social-buttons';
import { LatestOffers } from './_components/latest-offers';
import { SignInForm } from './_components/sign-in-form';

export default function SignInPage() {
  const t = useTranslations('Auth');

  return (
    <>
      <AuthScreen
        title={t('signIn.title')}
        description={t('signIn.text')}
        switchPage={{ question: t('signIn.question'), label: t('signIn.switch'), href: '/sign-up' }}
      >
        <div className="flex flex-col gap-5">
          <SocialButtons />
          <ContinueWithSeparator />

          <SignInOptionsProvider>
            <SignInForm />
          </SignInOptionsProvider>
        </div>
      </AuthScreen>

      <AuthShowcase
        title={t('signIn.showcaseTitle')}
        description={t('signIn.showcaseText')}
      >
        <Suspense>
          <LatestOffers />
        </Suspense>
      </AuthShowcase>
    </>
  );
}
