'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { authClient } from '@/lib/auth/client';

import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { LogOutIcon } from 'lucide-react';

export default function DropdownLogout() {
  const t = useTranslations('Navigation');
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.refresh();
        }
      }
    });
  };

  return (
    <DropdownMenuItem onClick={handleLogout}>
      <LogOutIcon />
      {t('signOut')}
    </DropdownMenuItem>
  );
}
