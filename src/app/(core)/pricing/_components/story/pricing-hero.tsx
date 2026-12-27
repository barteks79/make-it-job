import { Suspense } from 'react';

import { DEMO_OFFERS } from '@/config/pricing-story';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { PricingBackdrop } from '../pricing-backdrop';
import { DemoOfferCard } from './demo-offer-card';
import { HeroAction } from './hero-action';

export function PricingHero() {
  return (
    <section className="scene relative isolate flex flex-col items-center gap-14 min-h-[calc(100svh-3.5rem)] px-4 pt-36 pb-16 md:pt-44 overflow-x-clip">
      <PricingBackdrop />

      <header className="flex flex-col items-center gap-5 max-w-3xl text-center">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-balance">
          Your next IT job starts for free
        </h1>
        <p className="max-w-lg text-lg text-muted-foreground text-pretty">
          Browse IT offers, apply without limits and follow every answer in one place.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Suspense fallback={<Skeleton className="w-42 h-10 rounded-full" />}>
            <HeroAction />
          </Suspense>
          <Button asChild variant="outline" size="lg">
            <a href="#plans">Compare plans</a>
          </Button>
        </div>
      </header>

      {/* A fan of offers that opens when the page is scrolled */}
      <div aria-hidden className="grid place-items-center w-full max-w-xs md:max-w-sm *:[grid-area:1/1]">
        <DemoOfferCard
          hasTags
          offer={DEMO_OFFERS.backend}
          className="w-full -translate-x-[22%] translate-y-5 -rotate-8 scene-[spread] [--phase:exit] [--to:60%] [--spread-x:-108%] md:-translate-x-[60%] lg:-translate-x-[84%]"
        />
        <DemoOfferCard
          hasTags
          offer={DEMO_OFFERS.design}
          className="w-full translate-x-[22%] translate-y-5 rotate-8 scene-[spread] [--phase:exit] [--to:60%] [--spread-x:108%] md:translate-x-[60%] lg:translate-x-[84%]"
        />
        <DemoOfferCard hasTags offer={DEMO_OFFERS.frontend} className="z-10 w-full drop-shadow-xl" />
      </div>
    </section>
  );
}
