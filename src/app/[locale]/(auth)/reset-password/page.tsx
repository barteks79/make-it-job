import { Suspense } from 'react';

import { AuthPanelSkeleton } from '../_components/auth-panel-skeleton';
import { OffersShowcase } from '../_components/offers-showcase';
import { ResetPassword } from './_components/reset-password';
import { createPageMetadata } from '@/lib/page-metadata';

type ResetPasswordPageProps = {
  searchParams: Promise<{ token?: string | string[] }>;
};

export const generateMetadata = createPageMetadata({
  title: 'Auth.resetPassword.title',
  description: 'Auth.resetPassword.text'
});

// Opened by the link from an email. Better Auth has checked the token before coming here, and
// checks it again when the password is saved
export default function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  return (
    <>
      <Suspense fallback={<AuthPanelSkeleton />}>
        <ResetPasswordWithToken searchParams={searchParams} />
      </Suspense>
      <OffersShowcase />
    </>
  );
}

async function ResetPasswordWithToken({ searchParams }: ResetPasswordPageProps) {
  const { token } = await searchParams;
  return <ResetPassword token={typeof token === 'string' ? token : null} />;
}
