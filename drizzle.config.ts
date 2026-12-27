import './src/load-env'; // has to stay first, src/env.ts checks the variables as soon as it is imported

import { type Config } from 'drizzle-kit';
import { env } from './src/env';

export default {
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    // Neon needs a direct connection for migrations, the pooled one is for the app
    url: env.DATABASE_URL_UNPOOLED ?? env.DATABASE_URL
  }
} satisfies Config;
