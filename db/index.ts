import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    'DATABASE_URL is not set. Add it to .env.local for local dev (see README) or as a Vercel project env var for deployments.'
  );
}

const sql = neon(connectionString);

export const db = drizzle(sql, { schema });
