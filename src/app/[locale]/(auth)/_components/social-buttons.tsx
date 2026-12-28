'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { COMPLETE_PROFILE_URL, SOCIAL_PROVIDERS, type SocialProvider } from '@/config/auth';
import { addLocale } from '@/i18n/locale-path';
import { GithubLogo, GoogleIcon } from '../sign-in/_components/auth-icons';

// Used on both pages, because the first sign-in with a provider also creates the account
export function SocialButtons() {
  const t = useTranslations('Auth');
  const locale = useLocale();
  const [pendingProvider, setPendingProvider] = useState<SocialProvider>();
  const [hasError, setHasError] = useState(false);

  async function handleContinue(provider: SocialProvider) {
    setHasError(false);
    setPendingProvider(provider);

    // On success the browser goes to the provider. The buttons are enabled again either way,
    // because the browser can bring this page back as it was
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: addLocale('/dashboard/profile', locale),
      newUserCallbackURL: addLocale(COMPLETE_PROFILE_URL, locale)
    });

    setPendingProvider(undefined);
    if (error) setHasError(true);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-3">
        <SocialButton
          provider="google"
          icon={<GoogleIcon />}
          pendingProvider={pendingProvider}
          onContinue={handleContinue}
        />
        <SocialButton
          provider="github"
          icon={<GithubLogo />}
          pendingProvider={pendingProvider}
          onContinue={handleContinue}
        />
      </div>

      {hasError ? (
        <p role="alert" className="text-sm text-destructive">
          {t('providerError')}
        </p>
      ) : undefined}
    </div>
  );
}

type SocialButtonProps = {
  provider: SocialProvider;
  icon: React.ReactNode;
  pendingProvider: SocialProvider | undefined;
  onContinue: (provider: SocialProvider) => void;
};

function SocialButton({ provider, icon, pendingProvider, onContinue }: SocialButtonProps) {
  const t = useTranslations('Auth');

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      aria-label={t('continueWith', { provider: SOCIAL_PROVIDERS[provider] })}
      disabled={pendingProvider !== undefined}
      onClick={() => onContinue(provider)}
    >
      {pendingProvider === provider ? <Spinner /> : icon}
      {SOCIAL_PROVIDERS[provider]}
    </Button>
  );
}
