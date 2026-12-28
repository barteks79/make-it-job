'use client';

import { useThemeChange } from '@/hooks/use-theme-change';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { MoonIcon, SunIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

// The server doesn't know the theme, so both icons are on the page and the styles choose one.
// This way the right one shows from the start
export function ThemeSwitch({ className }: { className?: string }) {
  const t = useTranslations('Navigation');
  const { changeTheme } = useThemeChange();

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={t('changeTheme')}
      onClick={event => changeTheme(event.currentTarget)}
      className={cn('text-muted-foreground cursor-pointer', className)}
    >
      <SunIcon className="theme-icon dark:hidden" />
      <MoonIcon className="theme-icon hidden dark:block" />
    </Button>
  );
}
