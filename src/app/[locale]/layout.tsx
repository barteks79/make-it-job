import { type PropsWithChildren } from 'react';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';

import { ThemeProvider } from '@/store/theme-provider';
import { env } from '@/env';
import { APP_NAME, OPEN_GRAPH_LOCALES } from '@/config/metadata';
import { routing } from '@/i18n/routing';

import { GeistSans } from 'geist/font/sans';
import { Flavors } from 'next/font/google';

import '../globals.css';

const flavors = Flavors({
  weight: '400',
  variable: '--font-flavors',
  subsets: ['latin']
});

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Metadata');

  return {
    // The address of the app, sites that show a preview of a link need the full one
    metadataBase: new URL(env.BETTER_AUTH_URL),
    // Pages set only their own part, see src/lib/page-metadata.ts
    title: { default: t('title'), template: `%s | ${APP_NAME}` },
    description: t('description'),
    // The title and description of the page are added here by Next.js, the picture comes
    // from opengraph-image.tsx
    openGraph: { type: 'website', siteName: APP_NAME, locale: OPEN_GRAPH_LOCALES[await getLocale()] },
    twitter: { card: 'summary_large_image' }
  };
}

export default async function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang={await getLocale()}
      className={`${GeistSans.variable} ${flavors.variable}`}
      suppressHydrationWarning
    >
      <body className={`flex flex-col h-svh antialiased overflow-hidden ${GeistSans.className}`}>
        <NextIntlClientProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
