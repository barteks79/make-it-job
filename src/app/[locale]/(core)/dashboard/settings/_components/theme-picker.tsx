'use client';

import { useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

const THEMES = ['light', 'dark', 'system'] as const;

const subscribe = () => () => {};

export function ThemePicker() {
  const t = useTranslations('Settings');
  const { theme, setTheme } = useTheme();

  // The saved theme is only known in the browser, so nothing is selected on the server
  const isMounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  return (
    <fieldset className="grid grid-cols-3 gap-3 @md:gap-4 max-w-xl">
      <legend className="sr-only">{t('theme.label')}</legend>

      {THEMES.map(name => (
        <label key={name} className="group flex flex-col gap-2 min-w-0 cursor-pointer">
          <input
            type="radio"
            name="theme"
            value={name}
            checked={isMounted && theme === name}
            onChange={() => setTheme(name)}
            className="sr-only"
          />

          <span
            aria-hidden
            className="relative block h-20 @md:h-24 rounded-lg shadow-raised overflow-hidden transition-shadow group-has-checked:ring-2 group-has-checked:ring-primary group-has-checked:ring-offset-2 group-has-checked:ring-offset-card group-has-focus-visible:outline-2 group-has-focus-visible:outline-offset-4 group-has-focus-visible:outline-ring"
          >
            <ThemePreview className={name === 'dark' ? 'dark' : 'light'} />
            {name === 'system' ? (
              <ThemePreview className="dark [clip-path:inset(0_0_0_50%)]" />
            ) : undefined}
          </span>

          <span className="text-sm text-center text-muted-foreground group-hover:text-foreground group-has-checked:font-medium group-has-checked:text-foreground">
            {t(`theme.options.${name}`)}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

// A small drawing of the app. The class sets which theme its colors come from
function ThemePreview({ className }: { className: string }) {
  return (
    <span className={cn('absolute inset-0 flex bg-background', className)}>
      <span className="flex flex-col gap-1.5 w-1/4 p-2 bg-sidebar border-r">
        <span className="h-1.5 rounded-full bg-muted-foreground/50" />
        <span className="h-1.5 rounded-full bg-muted-foreground/25" />
        <span className="h-1.5 rounded-full bg-muted-foreground/25" />
      </span>

      <span className="flex flex-col flex-1 gap-1.5 p-2">
        <span className="w-1/2 h-1.5 rounded-full bg-foreground/70" />
        <span className="flex flex-1 items-end justify-end p-1.5 rounded-md bg-card shadow-raised">
          <span className="w-1/3 h-2 rounded-full bg-primary" />
        </span>
      </span>
    </span>
  );
}
