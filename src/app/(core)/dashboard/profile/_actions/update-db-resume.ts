import 'server-only';

import { db } from '@/db';
import { resumes, type NewResume } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const upsertDbResume = async (resume: NewResume) => {
  const { fileName, extension, key } = resume;

  await db
    .insert(resumes)
    .values(resume)
    .onConflictDoUpdate({
      target: resumes.userId,
      set: { fileName, extension, key, updatedAt: new Date() }
    });
};

export const deleteDbResume = async (userId: string) => {
  const [resume] = await db.delete(resumes).where(eq(resumes.userId, userId)).returning();
  return resume ?? null;
};
