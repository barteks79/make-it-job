import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ZapIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ChangePlanButton } from '@/components/custom/change-plan-button';
import { COMPANY_LIMITS, PLANS, type Plan } from '@/config/pricing';

// Shown when the plan has no room for another company
export function MoreCompanies({ plan }: { plan: Plan }) {
  const t = useTranslations('MyCompanies');
  const biggerPlan = PLANS.find(({ id }) => COMPANY_LIMITS[id] > COMPANY_LIMITS[plan.id]);

  if (!biggerPlan)
    return (
      <p className="text-sm text-muted-foreground">
        {t('more.limit', { limit: COMPANY_LIMITS[plan.id] })}
      </p>
    );

  return (
    <section className="flex flex-wrap justify-between items-center gap-x-8 gap-y-4 p-4 md:p-5 rounded-xl bg-card shadow-raised">
      <header className="flex flex-col gap-1">
        <h2 className="font-medium">{t('more.title')}</h2>
        <p className="text-sm text-muted-foreground text-pretty">
          {t('more.text', { plan: biggerPlan.name, limit: COMPANY_LIMITS[biggerPlan.id] })}
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline" size="sm">
          <Link href="/pricing#plans">{t('more.compare')}</Link>
        </Button>
        <ChangePlanButton plan={biggerPlan} currentPlan={plan} size="sm">
          <ZapIcon /> {t('more.upgrade', { plan: biggerPlan.name })}
        </ChangePlanButton>
      </div>
    </section>
  );
}
