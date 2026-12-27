'use client';

import { useState, useTransition } from 'react';
import { changePlan } from '@/lib/plan/change-plan';
import { unstable_rethrow, usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog';

import { CheckIcon, MinusIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { getAddedFeatures, type Plan } from '@/config/pricing';

const NEW_OFFER_PAGE = '/dashboard/new-offer';

type ChangePlanButtonProps = { plan: Plan; currentPlan: Plan } & Pick<
  React.ComponentProps<typeof Button>,
  'variant' | 'size' | 'className' | 'children'
>;

export function ChangePlanButton({ plan, currentPlan, children, ...props }: ChangePlanButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const isUpgrade = plan.price > currentPlan.price;
  const features = isUpgrade
    ? getAddedFeatures(plan.id, currentPlan.id)
    : getAddedFeatures(currentPlan.id, plan.id);

  function handleChange() {
    startTransition(async () => {
      try {
        const { error } = await changePlan(plan.id);
        if (error) {
          toast.error(error);
          return;
        }

        toast.success(`You are on the ${plan.name} plan now`, {
          action:
            isUpgrade && pathname !== NEW_OFFER_PAGE
              ? { label: 'New offer', onClick: () => router.push(NEW_OFFER_PAGE) }
              : undefined
        });
      } catch (error) {
        unstable_rethrow(error);
        toast.error('Your plan was not changed. Please try again.');
      }

      // Closes together with the page showing the new plan
      startTransition(() => setIsOpen(false));
    });
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={open => (isPending ? undefined : setIsOpen(open))}>
      <AlertDialogTrigger asChild>
        <Button {...props}>{children}</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isUpgrade ? `Upgrade to ${plan.name}` : `Switch to ${plan.name}`}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isUpgrade
              ? `$${plan.price} per month. Your new limit works right away.`
              : 'Your offers stay online. You will lose:'}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <ul className="flex flex-col rounded-lg shadow-raised divide-y divide-border text-sm">
          {features.map(({ label, values }) => {
            const value = values[isUpgrade ? plan.id : currentPlan.id];
            const Icon = isUpgrade ? CheckIcon : MinusIcon;

            return (
              <li key={label} className="flex items-center gap-2.5 px-3.5 py-2.5">
                <Icon
                  aria-hidden
                  className={
                    isUpgrade
                      ? 'size-4 text-emerald-600 dark:text-emerald-400'
                      : 'size-4 text-muted-foreground'
                  }
                />
                <span className="flex-1">{label}</span>
                {typeof value === 'string' ? (
                  <span className="font-medium tabular-nums">{value}</span>
                ) : undefined}
              </li>
            );
          })}
        </ul>

        <p className="text-sm text-muted-foreground">This is a demo, so no payment is taken.</p>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            {isUpgrade ? 'Not now' : `Keep ${currentPlan.name}`}
          </AlertDialogCancel>
          <Button
            variant={isUpgrade ? 'default' : 'destructive'}
            disabled={isPending}
            onClick={handleChange}
          >
            {isPending ? <Spinner /> : undefined}
            {isUpgrade ? 'Upgrade now' : `Switch to ${plan.name}`}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
