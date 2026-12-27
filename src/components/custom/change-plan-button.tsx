'use client';

import { useState, useTransition } from 'react';
import { changePlan } from '@/lib/plan/change-plan';
import { unstable_rethrow } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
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
import { errorMessage } from '@/lib/error-message';
import { useErrorMessage } from '@/hooks/use-error-message';

const NEW_OFFER_PAGE = '/dashboard/new-offer';

type ChangePlanButtonProps = { plan: Plan; currentPlan: Plan } & Pick<
  React.ComponentProps<typeof Button>,
  'variant' | 'size' | 'className' | 'children'
>;

export function ChangePlanButton({ plan, currentPlan, children, ...props }: ChangePlanButtonProps) {
  const t = useTranslations('Plans');
  const getMessage = useErrorMessage();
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
          toast.error(getMessage(error));
          return;
        }

        toast.success(t('change.done', { plan: plan.name }), {
          action:
            isUpgrade && pathname !== NEW_OFFER_PAGE
              ? { label: t('change.newOffer'), onClick: () => router.push(NEW_OFFER_PAGE) }
              : undefined
        });
      } catch (error) {
        unstable_rethrow(error);
        toast.error(getMessage(errorMessage('planNotChanged')));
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
            {isUpgrade
              ? t('change.upgrade', { plan: plan.name })
              : t('change.switch', { plan: plan.name })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isUpgrade ? t('change.price', { price: plan.price }) : t('change.loss')}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <ul className="flex flex-col rounded-lg shadow-raised divide-y divide-border text-sm">
          {features.map(({ id, values }) => {
            const value = values[isUpgrade ? plan.id : currentPlan.id];
            const Icon = isUpgrade ? CheckIcon : MinusIcon;

            return (
              <li key={id} className="flex items-center gap-2.5 px-3.5 py-2.5">
                <Icon
                  aria-hidden
                  className={
                    isUpgrade
                      ? 'size-4 text-emerald-600 dark:text-emerald-400'
                      : 'size-4 text-muted-foreground'
                  }
                />
                <span className="flex-1">{t(`features.${id}`)}</span>
                {typeof value === 'object' ? (
                  <span className="font-medium tabular-nums">
                    {t(`limits.${value.key}`, 'count' in value ? { count: value.count } : {})}
                  </span>
                ) : undefined}
              </li>
            );
          })}
        </ul>

        <p className="text-sm text-muted-foreground">{t('change.demo')}</p>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            {isUpgrade ? t('change.notNow') : t('change.keep', { plan: currentPlan.name })}
          </AlertDialogCancel>
          <Button
            variant={isUpgrade ? 'default' : 'destructive'}
            disabled={isPending}
            onClick={handleChange}
          >
            {isPending ? <Spinner /> : undefined}
            {isUpgrade ? t('change.confirmUpgrade') : t('change.switch', { plan: plan.name })}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
