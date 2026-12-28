import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { APIError, createAuthMiddleware, getSessionFromCtx } from 'better-auth/api';
import { verifyJWT } from 'better-auth/crypto';
import { revalidateTag } from 'next/cache';
import { after } from 'next/server';
import { z } from 'zod';

import { env } from '@/env';
import { db } from '@/db';
import { canSendEmails } from '@/lib/email';
import { isEmailLimitReached } from '@/lib/email/email-limit';
import { createEmailLimitError, sendAuthEmail } from '@/lib/email/send-auth-email';
import { deleteUserFiles } from '@/lib/storage';
import { users, accounts, verifications, sessions } from '@/db/schema';
import {
  EMAIL_LINK_LIFETIME,
  EMAIL_TAKEN_CODE,
  PASSWORD_LENGTH,
  RESET_LINK_LIFETIME
} from '@/config/auth';

// Google and GitHub pictures, the same hosts as in next.config.ts. Anything else is not saved
const providerImageSchema = z
  .url({ protocol: /^https$/, hostname: /^(lh3\.googleusercontent|avatars\.githubusercontent)\.com$/ })
  .nullable()
  .catch(null);

export const auth = betterAuth({
  // secrets
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  // db config
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: users,
      account: accounts,
      verification: verifications,
      session: sessions
    }
  }),
  user: {
    additionalFields: {
      providerImage: {
        type: 'string',
        required: false,
        defaultValue: null,
        // Better Auth 1.7 skips fields with `input: false` also when they come from a provider
        validator: { input: providerImageSchema }
      },
      profile: {
        type: 'string',
        required: true,
        defaultValue: JSON.stringify({}),
        input: false
      }
    },
    changeEmail: {
      enabled: canSendEmails,
      // Nobody has proved that the current address is theirs, so it may have a typo and is
      // replaced right away. The new one gets a link to verify it
      updateEmailWithoutVerification: true,
      // A verified address is replaced after opening two links: this one, sent to the current
      // address, and then one sent to the new address
      sendChangeEmailConfirmation: async ({ user, newEmail, url }) => {
        await sendAuthEmail({
          kind: 'approveChange',
          userId: user.id,
          to: user.email,
          email: newEmail,
          url
        });
      }
    },
    // Needs a session less than a day old. The user's rows go with the user (cascade), files do not
    deleteUser: {
      enabled: true,
      afterDelete: async user => {
        // Offers of the user's company are gone too, so they can't stay in the cached lists
        revalidateTag('posts', { expire: 0 });
        revalidateTag('filter-categories', { expire: 0 });
        await deleteUserFiles(user.id);
      }
    }
  },
  // email & password config
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: PASSWORD_LENGTH.min,
    maxPasswordLength: PASSWORD_LENGTH.max,
    autoSignIn: true,
    resetPasswordTokenExpiresIn: RESET_LINK_LIFETIME,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: canSendEmails
      ? async ({ user, url }) => {
          await sendAuthEmail({
            kind: 'resetPassword',
            userId: user.id,
            to: user.email,
            email: user.email,
            url
          });
        }
      : undefined
  },
  // Signing in works also without it, the app only reminds about it
  emailVerification: {
    sendOnSignUp: true,
    expiresIn: EMAIL_LINK_LIFETIME,
    // Also sends the second link of an address change, `user.email` is then the new address
    sendVerificationEmail: canSendEmails
      ? async ({ user, url, token }) => {
          const payload = await verifyJWT<{ requestType?: string }>(token, env.BETTER_AUTH_SECRET);
          const isChange = payload?.requestType === 'change-email-verification';

          await sendAuthEmail({
            kind: isChange ? 'confirmChange' : 'verifyEmail',
            userId: user.id,
            to: user.email,
            email: user.email,
            url
          });
        }
      : undefined
  },
  // social providers config
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: env.GOOGLE_CLIENT_SECRET ?? '',
      prompt: 'select_account consent',
      accessType: 'offline',
      mapProfileToUser: profile => ({
        email: profile.email,
        emailVerified: profile.email_verified,
        name: profile.given_name,
        image: undefined,
        providerImage: profile.picture
      })
    },
    github: {
      clientId: env.GITHUB_CLIENT_ID ?? '',
      clientSecret: env.GITHUB_CLIENT_SECRET ?? '',
      // Better Auth reads the name, the email and whether it is verified from the GitHub API
      mapProfileToUser: profile => ({
        image: undefined,
        providerImage: profile.avatar_url
      })
    }
  },
  hooks: {
    // Better Auth answers with a success also when it sends nothing, because the address is taken
    // or the limit is reached. The user would wait for an email that never comes
    before: createAuthMiddleware(async ctx => {
      if (ctx.path !== '/change-email') return;

      const session = await getSessionFromCtx(ctx);
      const newEmail = z.email().safeParse(ctx.body?.newEmail).data;
      if (!session || !newEmail) return; // refused by the endpoint

      const { id, email, emailVerified } = session.user;
      const isSameEmail = newEmail.toLowerCase() === email;
      if (!isSameEmail && (await ctx.context.internalAdapter.findUserByEmail(newEmail))) {
        // Signing up tells the same, so this reveals nothing new
        throw new APIError('UNPROCESSABLE_ENTITY', {
          code: EMAIL_TAKEN_CODE,
          message: 'This email belongs to another account.'
        });
      }

      const isLimitReached = await isEmailLimitReached(
        emailVerified
          ? { group: 'change', userId: id, address: email }
          : { group: 'verify', userId: id, address: newEmail }
      );
      if (isLimitReached) throw createEmailLimitError();
    })
  },
  advanced: {
    // Emails take a second or two, so they are sent after the response. The time of the response
    // also doesn't tell whether an account exists
    backgroundTasks: { handler: promise => after(promise) },
    database: {
      generateId: false // uuid will be generated by postgres
    }
  },
  // caching
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60 // 5 minutes, each refresh reads the database
    }
  },
  rateLimit: {
    enabled: true,
    customRules: {
      // paths are relative to /api/auth
      '/change-password': { max: 3, window: 60 }
    }
  }
});

export type AuthSession = typeof auth.$Infer.Session;
export type SessionUser = AuthSession['user'];
