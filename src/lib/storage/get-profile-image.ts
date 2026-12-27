import { UPLOAD_RULES } from '@/config/uploads';

const DEFAULT_IMAGE = '/images/user-default1.jpg';

type UserImages = { image?: string | null; providerImage?: string | null };

// Uploaded picture comes first, then the one from Google or GitHub
export function getProfileImage({ image, providerImage }: UserImages) {
  if (image) {
    // Set in next.config.ts from env.ts. Used in the browser too, where env.ts would be too heavy
    return `${process.env.NEXT_PUBLIC_STORAGE_URL}/${UPLOAD_RULES.avatar.bucket}/${image}`;
  }

  return providerImage ?? DEFAULT_IMAGE;
}
