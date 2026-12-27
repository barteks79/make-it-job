import { auth } from '@/lib/auth';
import { getUserPlan } from '@/lib/plan/get-user-plan';

import { headers } from 'next/headers';
import { io } from 'next/cache';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ChangePlanButton } from '@/components/custom/change-plan-button';
import { CheckIcon } from 'lucide-react';
import { PLANS, type Plan } from '@/config/pricing';

export async function PlanAction({ plan }: { plan: Plan }) {
  await io(); // the session check depends on the current time
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session)
    return (
      <Button asChild className="w-full" variant={plan.id === 'free' ? 'default' : 'outline'}>
        <Link href="/sign-up">
          {plan.id === 'free' ? 'Create an account' : `Start with ${plan.name}`}
        </Link>
      </Button>
    );

  const currentPlan = await getUserPlan(session.user.id);

  if (plan.id === currentPlan.id)
    return (
      <Button variant="outline" className="w-full disabled:opacity-100" disabled>
        <CheckIcon />
        Current plan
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
      {isUpgrade ? `Upgrade to ${plan.name}` : `Switch to ${plan.name}`}
    </ChangePlanButton>
  );
}
