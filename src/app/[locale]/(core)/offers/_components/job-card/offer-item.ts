import { type Company } from '@/db/schema';
import { type LocalizedPost } from '@/lib/post/localize-post';

export type OfferItemProps = {
  post: Omit<LocalizedPost, 'companyId'>;
  company: Pick<Company, 'name' | 'image'>;
  isSignedIn: boolean;
  isBookmarked: boolean;
  isApplied: boolean;
  detailsClassName?: string;
};
