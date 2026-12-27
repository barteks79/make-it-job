import type { PlanUsage } from '@/lib/plan/get-plan-usage';
import Link from 'next/link';
import { ChartNoAxesColumnIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { UpgradePanel } from '../../_components/upgrade-panel';
import { getNextPlan } from '@/config/pricing';
import { formatResetDate, pluralizeJobPosts } from '@/lib/plan/format-usage';

export function LimitReached({ plan, jobPosts }: Pick<PlanUsage, 'plan' | 'jobPosts'>) {
  const { limit, resetsAt } = jobPosts;

  if (getNextPlan(plan.id)) return <UpgradePanel plan={plan} jobPosts={jobPosts} />;

  return (
    <Empty className="py-20">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ChartNoAxesColumnIcon />
        </EmptyMedia>
        <EmptyTitle>You have reached the limit of your plan</EmptyTitle>
        <EmptyDescription>
          {resetsAt
            ? `The ${plan.name} plan includes ${pluralizeJobPosts(limit)} per month. You can post again on ${formatResetDate(resetsAt)}.`
            : `The ${plan.name} plan includes ${pluralizeJobPosts(limit)}.`}
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent className="flex-row justify-center">
        <Button asChild>
          <Link href="/dashboard/usage">See your usage</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
