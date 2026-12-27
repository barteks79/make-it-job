'use client';

import { useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';

import { useRouter } from '@/i18n/navigation';
import { routing, type AppLocale } from '@/i18n/routing';
import { splitLocale } from '@/i18n/locale-path';
import { cn } from '@/lib/utils';

// Every language is written in itself, so that its speakers can find it
const LANGUAGE_NAMES: Readonly<Record<AppLocale, string>> = { en: 'English', pl: 'Polski' };

type LanguageSwitchProps = { variant?: 'short' | 'full'; className?: string };

export function LanguageSwitch({ variant = 'short', className }: LanguageSwitchProps) {
  const t = useTranslations('Navigation');
  const currentLocale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleChange(locale: AppLocale) {
    if (locale === currentLocale) return;

    // Read here and not with the hooks, which would keep pages from being prerendered
    const { pathname, search, hash } = window.location;
    const { path } = splitLocale(pathname);
    startTransition(() => router.replace(`${path}${search}${hash}`, { locale }));
  }

  return (
    <div
      role="group"
      aria-label={t('language')}
      className={cn(
        'flex gap-0.5 w-fit p-0.5 rounded-full bg-raised shadow-raised',
        variant === 'short' ? 'h-7.5' : 'h-9',
        className
      )}
    >
      {routing.locales.map(locale => (
        <button
          key={locale}
          type="button"
          lang={locale}
          aria-label={LANGUAGE_NAMES[locale]}
          aria-pressed={locale === currentLocale}
          disabled={isPending}
          onClick={() => handleChange(locale)}
          className={cn(
            'rounded-full font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 cursor-pointer disabled:cursor-default',
            variant === 'short' ? 'w-8 text-xs uppercase' : 'px-4 text-sm',
            { 'text-foreground bg-sidebar-accent': locale === currentLocale }
          )}
        >
          {variant === 'short' ? locale : LANGUAGE_NAMES[locale]}
        </button>
      ))}
    </div>
  );
}
