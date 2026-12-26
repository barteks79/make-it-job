'use client';

import { useState } from 'react';
import { authClient } from '@/lib/auth/client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { SOCIAL_PROVIDERS, type SocialProvider } from '@/config/auth';

const SETTINGS_URL = '/dashboard/settings';

export function ConnectButton({ provider }: { provider: SocialProvider }) {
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
    if (error) toast.error(`Could not connect ${SOCIAL_PROVIDERS[provider]}. Please try again.`);
  }

  return (
    <Button
      variant="outline"
      size="sm"
      aria-label={`Connect ${SOCIAL_PROVIDERS[provider]}`}
      disabled={isLoading}
      onClick={handleConnect}
    >
      {isLoading ? <Spinner /> : undefined}
      Connect
    </Button>
  );
}
