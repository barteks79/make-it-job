import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { AccountButton } from './account-button';
import { SignalRibbon } from '@/components/custom/signal-ribbon';

export function ClosingSection() {
  const t = useTranslations('Landing');

  return (
    <section className="relative isolate px-4 pt-60 pb-28 text-center md:pt-88 md:pb-40">
      <Reveal className="absolute inset-x-0 top-0 -z-10 h-64 md:h-96">
        <SignalRibbon
          shape="closing"
          className="reveal-[unroll] absolute inset-0 [--clip:inset(0_100%_0_0)] [--duration:2s]"
        />
      </Reveal>

      <Reveal className="flex flex-col items-center gap-8">
        <h2 className="reveal max-w-4xl font-display text-5xl font-medium tracking-[-0.04em] text-balance md:text-7xl">
          {t('closing.title')}
        </h2>
        <p className="reveal max-w-md text-lg text-muted-foreground text-pretty [--delay:120ms]">
          {t('closing.text')}
        </p>
        <div className="reveal flex flex-wrap justify-center gap-3 [--delay:240ms]">
          <AccountButton />
          <Button asChild size="lg" variant="outline">
            <Link href="/offers">{t('browseOffers')}</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
