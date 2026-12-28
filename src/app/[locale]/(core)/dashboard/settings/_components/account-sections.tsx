import { auth } from '@/lib/auth';
import { canSendEmails } from '@/lib/email';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FormSection } from '../../_components/form-section';
import { ChangeEmailDialog } from './change-email-dialog';
import { ChangePasswordDialog } from './change-password-dialog';
import { ConnectButton } from './connect-button';
import { RemoveMethodDialog } from './remove-method-dialog';
import { SetupPasswordDialog } from './setup-password-dialog';
import { SignInMethod } from './sign-in-method';
import { VerifyEmailButton } from './verify-email-button';
import { GithubLogo, GoogleIcon } from '@/app/[locale]/(auth)/sign-in/_components/auth-icons';
import { AlertCircleIcon, KeyRoundIcon } from 'lucide-react';

import { LINK_ERRORS, SOCIAL_PROVIDERS, type SocialProvider } from '@/config/auth';

const PROVIDER_ICONS = { github: GithubLogo, google: GoogleIcon } as const;

type AccountSectionsProps = { searchParams: Promise<{ error?: string | string[] }> };

export async function AccountSections({ searchParams }: AccountSectionsProps) {
  const t = await getTranslations('Settings');
  await io(); // the session check depends on the current time
  const requestHeaders = await headers();

  // The link that confirms the email may be opened in another browser, so not from the cookie
  const data = await auth.api.getSession({
    headers: requestHeaders,
    query: { disableCookieCache: true }
  });
  if (!data) unauthorized();

  const accounts = await auth.api.listUserAccounts({ headers: requestHeaders });
  const { error } = await searchParams;

  const { email, emailVerified } = data.user;
  const passwordAccount = accounts.find(account => account.providerId === 'credential');
  const isOnlyMethod = accounts.length === 1; // Better Auth refuses to remove the last one

  return (
    <>
      <FormSection title={t('email.title')} description={t('email.description')}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="min-w-0 text-sm font-medium break-all">{email}</p>
          <EmailStatus isVerified={emailVerified} />

          {canSendEmails ? (
            <>
              {emailVerified ? undefined : <VerifyEmailButton key={email} email={email} />}
              <ChangeEmailDialog email={email} isVerified={emailVerified}>
                <Button variant="outline" size="sm">
                  {t('changeEmail.open')}
                </Button>
              </ChangeEmailDialog>
            </>
          ) : undefined}
        </div>
      </FormSection>

      <FormSection title={t('methods.title')} description={t('methods.description')}>
        {error ? <LinkError code={String(error)} /> : undefined}

        <ul className="flex flex-col rounded-lg shadow-raised divide-y divide-border">
          <SignInMethod
            icon={<KeyRoundIcon />}
            name={t('setPassword.password')}
            isActive={!!passwordAccount}
            description={passwordAccount ? t('password.active') : t('password.inactive')}
          >
            {passwordAccount ? (
              <>
                {isOnlyMethod ? undefined : (
                  <RemoveMethodDialog accountId={passwordAccount.id} method="password" />
                )}
                <ChangePasswordDialog>
                  <Button variant="outline" size="sm">
                    {t('password.change')}
                  </Button>
                </ChangePasswordDialog>
              </>
            ) : (
              <SetupPasswordDialog email={email}>
                <Button variant="outline" size="sm">
                  {t('password.set')}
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
                    ? t('methods.active', { provider: name })
                    : t('methods.inactive', { provider: name })
                }
              >
                {!account ? (
                  <ConnectButton provider={provider} />
                ) : !isOnlyMethod ? (
                  <RemoveMethodDialog accountId={account.id} method={provider} />
                ) : (
                  <p className="text-xs text-muted-foreground">{t('methods.only')}</p>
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
  const t = useTranslations('Settings');

  return isVerified ? (
    <Badge
      variant="outline"
      className="border-emerald-600/20 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-200"
    >
      {t('email.verified')}
    </Badge>
  ) : (
    <Badge variant="outline" className="text-muted-foreground">
      {t('email.notVerified')}
    </Badge>
  );
}

function LinkError({ code }: { code: string }) {
  const t = useTranslations('Settings');

  return (
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>{t('methods.notConnected')}</AlertTitle>
      <AlertDescription>
        {t(`linkErrors.${LINK_ERRORS.find(value => value === code) ?? 'default'}`)}
      </AlertDescription>
    </Alert>
  );
}
