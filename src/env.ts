import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

// Checked when the app starts, so a missing or wrong variable stops it with a clear message.
// Only for server code: in a client component it would add Zod to the JavaScript of every page
export const env = createEnv({
  server: {
    // database
    DATABASE_URL: z.url(),
    DATABASE_URL_UNPOOLED: z.url().optional(),
    // auth
    BETTER_AUTH_SECRET: z.string(),
    BETTER_AUTH_URL: z.url(),
    // without these only signing in with Google or GitHub does not work
    GOOGLE_CLIENT_ID: z.string().optional(),
    GOOGLE_CLIENT_SECRET: z.string().optional(),
    GITHUB_CLIENT_ID: z.string().optional(),
    GITHUB_CLIENT_SECRET: z.string().optional(),
    // without these no emails are sent, `npm run dev` prints them in the terminal instead
    GMAIL_MAIL: z.email().optional(),
    GMAIL_PASSWORD: z
      .string()
      .transform(value => value.replace(/\s/g, '')) // Google shows it in groups of four letters
      .optional(),
    // without these only uploading files does not work
    AWS_ENDPOINT_URL_S3: z.url().optional(),
    AWS_REGION: z.string().optional(),
    AWS_ACCESS_KEY_ID: z.string().optional(),
    AWS_SECRET_ACCESS_KEY: z.string().optional()
  },
  shared: {
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development')
  },
  experimental__runtimeEnv: { NODE_ENV: process.env.NODE_ENV },
  emptyStringAsUndefined: true
});
