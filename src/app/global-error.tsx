'use client';

import { useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';

import { GeistSans } from 'geist/font/sans';

import { Button } from '@/components/ui/button';
import { PixelCode } from '@/components/custom/pixel-code';

import { funnelDisplay } from '@/config/fonts';
import { GLOBAL_ERROR_TEXTS } from '@/config/global-error';
import { addLocale, splitLocale } from '@/i18n/locale-path';

import './globals.css';

// Replaces the whole document when the root layout fails, so nothing from it works here:
// translations, the theme or the navigation
export default function GlobalErrorPage({ retry }: { retry: () => void }) {
  const { locale } = splitLocale(usePathname() ?? '/');
  const theme = useSyncExternalStore(subscribe, getSavedTheme, () => 'dark');
  const texts = GLOBAL_ERROR_TEXTS[locale];

  return (
    <html
      lang={locale}
      className={`${theme} ${GeistSans.variable} ${funnelDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className={`antialiased ${GeistSans.className}`}>
        <title>Make IT Job</title>
        <main className="flex flex-col justify-center items-center gap-6 min-h-svh px-4 py-20 text-center">
          <PixelCode digits={[5, 0, 0]} />
          <h1 className="font-display text-3xl font-medium tracking-[-0.03em] text-balance md:text-4xl">
            {texts.title}
          </h1>
          <p className="max-w-sm text-muted-foreground text-pretty">{texts.text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" onClick={() => retry()}>
              {texts.retry}
            </Button>
            <Button asChild size="lg" variant="outline">
              {/* Loads the app from the start, unlike <Link> */}
              <a href={addLocale('/', locale)}>{texts.home}</a>
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}

const subscribe = () => () => {};

// The choice saved by next-themes, dark is the default
function getSavedTheme() {
  const theme = localStorage.getItem('theme');
  if (theme !== 'system') return theme === 'light' ? 'light' : 'dark';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}
