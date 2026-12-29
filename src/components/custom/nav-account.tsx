'use client';

import { use } from 'react';
import { useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import NavProfileDropdown from './nav-profile-dropdown';

import { cn } from '@/lib/utils';

type NavAccountProps = {
  // From `hasSessionCookie()`. Without it the buttons wait for the session
  hasSession?: Promise<boolean>;
};

export function NavAccount({ hasSession }: NavAccountProps) {
  const { data: auth, isPending } = authClient.useSession();

  // Without the cookie there is no session to wait for
  const isWaiting = isPending && (hasSession ? use(hasSession) : true);

  return isWaiting || !auth ? <SignedOutLinks isHidden={isWaiting} /> : <SignedInLinks />;
}

// Hidden until the session is known, so the buttons don't change after loading. React can hold back
// the final version for 300 ms after it arrives in the HTML (it shows such parts in groups), so the
// hidden one shows up as soon as the final one, marked with `data-signed-out`, is in the document
export function SignedOutLinks({ isHidden }: { isHidden: boolean }) {
  const t = useTranslations('Navigation');

  return (
    <div
      data-signed-out={isHidden ? undefined : ''}
      className={cn(
        'flex items-center gap-1',
        isHidden ? 'invisible [body:has([data-signed-out])_&]:visible' : undefined
      )}
    >
      <Button asChild variant="ghost" className="hidden lg:inline-flex">
        <Link href="/sign-in">{t('signIn')}</Link>
      </Button>
      <Button asChild>
        <Link href="/sign-up">{t('createAccount')}</Link>
      </Button>
    </div>
  );
}

function SignedInLinks() {
  const t = useTranslations('Navigation');

  return (
    <div className="flex items-center gap-1">
      <Button asChild variant="ghost" className="hidden lg:inline-flex">
        <Link href="/dashboard/applications">{t('myApplications')}</Link>
      </Button>
      <NavProfileDropdown />
    </div>
  );
}
