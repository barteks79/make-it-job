import 'server-only';

import { db } from '@/db';
import { users, type Profile } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const updateUsername = async (username: string, userId: string) => {
  await db.update(users).set({ name: username }).where(eq(users.id, userId));
};

export const updateProfile = async (profile: Profile, userId: string) => {
  await db.update(users).set({ profile }).where(eq(users.id, userId));
};

export const getImage = async (userId: string) => {
  const [row] = await db.select({ image: users.image }).from(users).where(eq(users.id, userId));
  return row?.image ?? null;
};

// Returns the key of the previous image, so that it can be deleted from the storage
export const replaceImage = async (image: string | null, userId: string) => {
  const oldImage = await getImage(userId);
  await db.update(users).set({ image }).where(eq(users.id, userId));

  return oldImage;
};
