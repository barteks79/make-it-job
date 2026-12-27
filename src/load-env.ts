import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { loadEnvConfig } from '@next/env';

// drizzle-kit has already loaded .env on its own. Variables that are set earlier win, so without this
// an old .env would decide which database is used, instead of the more specific files
if (existsSync('.env')) {
  Object.entries(parseEnv(readFileSync('.env', 'utf8'))).forEach(([name, value]) => {
    if (process.env[name] === value) delete process.env[name];
  });
}

// For tools that run outside Next.js. Reads the same files as Next.js does: the development ones,
// or the production ones only when a command is started with NODE_ENV=production
loadEnvConfig(process.cwd(), process.env.NODE_ENV !== 'production');
