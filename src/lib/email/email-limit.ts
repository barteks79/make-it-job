import 'server-only';

import { APIError } from 'better-auth/api';
import { and, count, eq, gt, like, lt, or } from 'drizzle-orm';

import { db } from '@/db';
import { verifications } from '@/db/schema';
import {
  DAILY_EMAIL_LIMIT,
  DAILY_EMAIL_LIMIT_CODE,
  EMAIL_LIMIT,
  EMAIL_LIMIT_CODE
} from '@/config/auth';

// Counted separately, so that asking for one kind of email can't block the others
export type EmailKind = 'resetPassword' | 'verifyEmail' | 'approveChange' | 'confirmChange';

type SentEmail = { kind: EmailKind; userId: string; address: string };

const ONE_DAY = 24 * 60 * 60 * 1000;

// Sent emails are remembered for a day next to the tokens of Better Auth and not in memory, so the
// limits also work when the app runs in many copies
const KEY_PREFIX = 'email-sent';
const getKey = ({ kind, userId }: SentEmail) => `${KEY_PREFIX}:${kind}:${userId}`;
const isOfKind = (kind: EmailKind) => like(verifications.identifier, `${KEY_PREFIX}:${kind}:%`);

// Throws an error for the browser when the email can't be sent now
export async function checkEmailLimits(email: SentEmail) {
  await checkDailyEmailLimit(email.kind);

  // Counts the emails of the user and those to the address, because one user can type in many
  // addresses and many users can type in the same one
  const [{ total }] = await db
    .select({ total: count() })
    .from(verifications)
    .where(
      and(
        gt(verifications.createdAt, new Date(Date.now() - EMAIL_LIMIT.window * 1000)),
        or(
          eq(verifications.identifier, getKey(email)),
          and(isOfKind(email.kind), eq(verifications.value, email.address.toLowerCase()))
        )
      )
    );

  if (total >= EMAIL_LIMIT.max) throw createLimitError(EMAIL_LIMIT_CODE);
}

// The same for everyone, so it can be told to somebody who is not signed in
export async function checkDailyEmailLimit(kind: EmailKind) {
  const isRecent = gt(verifications.createdAt, new Date(Date.now() - ONE_DAY));
  const [total, ofKind] = await Promise.all([
    db.$count(verifications, and(like(verifications.identifier, `${KEY_PREFIX}:%`), isRecent)),
    kind === 'verifyEmail' ? db.$count(verifications, and(isOfKind(kind), isRecent)) : 0
  ]);

  if (total >= DAILY_EMAIL_LIMIT.total || ofKind >= DAILY_EMAIL_LIMIT.verifyEmail)
    throw createLimitError(DAILY_EMAIL_LIMIT_CODE);
}

export async function recordSentEmail(email: SentEmail) {
  const now = new Date();

  // Also changes of an email that nobody finished (pending-email-change.ts)
  await db
    .delete(verifications)
    .where(and(like(verifications.identifier, 'email-%'), lt(verifications.expiresAt, now)));

  await db.insert(verifications).values({
    identifier: getKey(email),
    value: email.address.toLowerCase(),
    createdAt: now,
    expiresAt: new Date(now.getTime() + ONE_DAY)
  });
}

const createLimitError = (code: string) =>
  new APIError('TOO_MANY_REQUESTS', {
    code,
    message: 'Too many emails sent. Please try again later.'
  });
