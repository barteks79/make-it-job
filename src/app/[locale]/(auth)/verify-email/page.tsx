import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { createPageMetadata } from '@/lib/page-metadata';
import { AuthPanelSkeleton } from '../_components/auth-panel-skeleton';
import { AuthScreen } from '../_components/auth-screen';
import { OffersShowcase } from '../_components/offers-showcase';
import { SessionRefresh } from './_components/session-refresh';

const SETTINGS_URL = '/dashboard/settings';

// Where the button of each result goes. The results come from AUTH_LINK_PAGES
const RESULT_ACTIONS = {
  verified: '/offers',
  approved: SETTINGS_URL,
  changed: SETTINGS_URL,
  failed: SETTINGS_URL
} as const;

type Result = keyof typeof RESULT_ACTIONS;

type VerifyEmailPageProps = {
  searchParams: Promise<{ result?: string | string[]; error?: string | string[] }>;
};

export const generateMetadata = createPageMetadata({
  title: 'Metadata.verifyEmail.title',
  description: 'Metadata.verifyEmail.description'
});

// Only shows the result. Better Auth has already checked the link from the email and saved the
// change before coming here
export default function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  return (
    <>
      <Suspense fallback={<AuthPanelSkeleton />}>
        <VerificationResult searchParams={searchParams} />
      </Suspense>
      <OffersShowcase />
    </>
  );
}

async function VerificationResult({ searchParams }: VerifyEmailPageProps) {
  const t = await getTranslations('Auth');
  const { result: param, error } = await searchParams;
  const result = error ? 'failed' : getResult(param);

  return (
    <AuthScreen
      title={t(`verifyEmail.${result}.title`)}
      description={t(`verifyEmail.${result}.text`)}
    >
      <Button asChild size="lg">
        <Link href={RESULT_ACTIONS[result]}>{t(`verifyEmail.${result}.action`)}</Link>
      </Button>
      <SessionRefresh />
    </AuthScreen>
  );
}

function getResult(param: string | string[] | undefined): Result {
  return typeof param === 'string' && Object.hasOwn(RESULT_ACTIONS, param)
    ? (param as Result)
    : 'failed';
}
