'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { SOCIAL_PROVIDERS, type SocialProvider } from '@/config/auth';

const SETTINGS_URL = '/dashboard/settings';

export function ConnectButton({ provider }: { provider: SocialProvider }) {
  const t = useTranslations('Settings');
  const [isLoading, setIsLoading] = useState(false);

  async function handleConnect() {
    setIsLoading(true);

    // On success the browser goes to the provider, which sends the user back here
    const { error } = await authClient.linkSocial({
      provider,
      callbackURL: SETTINGS_URL,
      errorCallbackURL: SETTINGS_URL
    });

    setIsLoading(false);
    if (error) toast.error(t('methods.connectError', { provider: SOCIAL_PROVIDERS[provider] }));
  }

  return (
    <Button
      variant="outline"
      size="sm"
      aria-label={t('methods.connectTo', { provider: SOCIAL_PROVIDERS[provider] })}
      disabled={isLoading}
      onClick={handleConnect}
    >
      {isLoading ? <Spinner /> : undefined} {t('methods.connect')}
    </Button>
  );
}
