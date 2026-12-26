import { Suspense } from 'react';

import { PLANS } from '@/config/pricing';
import { Skeleton } from '@/components/ui/skeleton';
import { FreePlanAction } from './_components/free-plan-action';
import { PlanComparison } from './_components/plan-comparison';
import { PlanSummary } from './_components/plan-summary';
import { PricingBackdrop } from './_components/pricing-backdrop';

export default function PricingPage() {
  return (
    <main className="relative isolate flex-1 overflow-y-auto">
      <PricingBackdrop />

      <div className="max-w-6xl mx-auto px-4 md:px-10 pt-32 pb-8 md:pt-36 md:pb-12">
        {/* On large screens the plans and the comparison share the columns of one table,
            and this box is the background of the recommended plan */}
        <div className="relative isolate lg:pb-3 lg:rounded-2xl lg:bg-background/75 lg:shadow-raised lg:backdrop-blur-2xl">
          <div
            aria-hidden
            className="absolute -inset-y-3 left-[54%] -z-10 w-[23%] rounded-2xl bg-card shadow-raised hidden lg:block"
          />

          <section className="grid gap-4 md:grid-cols-3 lg:grid-cols-[31%_23%_23%_23%] lg:grid-rows-[auto_auto_auto_1fr] lg:gap-0">
            <header className="flex flex-col gap-3 pb-4 md:col-span-3 lg:col-span-1 lg:row-span-4 lg:py-6 lg:pr-10 lg:pl-8">
              <h1 className="text-3xl font-bold tracking-tight text-balance">
                Plans for job seekers and companies
              </h1>
              <p className="text-muted-foreground text-pretty">
                Applying for jobs is free and unlimited on every plan. Paid plans add more job posts
                and better tools.
              </p>
            </header>

            {PLANS.map((plan, index) => (
              <PlanSummary key={plan.id} plan={plan} previousPlan={PLANS[index - 1]}>
                {plan.id === 'free' ? (
                  <Suspense fallback={<Skeleton className="w-full h-9 rounded-full" />}>
                    <FreePlanAction />
                  </Suspense>
                ) : undefined}
              </PlanSummary>
            ))}
          </section>

          <PlanComparison />
        </div>

        <p className="pt-6 text-sm text-muted-foreground">Prices are in US dollars.</p>
      </div>
    </main>
  );
}
