import { type Company } from '@/db/schema';
import { type LocalizedPost } from '@/lib/post/localize-post';

// What the list and the "Apply" dialog show
export type ListedPost = Pick<
  LocalizedPost,
  | 'id'
  | 'position'
  | 'description'
  | 'experience'
  | 'jobType'
  | 'workType'
  | 'salary'
  | 'tags'
  | 'language'
  | 'closedAt'
  | 'createdAt'
>;

export type OfferItemProps = {
  post: ListedPost;
  company: Pick<Company, 'name' | 'image'>;
  isSignedIn: boolean;
  isBookmarked: boolean;
  isApplied: boolean;
  isOwn: boolean; // posted by the signed-in user
  detailsClassName?: string;
};
