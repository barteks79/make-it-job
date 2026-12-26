import { PLANS, PLAN_FEATURE_GROUPS } from '@/config/pricing';
import { FeatureValue } from './feature-value';

// Large screens only. The column widths match the grid of plans above it in page.tsx
export function PlanComparison() {
  return (
    <table className="table-fixed w-full text-sm hidden lg:table">
      <caption className="sr-only">Features of each plan</caption>
      <colgroup>
        <col className="w-[31%]" />
        {PLANS.map(plan => (
          <col key={plan.id} className="w-[23%]" />
        ))}
      </colgroup>

      <thead className="sr-only">
        <tr>
          <th scope="col">Feature</th>
          {PLANS.map(plan => (
            <th key={plan.id} scope="col">
              {plan.name}
            </th>
          ))}
        </tr>
      </thead>

      {PLAN_FEATURE_GROUPS.map(group => (
        <tbody key={group.title}>
          <tr>
            <th
              scope="rowgroup"
              colSpan={PLANS.length + 1}
              className="pt-8 pb-3 pl-8 text-left font-medium"
            >
              {group.title}
            </th>
          </tr>

          {group.features.map(({ label, values }) => (
            <tr key={label} className="border-t">
              <th scope="row" className="py-3 pr-4 pl-8 text-left font-normal text-muted-foreground">
                {label}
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
