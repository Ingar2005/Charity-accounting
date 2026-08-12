import 'server-only';
import { desc } from 'drizzle-orm';
import { db } from './index';
import { activityLog, campaigns, donations, donors, expenses } from './schema';
import type { CharityData } from '../lib/types';

export async function getAllData(): Promise<CharityData> {
  // Newest-first, matching the optimistic unshift() the client does when
  // creating a record locally — without this, a reload would reorder the
  // list into whatever order Postgres happens to return rows in.
  const [donorRows, campaignRows, donationRows, expenseRows, logRows] = await Promise.all([
    db.select().from(donors).orderBy(desc(donors.createdAt)),
    db.select().from(campaigns).orderBy(desc(campaigns.createdAt)),
    db.select().from(donations),
    db.select().from(expenses),
    db.select().from(activityLog).orderBy(desc(activityLog.ts)),
  ]);

  return {
    donors: donorRows,
    campaigns: campaignRows,
    donations: donationRows,
    expenses: expenseRows.map((e) => ({ ...e, proofDataUrl: e.proofDataUrl ?? undefined })),
    activityLog: logRows,
  };
}
