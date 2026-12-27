export type PlanId = 'free' | 'premium' | 'business';

export type Plan = {
  id: PlanId;
  name: string;
  description: string;
  price: number; // US dollars per month
  isRecommended?: boolean;
};

// `true` and `false` mean included or not, a string is a limit
export type PlanFeature = {
  label: string;
  values: Readonly<Record<PlanId, boolean | string>>;
};

export type PlanFeatureGroup = {
  title: string;
  features: Readonly<PlanFeature[]>;
};

// From the cheapest to the most expensive, each plan includes the previous one
export const PLANS: Readonly<Plan[]> = [
  {
    id: 'free',
    name: 'Free',
    description: 'Everything you need to find a job in IT.',
    price: 0
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'For professionals who want a faster, more precise search.',
    price: 5,
    isRecommended: true
  },
  {
    id: 'business',
    name: 'Business',
    description: 'For companies and recruiters who hire regularly.',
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

// The free limit counts all offers ever posted, the paid ones start over every month
export const hasMonthlyLimit = (planId: PlanId) => planId !== 'free';

const IN_ALL_PLANS = { free: true, premium: true, business: true } as const;
const IN_PAID_PLANS = { free: false, premium: true, business: true } as const;
const IN_BUSINESS = { free: false, premium: false, business: true } as const;

export const PLAN_FEATURE_GROUPS: Readonly<PlanFeatureGroup[]> = [
  {
    title: 'Finding a job',
    features: [
      {
        label: 'Job applications',
        values: { free: 'Unlimited', premium: 'Unlimited', business: 'Unlimited' }
      },
      { label: 'Application tracking', values: IN_ALL_PLANS },
      { label: 'Bookmarks', values: IN_ALL_PLANS },
      { label: 'Public profile with a resume', values: IN_ALL_PLANS },
      { label: 'Sorting by your preferences', values: IN_ALL_PLANS },
      { label: 'Advanced search filters', values: IN_PAID_PLANS }
    ]
  },
  {
    title: 'Hiring',
    features: [
      {
        label: 'Job posts',
        values: {
          free: `${JOB_POST_LIMITS.free}`,
          premium: `${JOB_POST_LIMITS.premium} per month`,
          business: `${JOB_POST_LIMITS.business} per month`
        }
      },
      { label: 'Analytics', values: IN_BUSINESS },
      { label: 'Team collaboration', values: IN_BUSINESS }
    ]
  },
  {
    title: 'Support',
    features: [{ label: 'Priority support', values: IN_PAID_PLANS }]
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
