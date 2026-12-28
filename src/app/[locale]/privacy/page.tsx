import { useFormatter, useTranslations } from 'next-intl';

import { GeistMono } from 'geist/font/mono';

import { FloatingNavigation } from '@/components/custom/floating-navigation';
import { SiteFooter } from '@/components/custom/site-footer';
import { Spotlight } from '@/components/custom/spotlight';
import { AccessSection } from './_components/access-section';
import { ControllerSection } from './_components/controller-section';
import { CookiesSection } from './_components/cookies-section';
import { DataSection } from './_components/data-section';
import { RetentionSection } from './_components/retention-section';
import { RightsSection } from './_components/rights-section';

import { PRIVACY_SECTIONS, PRIVACY_UPDATED_ON } from '@/config/privacy';
import { createPageMetadata } from '@/lib/page-metadata';

export const generateMetadata = createPageMetadata({
  title: 'Privacy.title',
  description: 'Privacy.text'
});

export default function PrivacyPage() {
  const t = useTranslations('Privacy');
  const format = useFormatter();

  return (
    // The body does not scroll, so this element does
    <div
      className={`flex-1 overflow-x-clip overflow-y-auto motion-safe:scroll-smooth ${GeistMono.variable}`}
    >
      <FloatingNavigation />

      <main className="flex flex-col gap-12 max-w-6xl mx-auto px-4 pt-16 pb-20 md:gap-16 md:px-10 md:pt-24 md:pb-28">
        <header className="flex flex-col gap-5">
          <h1 className="max-w-3xl font-display text-4xl font-medium tracking-[-0.035em] text-balance md:text-6xl">
            {t('title')}
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground text-pretty">{t('text')}</p>
          <p className="text-sm text-muted-foreground">
            {t('updated', {
              date: format.dateTime(new Date(PRIVACY_UPDATED_ON), {
                dateStyle: 'long',
                timeZone: 'UTC'
              })
            })}
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label={t('contents')} className="lg:sticky lg:top-24 lg:self-start">
            <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm lg:flex-col">
              {PRIVACY_SECTIONS.map(id => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="rounded-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    {t(`sections.${id}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-14 min-w-0 md:gap-20">
            <aside className="relative isolate overflow-clip p-5 rounded-xl bg-card shadow-raised text-pretty md:p-6">
              <Spotlight />
              {t('demo')}
            </aside>

            <ControllerSection />
            <DataSection />
            <AccessSection />
            <RetentionSection />
            <CookiesSection />
            <RightsSection />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
