'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';

export function PasswordInput(props: Omit<React.ComponentProps<typeof Input>, 'type'>) {
  const t = useTranslations('Auth');
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <Input {...props} type={isVisible ? 'text' : 'password'} className="h-10 pr-10" />

      <button
        type="button"
        aria-label={isVisible ? t('hidePassword') : t('showPassword')}
        className="absolute inset-y-0 right-0 grid place-items-center w-10 rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
        onClick={() => setIsVisible(!isVisible)}
      >
        {isVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}
