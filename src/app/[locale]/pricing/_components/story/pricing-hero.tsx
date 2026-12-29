import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { PricingBackdrop } from '../pricing-backdrop';
import { SignUpFallback } from '../sign-up-fallback';
import { HeroAction, HeroSignUpButton } from './hero-action';
import { OfferCarousel } from './offer-carousel';

export function PricingHero() {
  const t = useTranslations('Pricing');

  return (
    <section className="scene relative isolate flex flex-col items-center gap-8 -mt-14 px-4 pt-50 pb-6 md:pt-58 overflow-x-clip">
      <PricingBackdrop />

      <header className="flex flex-col items-center gap-5 max-w-3xl text-center">
        <h1 className="arrive font-display text-5xl md:text-7xl font-medium tracking-[-0.045em] text-balance">
          {t('hero.title')}
        </h1>
        <p className="arrive [--delay:120ms] max-w-lg text-lg text-muted-foreground text-pretty">
          {t('hero.text')}
        </p>

        <div className="arrive [--delay:240ms] flex flex-wrap justify-center gap-3 pt-2">
          <Suspense
            fallback={
              <SignUpFallback skeleton={<Skeleton className="w-42 h-10 rounded-full" />}>
                <HeroSignUpButton />
              </SignUpFallback>
            }
          >
            <HeroAction />
          </Suspense>
          <Button asChild variant="outline" size="lg">
            <a href="#plans">{t('hero.comparePlans')}</a>
          </Button>
        </div>
      </header>

      <OfferCarousel />
      <p className="arrive [--delay:360ms] -mt-8 text-sm text-muted-foreground">{t('exampleOffers')}</p>
    </section>
  );
}
