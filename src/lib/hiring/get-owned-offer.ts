import 'server-only';

import { z } from 'zod';
import { getOwnedOffers, type OwnedOffer } from './get-owned-offers';

type OfferOwner = { offerId: string; userId: string };

// Finds only offers of this user, so nobody can manage an offer by its id
export async function getOwnedOffer(owner: OfferOwner): Promise<OwnedOffer | undefined> {
  if (!z.uuid().safeParse(owner.offerId).success) return undefined;

  const [offer] = await getOwnedOffers(owner);
  return offer;
}
