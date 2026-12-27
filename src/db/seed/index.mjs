import path from 'node:path';
import postgres from 'postgres';

const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('Database URL is not set.');

// `npm run db:seed` fills the database with offers, other files can be given by name
const fileName = process.argv[2] ?? 'seed-data.sql';

const sql = postgres(databaseUrl, { max: 1 });

try {
  await sql.file(path.join(import.meta.dirname, fileName));
  console.log(`Database was seeded with ${fileName}`);
} finally {
  await sql.end();
}
