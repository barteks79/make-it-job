import 'server-only';

import { getOwnedCompanies } from './get-owned-companies';
import { getUserPlan } from '@/lib/plan/get-user-plan';
import { COMPANY_LIMITS } from '@/config/pricing';

// After switching to a cheaper plan a user can have more companies than the plan includes. They stay
// with their offers, but new offers can be posted only for the active ones
export async function getCompanyUsage(userId: string) {
  const [plan, companies] = await Promise.all([getUserPlan(userId), getOwnedCompanies(userId)]);
  const limit = COMPANY_LIMITS[plan.id];

  return {
    plan,
    limit,
    companies,
    activeCompanies: companies.slice(0, limit),
    canAddCompany: companies.length < limit
  };
}

export type CompanyUsage = Awaited<ReturnType<typeof getCompanyUsage>>;
