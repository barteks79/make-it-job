import { type JobPost, type Company } from '@/db/schema';

export type OfferItemProps = {
  post: Omit<JobPost, 'companyId'>;
  company: Pick<Company, 'name' | 'image'>;
  isSignedIn: boolean;
  isBookmarked: boolean;
  isApplied: boolean;
  detailsClassName?: string;
};
