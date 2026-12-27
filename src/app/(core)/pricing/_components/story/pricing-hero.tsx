import { Suspense } from 'react';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { PricingBackdrop } from '../pricing-backdrop';
import { HeroAction } from './hero-action';
import { OfferCarousel } from './offer-carousel';

export function PricingHero() {
  return (
    <section className="scene relative isolate flex flex-col items-center gap-8 min-h-[calc(100svh-3.5rem)] px-4 pt-36 pb-16 md:pt-44 overflow-x-clip">
      <PricingBackdrop />

      <header className="flex flex-col items-center gap-5 max-w-3xl text-center">
        <h1 className="arrive text-5xl md:text-7xl font-bold tracking-tighter text-balance">
          Your next IT job starts for free
        </h1>
        <p className="arrive [--delay:120ms] max-w-lg text-lg text-muted-foreground text-pretty">
          Browse IT offers, apply without limits and follow every answer in one place.
        </p>

        <div className="arrive [--delay:240ms] flex flex-wrap justify-center gap-3 pt-2">
          <Suspense fallback={<Skeleton className="w-42 h-10 rounded-full" />}>
            <HeroAction />
          </Suspense>
          <Button asChild variant="outline" size="lg">
            <a href="#plans">Compare plans</a>
          </Button>
        </div>
      </header>

      <OfferCarousel />
    </section>
  );
}
