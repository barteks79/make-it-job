import { useTranslations } from 'next-intl';
import type { PlanUsage } from '@/lib/plan/get-plan-usage';
import { Link } from '@/i18n/navigation';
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

export function LimitReached({ plan, jobPosts }: Pick<PlanUsage, 'plan' | 'jobPosts'>) {
  const t = useTranslations('Usage');
  const { limit, resetsAt } = jobPosts;

  if (getNextPlan(plan.id)) return <UpgradePanel plan={plan} jobPosts={jobPosts} />;

  return (
    <Empty className="py-20">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ChartNoAxesColumnIcon />
        </EmptyMedia>
        <EmptyTitle>{t('limit.title')}</EmptyTitle>
        <EmptyDescription>
          {resetsAt
            ? t('limit.monthly', { plan: plan.name, limit, date: resetsAt })
            : t('limit.total', { plan: plan.name, limit })}
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent className="flex-row justify-center">
        <Button asChild>
          <Link href="/dashboard/usage">{t('limit.seeUsage')}</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
