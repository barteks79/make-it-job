import 'server-only';

import { and, eq, gt } from 'drizzle-orm';
import { z } from 'zod';

import { db } from '@/db';
import { verifications } from '@/db/schema';
import { EMAIL_LINK_LIFETIME } from '@/config/auth';

const pendingEmailChangeSchema = z.object({
  newEmail: z.string(),
  // The link that has to be opened now: "approve" went to the current address, "confirm" to the new one
  step: z.enum(['approve', 'confirm'])
});

export type PendingEmailChange = z.infer<typeof pendingEmailChangeSchema>;

// The links of Better Auth carry everything in them and leave nothing in the database, so the
// change is also saved here, to show it in the settings and to be able to cancel it
const getKey = (userId: string) => `email-change:${userId}`;

export async function getPendingEmailChange(userId: string): Promise<PendingEmailChange | null> {
  const [row] = await db
    .select({ value: verifications.value })
    .from(verifications)
    .where(
      and(eq(verifications.identifier, getKey(userId)), gt(verifications.expiresAt, new Date()))
    )
    .limit(1);

  return row ? pendingEmailChangeSchema.parse(JSON.parse(row.value)) : null;
}

// Replaces the previous change of the user, whose links stop working
export async function savePendingEmailChange(userId: string, change: PendingEmailChange) {
  await db.transaction(async tx => {
    await tx.delete(verifications).where(eq(verifications.identifier, getKey(userId)));
    await tx.insert(verifications).values({
      identifier: getKey(userId),
      value: JSON.stringify(change),
      expiresAt: new Date(Date.now() + EMAIL_LINK_LIFETIME * 1000)
    });
  });
}

export async function deletePendingEmailChange(userId: string) {
  await db.delete(verifications).where(eq(verifications.identifier, getKey(userId)));
}
