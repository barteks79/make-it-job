import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { hasSessionCookie } from '@/lib/auth/has-session-cookie';

import { PLANS } from '@/config/pricing';
import { Skeleton } from '@/components/ui/skeleton';
import { Toaster } from '@/components/ui/sonner';
import { FloatingNavigation } from '@/components/custom/floating-navigation';
import { SiteFooter } from '@/components/custom/site-footer';
import { Spotlight } from '@/components/custom/spotlight';
import { createPageMetadata } from '@/lib/page-metadata';
import { PlanAction, SignUpPlanButton } from './_components/plan-action';
import { PlanComparison } from './_components/plan-comparison';
import { PlanSummary } from './_components/plan-summary';
import { SignUpFallback } from './_components/sign-up-fallback';
import { FreeStatement } from './_components/story/free-statement';
import { JobPostsGrid } from './_components/story/job-posts-grid';
import { OfferJourney } from './_components/story/offer-journey';
import { PricingHero } from './_components/story/pricing-hero';

export const generateMetadata = createPageMetadata({
  title: 'Metadata.pricing.title',
  description: 'Pricing.hero.text'
});

export default function PricingPage() {
  const t = useTranslations('Pricing');

  return (
    // The body does not scroll, so this element does
    <div className="flex-1 overflow-x-clip overflow-y-auto motion-safe:scroll-smooth pointer-coarse:snap-y pointer-coarse:snap-proximity">
      <FloatingNavigation hasSession={hasSessionCookie()} />

      <main>
        <PricingHero />
        <OfferJourney />
        <FreeStatement />
        <JobPostsGrid />

        <div
          id="plans"
          className="scene relative isolate max-w-6xl mx-auto px-4 md:px-10 pt-24 pb-8 md:pb-12"
        >
          <div
            aria-hidden
            className="absolute top-0 inset-x-0 -z-10 h-80 bg-linear-to-r from-primary to-cyan-400 opacity-15 blur-[6rem] dark:opacity-25"
          />

          {/* On large screens the plans and the comparison share the columns of one table,
              and this box is the background of the recommended plan */}
          <div className="scene-[rise] [--phase:cover] [--from:4%] [--to:20%] relative isolate lg:pb-3 lg:rounded-2xl lg:bg-background/75 lg:shadow-raised">
            <Spotlight className="hidden lg:block" />
            <div
              aria-hidden
              className="absolute -inset-y-3 left-[54%] -z-10 w-[23%] rounded-2xl bg-card shadow-raised hidden lg:block"
            >
              <Spotlight />
            </div>

            <section className="grid gap-4 md:grid-cols-3 lg:grid-cols-[31%_23%_23%_23%] lg:grid-rows-[auto_auto_auto_1fr] lg:gap-0">
              <header className="flex flex-col gap-3 pb-4 md:col-span-3 lg:col-span-1 lg:row-span-4 lg:py-6 lg:pr-10 lg:pl-8">
                <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-balance">
                  {t('plans.title')}
                </h2>
                <p className="text-muted-foreground text-pretty">{t('plans.text')}</p>
              </header>

              {PLANS.map((plan, index) => (
                <PlanSummary key={plan.id} plan={plan} previousPlan={PLANS[index - 1]}>
                  <Suspense
                    fallback={
                      <SignUpFallback skeleton={<Skeleton className="w-full h-9 rounded-full" />}>
                        <SignUpPlanButton plan={plan} />
                      </SignUpFallback>
                    }
                  >
                    <PlanAction plan={plan} />
                  </Suspense>
                </PlanSummary>
              ))}
            </section>

            <PlanComparison />
          </div>

          <p className="pt-6 text-sm text-muted-foreground">{t('plans.note')}</p>
        </div>
      </main>

      <SiteFooter />
      <Toaster position="top-center" />
    </div>
  );
}
