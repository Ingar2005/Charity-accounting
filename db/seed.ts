// One-off script: populates a fresh database with the same starter data the
// old localStorage-only prototype seeded on first load. Run with `npm run db:seed`.
// Safe to re-run: it clears the four tables first, so it won't create duplicates.
// Env vars are loaded via `tsx --env-file=.env.local` (see the db:seed script)
// rather than a dotenv import here — ESM hoists imports, so a same-file
// dotenv call would run after `./index` (which reads DATABASE_URL at import
// time) has already been evaluated.
import { db } from './index';
import { activityLog, campaigns, donations, donors, expenses } from './schema';
import { seedData } from '../lib/seed';

async function main() {
  const data = seedData();

  console.log('Clearing existing rows...');
  await db.delete(activityLog);
  await db.delete(donations);
  await db.delete(expenses);
  await db.delete(campaigns);
  await db.delete(donors);

  console.log('Inserting seed data...');
  await db.insert(donors).values(data.donors);
  await db.insert(campaigns).values(data.campaigns);
  await db.insert(donations).values(data.donations);
  await db.insert(expenses).values(data.expenses);
  await db.insert(activityLog).values(data.activityLog);

  console.log(
    `Seeded ${data.donors.length} donors, ${data.campaigns.length} campaigns, ${data.donations.length} donations, ${data.expenses.length} expenses, ${data.activityLog.length} activity log entries.`
  );
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
