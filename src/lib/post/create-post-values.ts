import 'server-only';

import type { NewJobPost } from '@/db/schema';
import type { TOffer } from '@/types/offer-schema';

// Turns the form into the columns of an offer. The language chosen first is the original
export function createPostValues(offer: TOffer): Omit<NewJobPost, 'companyId'> {
  const { experience, jobType, workType, location, tags } = offer;

  const [original, translation] = [...new Set(offer.languages)].flatMap(language => {
    const texts = offer.texts[language];
    return texts ? [{ language, ...texts }] : [];
  });

  return {
    ...original,
    translation: translation ?? null,
    experience,
    jobType,
    workType,
    location: location || null,
    tags
  };
}
