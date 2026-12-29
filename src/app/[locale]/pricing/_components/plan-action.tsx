import { auth } from '@/lib/auth';
import { getUserPlan } from '@/lib/plan/get-user-plan';

import { headers } from 'next/headers';
import { io } from 'next/cache';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { ChangePlanButton } from '@/components/custom/change-plan-button';
import { CheckIcon } from 'lucide-react';
import { PLANS, type Plan } from '@/config/pricing';

export async function PlanAction({ plan }: { plan: Plan }) {
  const t = await getTranslations('Pricing');
  await io(); // the session check depends on the current time
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) return <SignUpPlanButton plan={plan} />;

  const currentPlan = await getUserPlan(session.user.id);

  if (plan.id === currentPlan.id)
    return (
      <Button variant="outline" className="w-full disabled:opacity-100" disabled>
        <CheckIcon />
        {t('currentPlan')}
      </Button>
    );

  const isUpgrade = PLANS.indexOf(plan) > PLANS.indexOf(currentPlan);

  return (
    <ChangePlanButton
      plan={plan}
      currentPlan={currentPlan}
      variant={isUpgrade ? 'default' : 'outline'}
      className="w-full"
    >
      {isUpgrade ? t('upgradeTo', { plan: plan.name }) : t('switchTo', { plan: plan.name })}
    </ChangePlanButton>
  );
}

export function SignUpPlanButton({ plan }: { plan: Plan }) {
  const t = useTranslations('Pricing');

  return (
    <Button asChild className="w-full" variant={plan.id === 'free' ? 'default' : 'outline'}>
      <Link href="/sign-up">
        {plan.id === 'free' ? t('createAccount') : t('startWith', { plan: plan.name })}
      </Link>
    </Button>
  );
}
