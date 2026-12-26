import path from 'node:path';
import postgres from 'postgres';

const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('Database URL is not set.');

const sql = postgres(databaseUrl, { max: 1 });

try {
  await sql.file(path.join(import.meta.dirname, 'seed-data.sql'));
  console.log('Database was seeded');
} finally {
  await sql.end();
}
