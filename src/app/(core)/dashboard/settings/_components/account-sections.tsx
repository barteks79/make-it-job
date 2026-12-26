import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FormSection } from '../../_components/form-section';
import { ChangePasswordDialog } from './change-password-dialog';
import { ConnectButton } from './connect-button';
import { RemoveMethodDialog } from './remove-method-dialog';
import { SetupPasswordDialog } from './setup-password-dialog';
import { SignInMethod } from './sign-in-method';
import { GithubLogo, GoogleIcon } from '@/app/(auth)/sign-in/_components/auth-icons';
import { AlertCircleIcon, KeyRoundIcon } from 'lucide-react';

import {
  DEFAULT_LINK_ERROR,
  LINK_ERRORS,
  SOCIAL_PROVIDERS,
  type SocialProvider
} from '@/config/auth';

const PROVIDER_ICONS = { github: GithubLogo, google: GoogleIcon } as const;

type AccountSectionsProps = { searchParams: Promise<{ error?: string | string[] }> };

export async function AccountSections({ searchParams }: AccountSectionsProps) {
  await io(); // the session check depends on the current time
  const requestHeaders = await headers();

  const data = await auth.api.getSession({ headers: requestHeaders });
  if (!data) unauthorized();

  const accounts = await auth.api.listUserAccounts({ headers: requestHeaders });
  const { error } = await searchParams;

  const { email, emailVerified } = data.user;
  const passwordAccount = accounts.find(account => account.providerId === 'credential');
  const isOnlyMethod = accounts.length === 1; // Better Auth refuses to remove the last one

  return (
    <>
      <FormSection title="Email" description="The address of your account.">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="min-w-0 text-sm font-medium break-all">{email}</p>
          <EmailStatus isVerified={emailVerified} />
        </div>
      </FormSection>

      <FormSection
        title="Sign-in methods"
        description="Keep at least one, so you can always get back in."
      >
        {error ? <LinkError code={String(error)} /> : undefined}

        <ul className="flex flex-col rounded-lg shadow-raised divide-y divide-border">
          <SignInMethod
            icon={<KeyRoundIcon />}
            name="Password"
            isActive={!!passwordAccount}
            description={
              passwordAccount
                ? 'Sign in with your email and password.'
                : 'Add a password to also sign in with your email.'
            }
          >
            {passwordAccount ? (
              <>
                {isOnlyMethod ? undefined : (
                  <RemoveMethodDialog accountId={passwordAccount.id} method="password" />
                )}
                <ChangePasswordDialog>
                  <Button variant="outline" size="sm">
                    Change
                  </Button>
                </ChangePasswordDialog>
              </>
            ) : (
              <SetupPasswordDialog email={email}>
                <Button variant="outline" size="sm">
                  Set password
                </Button>
              </SetupPasswordDialog>
            )}
          </SignInMethod>

          {(Object.keys(SOCIAL_PROVIDERS) as SocialProvider[]).map(provider => {
            const Icon = PROVIDER_ICONS[provider];
            const name = SOCIAL_PROVIDERS[provider];
            const account = accounts.find(({ providerId }) => providerId === provider);

            return (
              <SignInMethod
                key={provider}
                icon={<Icon />}
                name={name}
                isActive={!!account}
                description={
                  account
                    ? `Sign in with your ${name} account.`
                    : `Connect a ${name} account that uses the same email.`
                }
              >
                {!account ? (
                  <ConnectButton provider={provider} />
                ) : !isOnlyMethod ? (
                  <RemoveMethodDialog accountId={account.id} method={provider} />
                ) : (
                  <p className="text-xs text-muted-foreground">Your only method</p>
                )}
              </SignInMethod>
            );
          })}
        </ul>
      </FormSection>
    </>
  );
}

function EmailStatus({ isVerified }: { isVerified: boolean }) {
  return isVerified ? (
    <Badge
      variant="outline"
      className="border-emerald-600/20 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-200"
    >
      Verified
    </Badge>
  ) : (
    <Badge variant="outline" className="text-muted-foreground">
      Not verified
    </Badge>
  );
}

function LinkError({ code }: { code: string }) {
  return (
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>The account was not connected</AlertTitle>
      <AlertDescription>
        {Object.hasOwn(LINK_ERRORS, code) ? LINK_ERRORS[code] : DEFAULT_LINK_ERROR}
      </AlertDescription>
    </Alert>
  );
}
