import type { PlanUsage } from '@/lib/plan/get-plan-usage';
import Link from 'next/link';
import { PlusIcon, ZapIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ChangePlanButton } from '@/components/custom/change-plan-button';
import { FormSection } from '../../_components/form-section';
import { UsageMeter } from './usage-meter';
import { FREE_PLAN, getNextPlan } from '@/config/pricing';
import { formatResetDate, pluralizeJobPosts } from '@/lib/plan/format-usage';
import { createRelativeDate } from '@/lib/utils';

export function UsageSections({ usage }: { usage: PlanUsage }) {
  const { plan, jobPosts, sentApplications } = usage;
  const { offers, limit, remaining, resetsAt, status } = jobPosts;
  const nextPlan = getNextPlan(plan.id);
  const isPanelVisible = nextPlan && status !== 'ok'; // UpgradePanel has the same buttons

  return (
    <>
      <FormSection title="Plan" description="What your account can use.">
        <div className="flex flex-wrap justify-between items-center gap-x-6 gap-y-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <p className="font-medium">
              {plan.name}
              <span className="font-normal text-muted-foreground"> · ${plan.price} per month</span>
            </p>
            <p className="text-sm text-muted-foreground text-pretty">{plan.description}</p>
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
                Cancel plan
              </ChangePlanButton>
            )}
            {isPanelVisible ? undefined : (
              <Button asChild variant="outline" size="sm">
                <Link href="/pricing#plans">Compare plans</Link>
              </Button>
            )}
            {nextPlan && !isPanelVisible ? (
              <ChangePlanButton plan={nextPlan} currentPlan={plan} size="sm">
                <ZapIcon />
                Upgrade to {nextPlan.name}
              </ChangePlanButton>
            ) : undefined}
          </div>
        </div>
      </FormSection>

      <FormSection
        title="Job posts"
        description={
          resetsAt
            ? `Offers posted this month. Starts over on ${formatResetDate(resetsAt)}.`
            : 'All offers you have ever posted.'
        }
      >
        <UsageMeter label="Job posts" used={offers.length} limit={limit} status={status} />

        <div className="flex flex-wrap justify-between items-center gap-x-6 gap-y-3">
          <p className="text-sm text-muted-foreground">
            {remaining > 0
              ? `You can still post ${pluralizeJobPosts(remaining).replace('job post', 'offer')}.`
              : resetsAt
                ? `You can post again on ${formatResetDate(resetsAt)}.`
                : 'You have used all job posts of your plan.'}
          </p>

          {remaining > 0 ? (
            <Button asChild size="sm" variant="outline">
              <Link href="/dashboard/new-offer">
                <PlusIcon />
                New offer
              </Link>
            </Button>
          ) : undefined}
        </div>

        {offers.length > 0 ? <CountedOffers offers={offers} /> : undefined}
      </FormSection>

      <FormSection title="Applications" description="Free and unlimited on every plan.">
        <p className="flex items-baseline gap-1.5">
          <span className="text-2xl font-semibold tracking-tight tabular-nums">
            {sentApplications}
          </span>
          <span className="text-sm text-muted-foreground">sent, no limit</span>
        </p>
      </FormSection>
    </>
  );
}

function CountedOffers({ offers }: Pick<PlanUsage['jobPosts'], 'offers'>) {
  return (
    <ul
      aria-label="Offers that count towards the limit"
      className="flex flex-col rounded-lg shadow-raised divide-y divide-border"
    >
      {offers.map(({ id, position, companyName, createdAt }) => (
        <li key={id} className="flex items-center gap-4 px-4 py-3">
          <div className="flex flex-col flex-1 min-w-0">
            <h3 className="text-sm font-medium truncate">{position}</h3>
            <p className="text-sm text-muted-foreground truncate">
              {companyName} · Posted {createRelativeDate(createdAt)}
            </p>
          </div>

          {/* The offer details are visible only on screens this wide */}
          <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex">
            <Link href={`/offers?job=${id}`}>View offer</Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}
