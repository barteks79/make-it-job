export type PlanId = 'free' | 'premium' | 'business';

export type Plan = {
  id: PlanId;
  name: string; // the same in every language
  price: number; // US dollars per month
  isRecommended?: boolean;
};

// `true` and `false` mean included or not, an object is a limit. Its `key` is a key of the
// translations, like the ids below
export type PlanFeatureLimit =
  { key: 'unlimited' } | { key: 'jobPostsTotal' | 'jobPostsPerMonth' | 'companies'; count: number };

export type PlanFeatureValue = boolean | PlanFeatureLimit;

type PlanFeature = {
  id:
    | 'applications'
    | 'tracking'
    | 'bookmarks'
    | 'profile'
    | 'sorting'
    | 'filters'
    | 'jobPosts'
    | 'companies'
    | 'analytics'
    | 'team'
    | 'support';
  values: Readonly<Record<PlanId, PlanFeatureValue>>;
};

type PlanFeatureGroup = {
  id: 'search' | 'hiring' | 'support';
  features: Readonly<PlanFeature[]>;
};

// From the cheapest to the most expensive, each plan includes the previous one
export const PLANS: Readonly<Plan[]> = [
  {
    id: 'free',
    name: 'Free',
    price: 0
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 5,
    isRecommended: true
  },
  {
    id: 'business',
    name: 'Business',
    price: 15
  }
];

export const FREE_PLAN = PLANS[0];

// How many offers a company can post, per month on the paid plans
export const JOB_POST_LIMITS: Readonly<Record<PlanId, number>> = {
  free: 1,
  premium: 10,
  business: 100
};

// How many companies a user can have
export const COMPANY_LIMITS: Readonly<Record<PlanId, number>> = {
  free: 1,
  premium: 1,
  business: 3
};

// The free limit counts all offers ever posted, the paid ones start over every month
export const hasMonthlyLimit = (planId: PlanId) => planId !== 'free';

const UNLIMITED = { key: 'unlimited' } as const;
const IN_ALL_PLANS = { free: true, premium: true, business: true } as const;
const IN_PAID_PLANS = { free: false, premium: true, business: true } as const;
const IN_BUSINESS = { free: false, premium: false, business: true } as const;

// Shared by two plans, so getAddedFeatures sees no difference between them
const ONE_COMPANY = { key: 'companies', count: COMPANY_LIMITS.free } as const;

export const PLAN_FEATURE_GROUPS: Readonly<PlanFeatureGroup[]> = [
  {
    id: 'search',
    features: [
      {
        id: 'applications',
        values: { free: UNLIMITED, premium: UNLIMITED, business: UNLIMITED }
      },
      { id: 'tracking', values: IN_ALL_PLANS },
      { id: 'bookmarks', values: IN_ALL_PLANS },
      { id: 'profile', values: IN_ALL_PLANS },
      { id: 'sorting', values: IN_ALL_PLANS },
      { id: 'filters', values: IN_PAID_PLANS }
    ]
  },
  {
    id: 'hiring',
    features: [
      {
        id: 'jobPosts',
        values: {
          free: { key: 'jobPostsTotal', count: JOB_POST_LIMITS.free },
          premium: { key: 'jobPostsPerMonth', count: JOB_POST_LIMITS.premium },
          business: { key: 'jobPostsPerMonth', count: JOB_POST_LIMITS.business }
        }
      },
      {
        id: 'companies',
        values: {
          free: ONE_COMPANY,
          premium: ONE_COMPANY,
          business: { key: 'companies', count: COMPANY_LIMITS.business }
        }
      },
      { id: 'analytics', values: IN_BUSINESS },
      { id: 'team', values: IN_BUSINESS }
    ]
  },
  {
    id: 'support',
    features: [{ id: 'support', values: IN_PAID_PLANS }]
  }
];

// The next, more expensive plan
export const getNextPlan = (planId: PlanId): Plan | undefined =>
  PLANS[PLANS.findIndex(({ id }) => id === planId) + 1];

// What a plan has and the other one does not, or has less of
export const getAddedFeatures = (planId: PlanId, otherPlanId: PlanId | undefined) =>
  PLAN_FEATURE_GROUPS.flatMap(group => group.features).filter(({ values }) =>
    otherPlanId ? values[planId] !== values[otherPlanId] : values[planId]
  );
