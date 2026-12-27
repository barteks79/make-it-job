import { Suspense } from 'react';

import SignInOptionsProvider from '@/store/sign-in-options';
import { AuthScreen } from '../_components/auth-screen';
import { AuthShowcase } from '../_components/auth-showcase';
import { ContinueWithSeparator } from '../_components/continue-with-separator';
import { SocialButtons } from '../_components/social-buttons';
import { LatestOffers } from './_components/latest-offers';
import { SignInForm } from './_components/sign-in-form';

export default function SignInPage() {
  return (
    <>
      <AuthScreen
        title="Welcome back"
        description="Sign in to continue to your account."
        switchPage={{ question: "Don't have an account?", label: 'Sign up', href: '/sign-up' }}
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
        title="The newest offers on the board"
        description="Sign in to apply for them, or save the good ones for later."
      >
        <Suspense>
          <LatestOffers />
        </Suspense>
      </AuthShowcase>
    </>
  );
}
