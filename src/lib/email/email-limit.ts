import 'server-only';

import { and, count, eq, gt, like, lt, or } from 'drizzle-orm';
import { db } from '@/db';
import { verifications } from '@/db/schema';
import { EMAIL_LIMIT } from '@/config/auth';

// Counted separately, so that asking for one kind of email can't block the others
export type EmailKind = 'resetPassword' | 'verifyEmail' | 'approveChange' | 'confirmChange';

type SentEmail = { kind: EmailKind; userId: string; address: string };

// Sent emails are remembered next to the tokens of Better Auth and not in memory, so the limit
// also works when the app runs in many copies
const KEY_PREFIX = 'email-sent';
const getKey = ({ kind, userId }: SentEmail) => `${KEY_PREFIX}:${kind}:${userId}`;

// Counts the emails of the user and those to the address, because one user can type in many
// addresses and many users can type in the same one
export async function isEmailLimitReached(email: SentEmail) {
  const [{ total }] = await db
    .select({ total: count() })
    .from(verifications)
    .where(
      and(
        gt(verifications.expiresAt, new Date()),
        or(
          eq(verifications.identifier, getKey(email)),
          and(
            like(verifications.identifier, `${KEY_PREFIX}:${email.kind}:%`),
            eq(verifications.value, email.address.toLowerCase())
          )
        )
      )
    );

  return total >= EMAIL_LIMIT.max;
}

export async function recordSentEmail(email: SentEmail) {
  const now = new Date();

  // Also changes of an email that nobody finished (pending-email-change.ts)
  await db
    .delete(verifications)
    .where(
      and(like(verifications.identifier, 'email-%'), lt(verifications.expiresAt, now))
    );

  await db.insert(verifications).values({
    identifier: getKey(email),
    value: email.address.toLowerCase(),
    expiresAt: new Date(now.getTime() + EMAIL_LIMIT.window * 1000)
  });
}
