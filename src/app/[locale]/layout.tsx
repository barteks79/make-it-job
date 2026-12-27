import { type PropsWithChildren } from 'react';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';

import { ThemeProvider } from '@/store/theme-provider';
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
  return { title: 'Make IT Job', description: t('description') };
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
