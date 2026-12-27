'use client';

import { useTranslations } from 'next-intl';
import { useSignInOptions } from '@/store/sign-in-options';

import { Link } from '@/i18n/navigation';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export function AuthOptions() {
  const t = useTranslations('Auth');
  const { rememberMe, setRememberMe } = useSignInOptions();

  return (
    <div className="flex justify-between items-center text-sm">
      <Label htmlFor="remember" className="font-normal">
        <Checkbox
          id="remember"
          checked={rememberMe}
          onCheckedChange={checked => setRememberMe(checked === true)}
        />
        {t('rememberMe')}
      </Label>

      <Link href="/forgot-password" className="text-muted-foreground hover:text-foreground">
        {t('forgotPassword')}
      </Link>
    </div>
  );
}
