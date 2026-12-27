import { useFormatter, useTranslations } from 'next-intl';
import { getAddedFeatures, type Plan } from '@/config/pricing';

import { Badge } from '@/components/ui/badge';
import { Spotlight } from '@/components/custom/spotlight';
import { FeatureValue } from './feature-value';

type PlanSummaryProps = React.PropsWithChildren<{ plan: Plan; previousPlan?: Plan }>;

// A card on small screens, the top of a table column on large ones. `children` is the action.
// The subgrid keeps the prices and buttons of all plans in line
export function PlanSummary({ plan, previousPlan, children }: PlanSummaryProps) {
  const format = useFormatter();
  const tPlans = useTranslations('Plans');
  const t = useTranslations('Pricing');

  return (
    <article className="relative isolate flex flex-col gap-5 min-w-0 p-5 rounded-2xl bg-card shadow-raised md:grid md:grid-rows-subgrid md:row-span-4 lg:row-span-3 lg:py-6 lg:rounded-none lg:bg-transparent lg:shadow-none">
      {/* On large screens the light belongs to the whole table */}
      <Spotlight className="lg:hidden" />

      <header className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <h3 className="font-medium">{plan.name}</h3>
          {plan.isRecommended ? (
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/10 text-primary dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200"
            >
              {t('recommended')}
            </Badge>
          ) : undefined}
        </div>
        <p className="text-sm text-muted-foreground text-pretty">
          {tPlans(`descriptions.${plan.id}`)}
        </p>
      </header>

      <p className="flex items-baseline gap-1.5">
        <span className="font-display text-4xl font-medium tracking-tight tabular-nums">
          {format.number(plan.price, 'salary')}
        </span>
        <span className="text-sm text-muted-foreground">{t('perMonth')}</span>
      </p>

      {children}

      <PlanHighlights plan={plan} previousPlan={previousPlan} />
    </article>
  );
}

// Replaces the comparison on small screens: only what the plan adds to the previous one
function PlanHighlights({ plan, previousPlan }: { plan: Plan; previousPlan?: Plan }) {
  const t = useTranslations('Pricing');
  const tPlans = useTranslations('Plans');
  const addedFeatures = getAddedFeatures(plan.id, previousPlan?.id);

  return (
    <section className="flex flex-col gap-3 pt-5 border-t text-sm lg:hidden">
      <h4 className="text-muted-foreground">
        {previousPlan ? t('everythingIn', { plan: previousPlan.name }) : t('includes')}
      </h4>
      <dl className="flex flex-col gap-2.5">
        {addedFeatures.map(({ id, values }) => (
          <div key={id} className="flex items-start justify-between gap-3">
            <dt>{tPlans(`features.${id}`)}</dt>
            <dd className="shrink-0">
              <FeatureValue value={values[plan.id]} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
