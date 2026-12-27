import { useTranslations } from 'next-intl';
import type { PlanUsage } from '@/lib/plan/get-plan-usage';
import { Link } from '@/i18n/navigation';
import { PlusIcon, ZapIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ChangePlanButton } from '@/components/custom/change-plan-button';
import { RelativeDate } from '@/components/custom/relative-date';
import { FormSection } from '../../_components/form-section';
import { UsageMeter } from './usage-meter';
import { FREE_PLAN, getNextPlan } from '@/config/pricing';

export function UsageSections({ usage }: { usage: PlanUsage }) {
  const t = useTranslations('Usage');
  const tPlans = useTranslations('Plans');
  const { plan, jobPosts, sentApplications } = usage;
  const { offers, limit, remaining, resetsAt, status } = jobPosts;
  const nextPlan = getNextPlan(plan.id);
  const isPanelVisible = nextPlan && status !== 'ok'; // UpgradePanel has the same buttons

  return (
    <>
      <FormSection title={t('plan.title')} description={t('plan.description')}>
        <div className="flex flex-wrap justify-between items-center gap-x-6 gap-y-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <p className="font-medium">
              {plan.name}
              <span className="font-normal text-muted-foreground">
                {' · '}
                {t('plan.price', { price: plan.price })}
              </span>
            </p>
            <p className="text-sm text-muted-foreground text-pretty">
              {tPlans(`descriptions.${plan.id}`)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {plan.id === 'free' ? undefined : (
              <ChangePlanButton
                plan={FREE_PLAN}
                currentPlan={plan}
                variant="ghost"
                size="sm"
                className="text-muted-foreground"
              >
                {t('plan.cancel')}
              </ChangePlanButton>
            )}
            {isPanelVisible ? undefined : (
              <Button asChild variant="outline" size="sm">
                <Link href="/pricing#plans">{t('comparePlans')}</Link>
              </Button>
            )}
            {nextPlan && !isPanelVisible ? (
              <ChangePlanButton plan={nextPlan} currentPlan={plan} size="sm">
                <ZapIcon /> {t('plan.upgrade', { plan: nextPlan.name })}
              </ChangePlanButton>
            ) : undefined}
          </div>
        </div>
      </FormSection>

      <FormSection
        title={t('jobPosts.title')}
        description={resetsAt ? t('jobPosts.monthly', { date: resetsAt }) : t('jobPosts.total')}
      >
        <UsageMeter
          label={t('jobPosts.title')}
          used={offers.length}
          limit={limit}
          status={status}
        />

        <div className="flex flex-wrap justify-between items-center gap-x-6 gap-y-3">
          <p className="text-sm text-muted-foreground">
            {remaining > 0
              ? t('jobPosts.remaining', { count: remaining })
              : resetsAt
                ? t('jobPosts.nextOn', { date: resetsAt })
                : t('jobPosts.usedUp')}
          </p>

          {remaining > 0 ? (
            <Button asChild size="sm" variant="outline">
              <Link href="/dashboard/new-offer">
                <PlusIcon />
                {t('newOffer')}
              </Link>
            </Button>
          ) : undefined}
        </div>

        {offers.length > 0 ? <CountedOffers offers={offers} /> : undefined}
      </FormSection>

      <FormSection title={t('applications.title')} description={t('applications.description')}>
        <p className="flex items-baseline gap-1.5">
          <span className="text-2xl font-semibold tracking-tight tabular-nums">
            {sentApplications}
          </span>
          <span className="text-sm text-muted-foreground">{t('applications.sent')}</span>
        </p>
      </FormSection>
    </>
  );
}

function CountedOffers({ offers }: Pick<PlanUsage['jobPosts'], 'offers'>) {
  const t = useTranslations('Usage');

  return (
    <ul
      aria-label={t('counted.label')}
      className="flex flex-col rounded-lg shadow-raised divide-y divide-border"
    >
      {offers.map(({ id, position, companyName, createdAt }) => (
        <li key={id} className="flex items-center gap-4 px-4 py-3">
          <div className="flex flex-col flex-1 min-w-0">
            <h3 className="text-sm font-medium truncate">{position}</h3>
            <p className="text-sm text-muted-foreground truncate">
              {companyName} · {t('counted.posted')} <RelativeDate date={createdAt} />
            </p>
          </div>

          {/* The offer details are visible only on screens this wide */}
          <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex">
            <Link href={`/offers?job=${id}`}>{t('counted.view')}</Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}
