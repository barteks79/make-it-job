import { useTranslations } from 'next-intl';
import type { PlanUsage } from '@/lib/plan/get-plan-usage';
import { Link } from '@/i18n/navigation';
import { CheckIcon, ZapIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ChangePlanButton } from '@/components/custom/change-plan-button';
import { UsageBadge } from './usage-badge';
import { getAddedFeatures, getNextPlan, JOB_POST_LIMITS } from '@/config/pricing';
import { USAGE_TONES } from '@/config/usage-status';
import { cn } from '@/lib/utils';

// Shows up close to the limit and says what the next plan gives
export function UpgradePanel({ plan, jobPosts }: Pick<PlanUsage, 'plan' | 'jobPosts'>) {
  const t = useTranslations('Usage');
  const tPlans = useTranslations('Plans');
  const nextPlan = getNextPlan(plan.id);
  if (!nextPlan || jobPosts.status === 'ok') return undefined;

  const nextLimit = JOB_POST_LIMITS[nextPlan.id];
  const otherFeatures = getAddedFeatures(nextPlan.id, plan.id).filter(
    ({ values }) => values[nextPlan.id] === true
  );

  const { limit, remaining, resetsAt } = jobPosts;
  const message =
    remaining > 0
      ? t('upgrade.remaining', { count: remaining })
      : resetsAt
        ? t('upgrade.allUsed', { limit, date: resetsAt })
        : t('upgrade.freeUsed');

  return (
    <section
      aria-labelledby="upgrade-title"
      className="@container relative isolate max-w-6xl overflow-hidden rounded-2xl bg-card shadow-raised"
    >
      <div
        aria-hidden
        className="absolute -right-20 -bottom-32 -z-10 w-2/3 h-72 rounded-full bg-linear-to-r from-primary to-cyan-400 opacity-20 blur-[5rem] dark:opacity-35"
      />

      <div className="grid items-center gap-8 p-5 @md:p-8 @3xl:grid-cols-[minmax(0,1fr)_20rem] @3xl:gap-12">
        <div className="flex flex-col items-start gap-5">
          <UsageBadge status={jobPosts.status} />

          <header className="flex flex-col gap-2">
            <h2
              id="upgrade-title"
              className="text-2xl @md:text-3xl font-bold tracking-tight text-balance"
            >
              {t('upgrade.title', { count: nextLimit })}
            </h2>
            <p className="max-w-lg text-muted-foreground text-pretty">
              {message}{' '}
              {t(jobPosts.remaining > 0 ? 'upgrade.beforeRunningOut' : 'upgrade.postToday', {
                plan: nextPlan.name
              })}
            </p>
          </header>

          {otherFeatures.length > 0 ? (
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
              {otherFeatures.map(({ id }) => (
                <li key={id} className="flex items-center gap-1.5">
                  <CheckIcon
                    aria-hidden
                    className="size-4 text-emerald-600 dark:text-emerald-400"
                  />
                  {tPlans(`features.${id}`)}
                </li>
              ))}
            </ul>
          ) : undefined}

          <div className="flex flex-wrap gap-2">
            <ChangePlanButton plan={nextPlan} currentPlan={plan} size="lg">
              <ZapIcon /> {t('upgrade.action', { price: nextPlan.price })}
            </ChangePlanButton>
            <Button asChild variant="outline" size="lg">
              <Link href="/pricing#plans">{t('comparePlans')}</Link>
            </Button>
          </div>
        </div>

        <JobPostTiles
          limit={jobPosts.limit}
          nextLimit={nextLimit}
          nextPlanName={nextPlan.name}
          currentColor={USAGE_TONES[jobPosts.status].bar}
        />
      </div>
    </section>
  );
}

type JobPostTilesProps = {
  limit: number;
  nextLimit: number;
  nextPlanName: string;
  currentColor: string; // background of the tiles of the current plan
};

// One tile is one job post, like on the pricing page
function JobPostTiles({ limit, nextLimit, nextPlanName, currentColor }: JobPostTilesProps) {
  const t = useTranslations('Usage');

  return (
    <figure className="flex flex-col gap-4 w-full max-w-80">
      <div
        aria-hidden
        className={cn('grid', nextLimit > 20 ? 'grid-cols-20 gap-1' : 'grid-cols-5 gap-2')}
      >
        {Array.from({ length: nextLimit }, (_, index) => (
          <span
            key={index}
            className={cn(
              'aspect-square',
              nextLimit > 20 ? 'rounded-[3px]' : 'rounded-lg',
              index < limit
                ? currentColor
                : 'bg-primary animate-in fade-in zoom-in-50 fill-mode-backwards duration-300 motion-reduce:animate-none'
            )}
            style={{ animationDelay: `${Math.round((index / nextLimit) * 700)}ms` }}
          />
        ))}
      </div>

      <figcaption className="flex justify-between gap-4 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <span aria-hidden className={cn('size-2.5 rounded-[3px]', currentColor)} />{' '}
          {t('upgrade.now', { limit })}
        </span>
        <span className="flex items-center gap-2 font-medium">
          <span aria-hidden className="size-2.5 rounded-[3px] bg-primary" />{' '}
          {t('upgrade.next', { plan: nextPlanName, limit: nextLimit })}
        </span>
      </figcaption>
    </figure>
  );
}
