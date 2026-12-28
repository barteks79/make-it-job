import { useTranslations } from 'next-intl';

import SignInOptionsProvider from '@/store/sign-in-options';
import { createPageMetadata } from '@/lib/page-metadata';
import { AuthScreen } from '../_components/auth-screen';
import { ContinueWithSeparator } from '../_components/continue-with-separator';
import { OffersShowcase } from '../_components/offers-showcase';
import { SocialButtons } from '../_components/social-buttons';
import { SignInForm } from './_components/sign-in-form';

export const generateMetadata = createPageMetadata({
  title: 'Metadata.signIn.title',
  description: 'Auth.signIn.text'
});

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

      <OffersShowcase />
    </>
  );
}
