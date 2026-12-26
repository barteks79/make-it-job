import { type Config } from 'drizzle-kit';

// Neon needs a direct connection for migrations, the pooled one is for the app
const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('Database URL is not set.');
}

export default {
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: databaseUrl
  }
} satisfies Config;
