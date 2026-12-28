import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import postgres from 'postgres';

const OFFERS_FILE = 'seed-data.sql';
const LOGOS_DIRECTORY = path.join(import.meta.dirname, 'logos');

const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('Database URL is not set.');

// `npm run db:seed` fills the database with offers, other files can be given by name
const fileName = process.argv[2] ?? OFFERS_FILE;

const sql = postgres(databaseUrl, { max: 1 });

try {
  await sql.file(path.join(import.meta.dirname, fileName));
  console.log(`Database was seeded with ${fileName}`);

  if (fileName === OFFERS_FILE) await addLogos();
} finally {
  await sql.end();
}

// Sends the logos to the storage and gives them to the sample companies. Each file is named after
// its company. The offers work without them, so a missing or wrong storage doesn't stop the seeding
async function addLogos() {
  const { AWS_ENDPOINT_URL_S3, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  if (!AWS_ENDPOINT_URL_S3 || !AWS_REGION || !AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY) {
    console.log('Logos were skipped, because the storage is not set');
    return;
  }

  // the same settings as in src/lib/storage/index.ts
  const storage = new S3Client({
    endpoint: AWS_ENDPOINT_URL_S3,
    region: AWS_REGION,
    credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY },
    forcePathStyle: true,
    requestChecksumCalculation: 'WHEN_REQUIRED'
  });

  try {
    for (const logo of await readdir(LOGOS_DIRECTORY)) {
      const key = `logos/samples/${logo}`;

      await storage.send(
        new PutObjectCommand({
          Bucket: 'avatars',
          Key: key,
          Body: await readFile(path.join(LOGOS_DIRECTORY, logo)),
          ContentType: 'image/webp'
        })
      );

      // only sample companies have no owner, a logo that is already set stays
      await sql`
        UPDATE "company" SET "image" = ${key}
        WHERE lower("name") = ${path.parse(logo).name} AND "ownerId" IS NULL AND "image" IS NULL
      `;
    }

    console.log('Logos were added to the sample companies');
  } catch (error) {
    console.error('Failed to add the logos to the sample companies', error);
  }
}
