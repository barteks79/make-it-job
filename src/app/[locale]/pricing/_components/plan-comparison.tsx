import { useTranslations } from 'next-intl';
import { PLANS, PLAN_FEATURE_GROUPS } from '@/config/pricing';
import { FeatureValue } from './feature-value';

// Large screens only. The column widths match the grid of plans above it in page.tsx
export function PlanComparison() {
  const tPlans = useTranslations('Plans');
  const t = useTranslations('Pricing');

  return (
    <table className="table-fixed w-full text-sm hidden lg:table">
      <caption className="sr-only">{t('comparison.caption')}</caption>
      <colgroup>
        <col className="w-[31%]" />
        {PLANS.map(plan => (
          <col key={plan.id} className="w-[23%]" />
        ))}
      </colgroup>

      <thead className="sr-only">
        <tr>
          <th scope="col">{t('comparison.feature')}</th>
          {PLANS.map(plan => (
            <th key={plan.id} scope="col">
              {plan.name}
            </th>
          ))}
        </tr>
      </thead>

      {PLAN_FEATURE_GROUPS.map(group => (
        <tbody key={group.id}>
          <tr>
            <th
              scope="rowgroup"
              colSpan={PLANS.length + 1}
              className="pt-8 pb-3 pl-8 text-left font-medium"
            >
              {tPlans(`groups.${group.id}`)}
            </th>
          </tr>

          {group.features.map(({ id, values }) => (
            <tr key={id} className="border-t">
              <th
                scope="row"
                className="py-3 pr-4 pl-8 text-left font-normal text-muted-foreground"
              >
                {tPlans(`features.${id}`)}
              </th>
              {PLANS.map(plan => (
                <td key={plan.id} className="px-5 py-3">
                  <FeatureValue value={values[plan.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}
