import { defineConfig } from 'drizzle-kit';
import { config } from 'dotenv';

// Next.js auto-loads .env.local itself; standalone scripts (drizzle-kit, tsx)
// need it loaded explicitly since dotenv/config only reads .env by default.
config({ path: '.env.local' });

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set. Add it to .env.local first.');
}

export default defineConfig({
  schema: './db/schema.ts',
  out: './db/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
  strict: true,
  verbose: true,
});
